import { createHash } from "crypto";
import dns from "node:dns";
import https from "node:https";

dns.setDefaultResultOrder("ipv4first");

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
  turnstileToken?: string;
  idempotencyKey?: string;
}

export interface ContactSecurityConfig {
  resendApiKey?: string;
  recipientEmail: string;
  fromEmail: string;
  upstashUrl?: string;
  upstashToken?: string;
  turnstileSecret?: string;
  rateLimit15mMax: number;
  rateLimit1hMax: number;
  cooldownSeconds: number;
  dailyEmailLimit: number;
  trustedProxyHeader?: string;
  trustForwardedFor: boolean;
}

export interface PersistentRateStore {
  incrWithExpiry(key: string, ttlSeconds: number): Promise<number>;
  getCount(key: string): Promise<number>;
  setNxWithExpiry(key: string, value: string, ttlSeconds: number): Promise<boolean>;
}

export interface ContactHandlerResult {
  status: number;
  headers?: Record<string, string>;
  body: {
    success?: boolean;
    message?: string;
    error?: string;
    code?:
      | "VALIDATION_ERROR"
      | "RATE_LIMITED"
      | "VERIFICATION_FAILED"
      | "DUPLICATE_SUBMISSION"
      | "DAILY_LIMIT_REACHED"
      | "PROVIDER_ERROR"
      | "SERVICE_UNAVAILABLE";
  };
}

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

const HEADER_INJECTION_REGEX = /[\r\n\0]/;

const PLACEHOLDER_KEYS = new Set([
  "re_123456789_example",
  "paste_your_resend_api_key_here",
  "re_your_key_here",
]);

export const FIELD_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 4000,
  turnstileTokenMax: 2048,
  idempotencyKeyMax: 128,
} as const;

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function sha256Short(input: string): string {
  return createHash("sha256").update(input).digest("hex").slice(0, 24);
}

export function logSecurityEvent(
  level: "info" | "warn" | "error",
  event: string,
  meta: Record<string, string | number | boolean> = {}
) {
  const entry = JSON.stringify({
    timestamp: new Date().toISOString(),
    event,
    ...meta,
  });
  if (level === "error") {
    console.error(entry);
  } else if (level === "warn") {
    console.warn(entry);
  } else {
    console.info(entry);
  }
}

export function loadContactConfig(
  env: NodeJS.ProcessEnv = process.env
): ContactSecurityConfig {
  const parsePositiveInt = (raw: string | undefined, fallback: number) => {
    const n = Number(raw);
    return Number.isFinite(n) && n > 0 ? Math.floor(n) : fallback;
  };

  return {
    resendApiKey: env.RESEND_API_KEY?.trim(),
    recipientEmail: env.CONTACT_EMAIL?.trim() || "saikumar009.sk87@gmail.com",
    fromEmail:
      env.CONTACT_FROM_EMAIL?.trim() || "SKC Portfolio <onboarding@resend.dev>",
    upstashUrl: env.UPSTASH_REDIS_REST_URL?.trim().replace(/\/+$/, ""),
    upstashToken: env.UPSTASH_REDIS_REST_TOKEN?.trim(),
    turnstileSecret: env.TURNSTILE_SECRET_KEY?.trim(),
    rateLimit15mMax: parsePositiveInt(env.RATE_LIMIT_15M_MAX, 3),
    rateLimit1hMax: parsePositiveInt(env.RATE_LIMIT_1H_MAX, 5),
    cooldownSeconds: parsePositiveInt(env.RATE_LIMIT_COOLDOWN_SECONDS, 30),
    dailyEmailLimit: parsePositiveInt(env.DAILY_EMAIL_LIMIT, 25),
    trustedProxyHeader: env.TRUSTED_PROXY_HEADER?.trim().toLowerCase(),
    trustForwardedFor: env.TRUST_PROXY === "true" || Boolean(env.VERCEL),
  };
}

/**
 * Extracts client IP strictly from platform/trusted proxy headers.
 * Arbitrary client-spoofed headers (X-Client-IP, X-Originating-IP, etc.) are ignored.
 */
export function getTrustedClientIp(
  headers: Headers,
  config: ContactSecurityConfig
): string {
  // Explicit operator-configured trusted proxy header (e.g. cf-connecting-ip or x-vercel-forwarded-for)
  if (config.trustedProxyHeader) {
    const custom = headers.get(config.trustedProxyHeader)?.split(",")[0]?.trim();
    if (custom) return custom;
  }

  // Vercel sets x-vercel-forwarded-for securely at the edge
  const vercelIp = headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim();
  if (vercelIp) return vercelIp;

  // Only inspect x-forwarded-for when explicitly running behind a trusted reverse proxy
  if (config.trustForwardedFor) {
    const xff = headers.get("x-forwarded-for");
    if (xff) {
      const hops = xff
        .split(",")
        .map((h) => h.trim())
        .filter(Boolean);
      // Rightmost client-adjacent proxy-appended IP is safer than arbitrary leftmost client header
      if (hops.length > 0) return hops[hops.length - 1];
    }
  }

  return "unknown-local";
}

export class UpstashRedisStore implements PersistentRateStore {
  constructor(
    private readonly baseUrl: string,
    private readonly token: string,
    private readonly fetchFn: typeof fetch = fetch
  ) {}

  private async runPipeline(
    commands: (string | number)[][]
  ): Promise<Array<{ result: unknown; error?: string }>> {
    const res = await this.fetchFn(`${this.baseUrl}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(commands),
    });

    if (!res.ok) {
      throw new Error(`Redis REST pipeline HTTP ${res.status}`);
    }

    return (await res.json()) as Array<{ result: unknown; error?: string }>;
  }

  async incrWithExpiry(key: string, ttlSeconds: number): Promise<number> {
    const out = await this.runPipeline([
      ["INCR", key],
      ["EXPIRE", key, ttlSeconds, "NX"],
    ]);
    const val = Number(out?.[0]?.result ?? 0);
    return Number.isFinite(val) ? val : 0;
  }

  async getCount(key: string): Promise<number> {
    const out = await this.runPipeline([["GET", key]]);
    const val = Number(out?.[0]?.result ?? 0);
    return Number.isFinite(val) ? val : 0;
  }

  async setNxWithExpiry(
    key: string,
    value: string,
    ttlSeconds: number
  ): Promise<boolean> {
    const out = await this.runPipeline([
      ["SET", key, value, "EX", ttlSeconds, "NX"],
    ]);
    return out?.[0]?.result === "OK";
  }
}

export class InMemoryRateStore implements PersistentRateStore {
  private readonly store = new Map<string, { value: string; expiresAt: number }>();

  private getValid(key: string) {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }
    return entry;
  }

  async incrWithExpiry(key: string, ttlSeconds: number): Promise<number> {
    const existing = this.getValid(key);
    if (existing) {
      const next = (Number(existing.value) || 0) + 1;
      existing.value = String(next);
      return next;
    }
    this.store.set(key, {
      value: "1",
      expiresAt: Date.now() + ttlSeconds * 1000,
    });
    return 1;
  }

  async getCount(key: string): Promise<number> {
    const existing = this.getValid(key);
    return existing ? Number(existing.value) || 0 : 0;
  }

  async setNxWithExpiry(
    key: string,
    value: string,
    ttlSeconds: number
  ): Promise<boolean> {
    if (this.getValid(key)) {
      return false;
    }
    this.store.set(key, {
      value,
      expiresAt: Date.now() + ttlSeconds * 1000,
    });
    return true;
  }
}

const fallbackMemoryStore = new InMemoryRateStore();

/**
 * Forces IPv4 (`family: 4`) on HTTPS requests so environments with broken
 * IPv6 routing (e.g. Windows Undici ConnectTimeoutError) reach Resend/Upstash reliably.
 */
export async function ipv4Fetch(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<Response> {
  const urlStr = typeof input === "string" ? input : input.toString();
  const parsed = new URL(urlStr);
  if (parsed.protocol !== "https:") {
    return fetch(input, init);
  }

  const headersObj: Record<string, string> = {};
  if (init?.headers) {
    const normalized = new Headers(init.headers);
    normalized.forEach((value, key) => {
      headersObj[key] = value;
    });
  }

  const bodyStr =
    typeof init?.body === "string"
      ? init.body
      : init?.body
      ? String(init.body)
      : undefined;

  if (bodyStr !== undefined && !headersObj["content-length"]) {
    headersObj["content-length"] = String(Buffer.byteLength(bodyStr));
  }

  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: parsed.hostname,
        port: parsed.port || 443,
        path: parsed.pathname + parsed.search,
        method: init?.method || "GET",
        family: 4,
        timeout: 12000,
        headers: headersObj,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk) => chunks.push(chunk));
        res.on("end", () => {
          const responseHeaders = new Headers();
          for (const [k, v] of Object.entries(res.headers)) {
            if (Array.isArray(v)) {
              v.forEach((item) => responseHeaders.append(k, item));
            } else if (typeof v === "string") {
              responseHeaders.set(k, v);
            }
          }
          resolve(
            new Response(Buffer.concat(chunks), {
              status: res.statusCode || 500,
              headers: responseHeaders,
            })
          );
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(new Error("Upstream HTTPS request timed out."));
    });
    req.on("error", reject);
    if (bodyStr !== undefined) {
      req.write(bodyStr);
    }
    req.end();
  });
}

export async function verifyTurnstileToken(
  token: string,
  secret: string,
  remoteIp: string,
  fetchFn: typeof fetch = fetch
): Promise<{ ok: boolean; errorCodes?: string[] }> {
  const form = new URLSearchParams();
  form.set("secret", secret);
  form.set("response", token);
  if (remoteIp && remoteIp !== "unknown-local") {
    form.set("remoteip", remoteIp);
  }

  const res = await fetchFn(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
    }
  );

  if (!res.ok) {
    return { ok: false, errorCodes: [`http-${res.status}`] };
  }

  const data = (await res.json().catch(() => null)) as {
    success?: boolean;
    "error-codes"?: string[];
  } | null;

  return {
    ok: Boolean(data?.success),
    errorCodes: data?.["error-codes"],
  };
}

export function validateContactFields(raw: unknown):
  | {
      ok: true;
      data: {
        name: string;
        email: string;
        subject: string;
        message: string;
        honeypot: string;
        turnstileToken: string;
        idempotencyKey: string;
      };
    }
  | { ok: false; error: string } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid submission payload." };
  }

  const body = raw as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  const name = str(body.name);
  const email = str(body.email);
  const subject = str(body.subject);
  const message = str(body.message);
  const honeypot = str(body.website);
  const turnstileToken = str(body.turnstileToken);
  const idempotencyKey = str(body.idempotencyKey);

  if (
    HEADER_INJECTION_REGEX.test(name) ||
    HEADER_INJECTION_REGEX.test(email) ||
    HEADER_INJECTION_REGEX.test(subject)
  ) {
    return { ok: false, error: "Invalid characters detected in form fields." };
  }

  if (!name || name.length < FIELD_LIMITS.nameMin) {
    return { ok: false, error: "Please enter your name (at least 2 characters)." };
  }
  if (name.length > FIELD_LIMITS.nameMax) {
    return {
      ok: false,
      error: `Name must be ${FIELD_LIMITS.nameMax} characters or fewer.`,
    };
  }

  if (!email || email.length > FIELD_LIMITS.emailMax || !EMAIL_REGEX.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  if (subject.length > FIELD_LIMITS.subjectMax) {
    return {
      ok: false,
      error: `Subject must be ${FIELD_LIMITS.subjectMax} characters or fewer.`,
    };
  }

  if (!message || message.length < FIELD_LIMITS.messageMin) {
    return {
      ok: false,
      error: `Please provide a message of at least ${FIELD_LIMITS.messageMin} characters.`,
    };
  }
  if (message.length > FIELD_LIMITS.messageMax) {
    return {
      ok: false,
      error: `Message must be ${FIELD_LIMITS.messageMax} characters or fewer.`,
    };
  }

  if (turnstileToken.length > FIELD_LIMITS.turnstileTokenMax) {
    return { ok: false, error: "Verification token is invalid." };
  }

  if (idempotencyKey.length > FIELD_LIMITS.idempotencyKeyMax) {
    return { ok: false, error: "Invalid submission request key." };
  }

  return {
    ok: true,
    data: {
      name,
      email,
      subject,
      message,
      honeypot,
      turnstileToken,
      idempotencyKey,
    },
  };
}

export async function processContactSubmission(params: {
  rawBody: unknown;
  headers: Headers;
  config?: ContactSecurityConfig;
  store?: PersistentRateStore;
  fetchFn?: typeof fetch;
  now?: Date;
}): Promise<ContactHandlerResult> {
  const config = params.config ?? loadContactConfig();
  const fetchFn = params.fetchFn ?? ipv4Fetch;
  const now = params.now ?? new Date();

  const clientIp = getTrustedClientIp(params.headers, config);
  const ipHash = sha256Short(clientIp);

  // 1. Fail closed if required Resend delivery credentials are absent
  if (!config.resendApiKey || PLACEHOLDER_KEYS.has(config.resendApiKey)) {
    logSecurityEvent("error", "contact.misconfigured", {
      ipHash,
      missing: "RESEND_API_KEY",
    });
    return {
      status: 503,
      body: {
        code: "SERVICE_UNAVAILABLE",
        error:
          "Email delivery service is temporarily unavailable. Please reach out directly via email or LinkedIn.",
      },
    };
  }

  const hasUpstash = Boolean(config.upstashUrl && config.upstashToken);
  if (!params.store && !hasUpstash) {
    logSecurityEvent("warn", "contact.upstash_fallback_memory", { ipHash });
  }

  const store =
    params.store ??
    (hasUpstash
      ? new UpstashRedisStore(config.upstashUrl!, config.upstashToken!, fetchFn)
      : fallbackMemoryStore);

  // 2. Validate payload structure & field bounds first
  const validated = validateContactFields(params.rawBody);
  if (!validated.ok) {
    logSecurityEvent("warn", "contact.invalid_payload", { ipHash });
    return {
      status: 400,
      body: {
        code: "VALIDATION_ERROR",
        error: validated.error,
      },
    };
  }

  const {
    name,
    email,
    subject,
    message,
    honeypot,
    turnstileToken,
    idempotencyKey,
  } = validated.data;

  // 3. Honeypot rejection (silent rule — never disclose honeypot check to callers)
  if (honeypot.length > 0) {
    logSecurityEvent("warn", "contact.honeypot_rejected", { ipHash });
    return {
      status: 400,
      body: {
        code: "VALIDATION_ERROR",
        error: "Unable to process submission. Please check your details and try again.",
      },
    };
  }

  // 4. Persistent rate-limiting & cooldown (checked BEFORE Turnstile replay/email spend)
  try {
    const count15m = await store.incrWithExpiry(`contact:rl:15m:${ipHash}`, 900);
    const count1h = await store.incrWithExpiry(`contact:rl:1h:${ipHash}`, 3600);

    if (count15m > config.rateLimit15mMax || count1h > config.rateLimit1hMax) {
      logSecurityEvent("warn", "contact.rate_limited", {
        ipHash,
        window: count15m > config.rateLimit15mMax ? "15m" : "1h",
      });
      return {
        status: 429,
        headers: { "Retry-After": String(count15m > config.rateLimit15mMax ? 900 : 3600) },
        body: {
          code: "RATE_LIMITED",
          error:
            "Too many inquiries sent from your network. Please wait a little before trying again, or reach out via LinkedIn.",
        },
      };
    }

    const cooldownAcquired = await store.setNxWithExpiry(
      `contact:rl:cool:${ipHash}`,
      "1",
      config.cooldownSeconds
    );
    if (!cooldownAcquired) {
      logSecurityEvent("warn", "contact.rate_limited", {
        ipHash,
        window: "cooldown",
      });
      return {
        status: 429,
        headers: { "Retry-After": String(config.cooldownSeconds) },
        body: {
          code: "RATE_LIMITED",
          error: `Please wait ${config.cooldownSeconds} seconds before sending another inquiry.`,
        },
      };
    }
  } catch (err) {
    logSecurityEvent("error", "contact.rate_store_error", {
      ipHash,
      reason: err instanceof Error ? err.message : "unknown",
    });
    return {
      status: 503,
      body: {
        code: "SERVICE_UNAVAILABLE",
        error: "Unable to verify request rate limits right now. Please try again shortly.",
      },
    };
  }

  // 5. Cloudflare Turnstile requirement, anti-replay, and Siteverify validation (when configured)
  if (!config.turnstileSecret) {
    logSecurityEvent("warn", "contact.turnstile_unconfigured", { ipHash });
  } else {
    if (!turnstileToken) {
      logSecurityEvent("warn", "contact.turnstile_failed", {
        ipHash,
        reason: "missing_token",
      });
      return {
        status: 400,
        body: {
          code: "VERIFICATION_FAILED",
          error: "Please complete the human verification check before sending.",
        },
      };
    }

    try {
      const tokenKey = `contact:ts:${sha256Short(turnstileToken)}`;
      const freshToken = await store.setNxWithExpiry(tokenKey, "used", 600);
      if (!freshToken) {
        logSecurityEvent("warn", "contact.turnstile_failed", {
          ipHash,
          reason: "replayed_token",
        });
        return {
          status: 400,
          body: {
            code: "VERIFICATION_FAILED",
            error: "Verification expired or already used. Please verify again and retry.",
          },
        };
      }
    } catch (err) {
      logSecurityEvent("error", "contact.rate_store_error", {
        ipHash,
        reason: err instanceof Error ? err.message : "unknown",
      });
      return {
        status: 503,
        body: {
          code: "SERVICE_UNAVAILABLE",
          error: "Verification service is temporarily unavailable. Please try again shortly.",
        },
      };
    }

    const tsResult = await verifyTurnstileToken(
      turnstileToken,
      config.turnstileSecret,
      clientIp,
      fetchFn
    ).catch(() => ({ ok: false, errorCodes: ["network-error"] }));

    if (!tsResult.ok) {
      logSecurityEvent("warn", "contact.turnstile_failed", {
        ipHash,
        reason: (tsResult.errorCodes || ["invalid"]).join(","),
      });
      return {
        status: 400,
        body: {
          code: "VERIFICATION_FAILED",
          error: "Human verification failed or expired. Please complete the check again.",
        },
      };
    }
  }

  // 6. Duplicate submission & idempotency protection
  try {
    if (idempotencyKey) {
      const idempFresh = await store.setNxWithExpiry(
        `contact:idemp:${sha256Short(idempotencyKey)}`,
        "1",
        300
      );
      if (!idempFresh) {
        logSecurityEvent("warn", "contact.duplicate_rejected", {
          ipHash,
          mode: "idempotency_key",
        });
        return {
          status: 409,
          body: {
            code: "DUPLICATE_SUBMISSION",
            error: "This inquiry has already been submitted. Refresh the check to send a new message.",
          },
        };
      }
    }

    const payloadDigest = sha256Short(
      `${email.toLowerCase()}|${subject.toLowerCase()}|${message}`
    );
    const payloadFresh = await store.setNxWithExpiry(
      `contact:dup:${ipHash}:${payloadDigest}`,
      "1",
      180
    );
    if (!payloadFresh) {
      logSecurityEvent("warn", "contact.duplicate_rejected", {
        ipHash,
        mode: "identical_payload",
      });
      return {
        status: 409,
        body: {
          code: "DUPLICATE_SUBMISSION",
          error: "A duplicate inquiry was just received. Please allow time for a response.",
        },
      };
    }

    // 7. Configurable global daily sending limit
    const dayKey = now.toISOString().slice(0, 10);
    const dailyCount = await store.incrWithExpiry(`contact:daily:${dayKey}`, 90000);
    if (dailyCount > config.dailyEmailLimit) {
      logSecurityEvent("warn", "contact.daily_limit_reached", {
        ipHash,
        dayKey,
      });
      return {
        status: 429,
        headers: { "Retry-After": "3600" },
        body: {
          code: "DAILY_LIMIT_REACHED",
          error:
            "Daily inquiry capacity has been reached. Please email directly or connect via LinkedIn.",
        },
      };
    }
  } catch (err) {
    logSecurityEvent("error", "contact.rate_store_error", {
      ipHash,
      reason: err instanceof Error ? err.message : "unknown",
    });
    return {
      status: 503,
      body: {
        code: "SERVICE_UNAVAILABLE",
        error: "Unable to process submission safeguards right now. Please try again later.",
      },
    };
  }

  // 8. Email delivery strictly to configured portfolio owner address via Resend
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const cleanSubject = subject ? subject.replace(HEADER_INJECTION_REGEX, " ") : "New Message";
  const safeSubject = escapeHtml(cleanSubject);
  const safeMessageHtml = escapeHtml(message).replace(/\n/g, "<br />");

  let resendRes: Response;
  try {
    resendRes = await fetchFn("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.resendApiKey}`,
      },
      body: JSON.stringify({
        from: config.fromEmail,
        to: [config.recipientEmail],
        reply_to: email,
        subject: `[Portfolio Inquiry] ${cleanSubject}`,
        html: `
          <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.6;">
            <h2 style="margin-bottom: 12px;">New Inquiry from SKC&apos;s Portfolio</h2>
            <p><strong>Sender Name:</strong> ${safeName}</p>
            <p><strong>Sender Email:</strong> <a href="mailto:${safeEmail}">${safeEmail}</a></p>
            <p><strong>Subject:</strong> ${safeSubject}</p>
            <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 16px 0;" />
            <p><strong>Message:</strong></p>
            <p>${safeMessageHtml}</p>
          </div>
        `,
      }),
    });
  } catch (err) {
    logSecurityEvent("error", "contact.provider_error", {
      ipHash,
      reason: err instanceof Error ? err.message : "network_error",
    });
    return {
      status: 502,
      body: {
        code: "PROVIDER_ERROR",
        error: "Unable to deliver your message right now. Please try again or email directly.",
      },
    };
  }

  if (!resendRes.ok) {
    logSecurityEvent("error", "contact.provider_error", {
      ipHash,
      providerStatus: resendRes.status,
    });
    return {
      status: 502,
      body: {
        code: "PROVIDER_ERROR",
        error: "Unable to deliver your message right now. Please try again or email directly.",
      },
    };
  }

  logSecurityEvent("info", "contact.accepted", { ipHash });
  return {
    status: 200,
    body: {
      success: true,
      message: "Message received successfully. Sai will respond shortly!",
    },
  };
}

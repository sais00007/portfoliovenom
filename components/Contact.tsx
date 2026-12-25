"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { personalInfo } from "@/data/portfolioData";
import {
  Mail,
  Linkedin,
  FileText,
  Calendar,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Quote,
  ShieldCheck,
  Clock,
} from "lucide-react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
          "error-callback"?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

type ContactStatus =
  | "IDLE"
  | "SENDING"
  | "SENT"
  | "VALIDATION_ERROR"
  | "RATE_LIMITED"
  | "VERIFICATION_FAILED"
  | "SERVER_ERROR";

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

function createIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `req-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Inaccessible honeypot trap
  });

  const [status, setStatus] = useState<ContactStatus>("IDLE");
  const [feedbackMessage, setFeedbackMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReady, setTurnstileReady] = useState(false);

  const idempotencyKeyRef = useRef<string>("");
  const inFlightRef = useRef(false);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    idempotencyKeyRef.current = createIdempotencyKey();
  }, []);

  const resetTurnstileWidget = useCallback(() => {
    setTurnstileToken("");
    if (
      typeof window !== "undefined" &&
      window.turnstile &&
      turnstileWidgetIdRef.current
    ) {
      try {
        window.turnstile.reset(turnstileWidgetIdRef.current);
      } catch {
        // Ignore reset race if widget unmounted
      }
    }
  }, []);

  // Load and render Cloudflare Turnstile cleanly when site key is configured
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || typeof window === "undefined") return;

    let cancelled = false;

    const mountWidget = () => {
      if (
        cancelled ||
        !turnstileContainerRef.current ||
        !window.turnstile ||
        turnstileWidgetIdRef.current
      ) {
        return;
      }

      turnstileWidgetIdRef.current = window.turnstile.render(
        turnstileContainerRef.current,
        {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "dark",
          callback: (token: string) => {
            setTurnstileToken(token);
            setStatus((prev) =>
              prev === "VERIFICATION_FAILED" ? "IDLE" : prev
            );
          },
          "expired-callback": () => {
            setTurnstileToken("");
          },
          "error-callback": () => {
            setTurnstileToken("");
            setStatus("VERIFICATION_FAILED");
            setFeedbackMessage(
              "Verification check could not complete. Please refresh the check and try again."
            );
          },
        }
      );
      setTurnstileReady(true);
    };

    if (window.turnstile) {
      mountWidget();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src*="challenges.cloudflare.com/turnstile/v0/api.js"]'
      );
      const handleLoad = () => mountWidget();

      if (existingScript) {
        existingScript.addEventListener("load", handleLoad);
      } else {
        const script = document.createElement("script");
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        script.addEventListener("load", handleLoad);
        document.head.appendChild(script);
      }
    }

    return () => {
      cancelled = true;
      if (window.turnstile && turnstileWidgetIdRef.current) {
        try {
          window.turnstile.remove(turnstileWidgetIdRef.current);
        } catch {
          // Ignore unmount cleanup
        }
        turnstileWidgetIdRef.current = null;
      }
    };
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (
      status === "VALIDATION_ERROR" ||
      status === "VERIFICATION_FAILED" ||
      status === "SERVER_ERROR" ||
      status === "RATE_LIMITED"
    ) {
      setStatus("IDLE");
      setFeedbackMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inFlightRef.current || status === "SENDING") return;

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedSubject = formData.subject.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || trimmedName.length < 2) {
      setStatus("VALIDATION_ERROR");
      setFeedbackMessage("Please enter your name (at least 2 characters).");
      return;
    }

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setStatus("VALIDATION_ERROR");
      setFeedbackMessage("Please enter a valid email address.");
      return;
    }

    if (!trimmedMessage || trimmedMessage.length < 10) {
      setStatus("VALIDATION_ERROR");
      setFeedbackMessage("Please provide a message of at least 10 characters.");
      return;
    }

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setStatus("VERIFICATION_FAILED");
      setFeedbackMessage(
        "Please complete the human verification check before sending."
      );
      return;
    }

    inFlightRef.current = true;
    setStatus("SENDING");
    setFeedbackMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage,
          website: formData.website,
          turnstileToken,
          idempotencyKey: idempotencyKeyRef.current,
        }),
      });

      const data = await res.json().catch(() => null);

      if (res.ok && data?.success) {
        setStatus("SENT");
        setFeedbackMessage(
          data.message || "Message received successfully. Sai will respond promptly."
        );
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          website: "",
        });
        idempotencyKeyRef.current = createIdempotencyKey();
        resetTurnstileWidget();
        return;
      }

      if (res.status === 429 || data?.code === "RATE_LIMITED" || data?.code === "DAILY_LIMIT_REACHED") {
        setStatus("RATE_LIMITED");
        setFeedbackMessage(
          data?.error ||
            "Too many requests right now. Please wait before trying again or email directly."
        );
        resetTurnstileWidget();
        return;
      }

      if (data?.code === "VERIFICATION_FAILED") {
        setStatus("VERIFICATION_FAILED");
        setFeedbackMessage(
          data?.error ||
            "Verification failed or expired. Please complete the check and try again."
        );
        resetTurnstileWidget();
        return;
      }

      if (res.status === 400 || data?.code === "VALIDATION_ERROR") {
        setStatus("VALIDATION_ERROR");
        setFeedbackMessage(
          data?.error || "Please review your details and try again."
        );
        return;
      }

      if (res.status === 409 || data?.code === "DUPLICATE_SUBMISSION") {
        setStatus("VALIDATION_ERROR");
        setFeedbackMessage(
          data?.error || "This inquiry was already received. Edit to send a new message."
        );
        idempotencyKeyRef.current = createIdempotencyKey();
        resetTurnstileWidget();
        return;
      }

      setStatus("SERVER_ERROR");
      setFeedbackMessage(
        data?.error ||
          "Temporary delivery issue. Please retry shortly or email directly."
      );
      resetTurnstileWidget();
    } catch {
      setStatus("SERVER_ERROR");
      setFeedbackMessage(
        "Network error. Please check your connection and try again."
      );
      resetTurnstileWidget();
    } finally {
      inFlightRef.current = false;
    }
  };

  const focusForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("contact-name")?.focus();
  };

  const requestCv = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setFormData((prev) => ({
      ...prev,
      subject: prev.subject || "Resume / CV Request",
    }));
    document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" });
    document.getElementById("contact-name")?.focus();
  };

  const isErrorState =
    status === "VALIDATION_ERROR" ||
    status === "RATE_LIMITED" ||
    status === "VERIFICATION_FAILED" ||
    status === "SERVER_ERROR";

  return (
    <section
      id="contact"
      className="py-20 md:py-28 pb-24 xl:pb-28 relative overflow-hidden bg-obsidian/55 md:bg-obsidian/45 border-t border-graphite/50 z-10 scroll-mt-20 sm:scroll-mt-24"
    >
      {/* Background Cinematic Image Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-25">
        <Image
          src="/images/contact_bg.jpg"
          alt="Cinematic Symbiote Contact Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center filter brightness-75 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/85 to-obsidian/95" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 space-y-10 sm:space-y-12">
        {/* Section Header */}
        <div className="inline-flex items-center gap-2 font-mono text-xs text-venom-cyan uppercase tracking-widest font-bold">
          <span className="w-2 h-2 rounded-sm bg-venom-cyan" />
          <span>09 // CONNECT</span>
        </div>

        {/* Closing Headline */}
        <div className="space-y-3">
          <h2 className="font-display font-bold text-5xl sm:text-7xl md:text-8xl lg:text-[7rem] text-symbiote-white tracking-tight leading-[0.88] uppercase drop-shadow-[0_10px_40px_rgba(0,0,0,0.95)]">
            LET&apos;S BUILD <br />
            SOMETHING <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-symbiote-white via-venom-cyan to-electric-blue">
              TOGETHER.
            </span>
          </h2>
        </div>

        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Direct Channels (3 Cols) */}
          <div className="lg:col-span-3 rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-5 sm:p-6 space-y-4 shadow-xl">
            <span className="font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase block pb-2 border-b border-graphite/70">
              DIRECT CHANNELS
            </span>

            <div className="space-y-2.5 font-mono text-xs">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 p-3 rounded-xl bg-bio-dark border border-graphite hover:border-venom-cyan text-symbiote-white hover:text-venom-cyan transition-all"
              >
                <Mail className="w-4 h-4 text-venom-cyan shrink-0" />
                <span>Email Me</span>
              </a>

              <a
                href={personalInfo.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-xl bg-bio-dark border border-graphite hover:border-venom-cyan text-symbiote-white hover:text-venom-cyan transition-all"
              >
                <Linkedin className="w-4 h-4 text-venom-cyan shrink-0" />
                <span>LinkedIn Profile</span>
              </a>

              <a
                href="#contact-form"
                onClick={requestCv}
                className="flex items-center gap-3 p-3 rounded-xl bg-bio-dark border border-graphite hover:border-venom-cyan text-symbiote-white hover:text-venom-cyan transition-all"
              >
                <FileText className="w-4 h-4 text-venom-cyan shrink-0" />
                <span>Request CV</span>
              </a>

              <a
                href="#contact-form"
                onClick={focusForm}
                className="flex items-center gap-3 p-3 rounded-xl bg-bio-dark border border-graphite hover:border-venom-cyan text-symbiote-white hover:text-venom-cyan transition-all"
              >
                <Calendar className="w-4 h-4 text-venom-cyan shrink-0" />
                <span>Send Inquiry</span>
              </a>
            </div>
          </div>

          {/* Center Column: Send Message Form (6 Cols) */}
          <div
            id="contact-form"
            className="lg:col-span-6 rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-5 sm:p-6 space-y-4 shadow-xl"
          >
            <span className="font-mono text-xs text-venom-cyan font-bold tracking-widest uppercase block pb-2 border-b border-graphite/70">
              SEND A MESSAGE
            </span>

            <form onSubmit={handleSubmit} noValidate className="space-y-4 relative">
              {/* Invisible, Keyboard-Inaccessible Honeypot Field */}
              <div
                aria-hidden="true"
                className="absolute -left-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none"
              >
                <label htmlFor="contact-website-trap">Website</label>
                <input
                  id="contact-website-trap"
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formData.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] text-text-secondary uppercase tracking-wider"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    required
                    maxLength={100}
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Alex Morgan"
                    className="w-full px-4 py-3 rounded-xl bg-bio-dark border border-graphite text-symbiote-white placeholder:text-text-muted font-sans text-base sm:text-xs focus:border-venom-cyan focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] text-text-secondary uppercase tracking-wider"
                  >
                    Your Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    required
                    maxLength={254}
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 rounded-xl bg-bio-dark border border-graphite text-symbiote-white placeholder:text-text-muted font-sans text-base sm:text-xs focus:border-venom-cyan focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-[10px] text-text-secondary uppercase tracking-wider"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  maxLength={150}
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Role opportunity, consulting, or collaboration"
                  className="w-full px-4 py-3 rounded-xl bg-bio-dark border border-graphite text-symbiote-white placeholder:text-text-muted font-sans text-base sm:text-xs focus:border-venom-cyan focus:outline-none transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-[10px] text-text-secondary uppercase tracking-wider"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  maxLength={4000}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share context about your initiative or opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-bio-dark border border-graphite text-symbiote-white placeholder:text-text-muted font-sans text-base sm:text-xs focus:border-venom-cyan focus:outline-none transition-colors resize-none"
                />
              </div>

              {/* Cloudflare Turnstile Verification Widget */}
              {TURNSTILE_SITE_KEY ? (
                <div className="rounded-xl bg-bio-dark/90 border border-graphite p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div ref={turnstileContainerRef} className="min-h-[65px] flex items-center" />
                  {!turnstileReady && (
                    <span className="font-mono text-[10px] text-text-muted uppercase">
                      Loading security check...
                    </span>
                  )}
                </div>
              ) : (
                <div className="rounded-xl bg-bio-dark/70 border border-graphite px-3.5 py-2.5 flex items-center gap-2 font-mono text-[10px] text-text-secondary">
                  <ShieldCheck className="w-4 h-4 text-venom-cyan shrink-0" />
                  <span>
                    Spam protection checks are enforced on submission. Configure Turnstile site key for interactive verification.
                  </span>
                </div>
              )}

              {isErrorState && (
                <div
                  role="alert"
                  className={`p-3 rounded-xl border flex items-start gap-2.5 font-mono text-xs ${
                    status === "RATE_LIMITED"
                      ? "bg-amber-950/50 border-amber-500/50 text-amber-200"
                      : "bg-red-950/50 border-red-500/50 text-red-200"
                  }`}
                >
                  {status === "RATE_LIMITED" ? (
                    <Clock className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-400 mt-0.5" />
                  )}
                  <div className="space-y-1">
                    <span>{feedbackMessage}</span>
                    {(status === "SERVER_ERROR" || status === "RATE_LIMITED") && (
                      <p className="text-[10px] text-text-secondary">
                        You can retry in a moment or reach out directly via Email / LinkedIn.
                      </p>
                    )}
                  </div>
                </div>
              )}

              {status === "SENT" && (
                <div
                  role="status"
                  className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/50 flex items-center gap-2 text-emerald-200 font-mono text-xs"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>{feedbackMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "SENDING"}
                data-cursor="SUBMIT"
                className="w-full py-3.5 rounded-xl font-mono text-xs font-bold tracking-wider text-symbiote-white bg-gradient-to-r from-deep-blue via-electric-blue to-venom-cyan border border-venom-cyan/70 hover:brightness-110 transition-all shadow-[0_0_20px_rgba(0,168,214,0.4)] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "SENDING" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-symbiote-white" />
                    <span>SENDING MESSAGE...</span>
                  </>
                ) : (
                  <>
                    <span>SEND MESSAGE</span>
                    <Send className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Column: Quote Card (3 Cols) */}
          <div className="lg:col-span-3 space-y-4">
            <div className="rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-6 space-y-3 shadow-xl">
              <Quote className="w-6 h-6 text-venom-cyan opacity-80" />
              <p className="font-sans text-xs sm:text-sm text-symbiote-white leading-relaxed italic">
                &ldquo;{personalInfo.tagline}&rdquo;
              </p>
              <div className="pt-2 font-mono text-[10px] text-text-secondary">
                — {personalInfo.name}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

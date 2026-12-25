import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PLACEHOLDER_KEYS = new Set([
  "re_123456789_example",
  "paste_your_resend_api_key_here",
  "re_your_key_here",
]);

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields (name, email, message)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const recipientEmail =
      process.env.CONTACT_EMAIL?.trim() || "saikumar009.sk87@gmail.com";
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() ||
      "SKC Portfolio <onboarding@resend.dev>";

    if (!resendApiKey || PLACEHOLDER_KEYS.has(resendApiKey)) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please reach out directly via email or LinkedIn.",
        },
        { status: 503 }
      );
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject || "Portfolio Inquiry");
    const safeMessageHtml = escapeHtml(message).replace(/\n/g, "<br />");

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${resendApiKey}`,
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        reply_to: email,
        subject: `[Portfolio Inquiry] ${subject || "New Message"} - from ${name}`,
        html: `
          <div style="font-family: Arial, sans-serif; color: #111827; line-height: 1.6;">
            <h2 style="margin-bottom: 12px;">New Inquiry from SKC's Portfolio</h2>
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

    if (!res.ok) {
      const errorData = await res.json().catch(() => null);
      console.error("Resend API error:", res.status, errorData);
      return NextResponse.json(
        {
          error:
            "Unable to deliver your message right now. Please try emailing directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Message received successfully. Sai will respond shortly!",
    });
  } catch (err) {
    console.error("Contact API handler error:", err);
    return NextResponse.json(
      { error: "Failed to transmit message. Please try again." },
      { status: 500 }
    );
  }
}

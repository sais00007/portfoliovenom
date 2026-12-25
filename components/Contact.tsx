"use client";

import { useState } from "react";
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
  Globe,
} from "lucide-react";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Honeypot spam trap
  });

  const [status, setStatus] = useState<"IDLE" | "SENDING" | "SENT" | "ERROR">(
    "IDLE"
  );
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === "ERROR") {
      setStatus("IDLE");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Ignore automated honeypot fills cleanly
    if (formData.website.trim() !== "") {
      setStatus("SENT");
      return;
    }

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const trimmedMessage = formData.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus("ERROR");
      setErrorMessage("Please fill out your name, email, and message.");
      return;
    }

    if (!emailRegex.test(trimmedEmail)) {
      setStatus("ERROR");
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setStatus("SENDING");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: formData.subject.trim(),
          message: trimmedMessage,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setStatus("SENT");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
          website: "",
        });
      } else {
        setStatus("ERROR");
        setErrorMessage(
          data.error || "Something went wrong. Please try again."
        );
      }
    } catch {
      setStatus("ERROR");
      setErrorMessage("Network error. Please check your connection.");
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

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Honeypot Spam Field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={formData.website}
                onChange={handleChange}
                className="hidden"
              />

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
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share context about your initiative or opportunity..."
                  className="w-full px-4 py-3 rounded-xl bg-bio-dark border border-graphite text-symbiote-white placeholder:text-text-muted font-sans text-base sm:text-xs focus:border-venom-cyan focus:outline-none transition-colors resize-none"
                />
              </div>

              {status === "ERROR" && (
                <div
                  role="alert"
                  className="p-3 rounded-xl bg-red-950/50 border border-red-500/50 flex items-center gap-2 text-red-200 font-mono text-xs"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 text-red-400" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {status === "SENT" && (
                <div
                  role="status"
                  className="p-3 rounded-xl bg-emerald-950/50 border border-emerald-500/50 flex items-center gap-2 text-emerald-200 font-mono text-xs"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>Message sent successfully! I will respond promptly.</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === "SENDING"}
                data-cursor="SUBMIT"
                className="w-full py-3.5 rounded-xl font-mono text-xs font-bold tracking-wider text-symbiote-white bg-gradient-to-r from-deep-blue via-electric-blue to-venom-cyan border border-venom-cyan/70 hover:brightness-110 transition-all shadow-[0_0_20px_rgba(0,168,214,0.4)] flex items-center justify-center gap-2 disabled:opacity-50"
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

          {/* Right Column: Quote & Status Snapshot (3 Cols) */}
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

            <div className="rounded-2xl bg-card-dark/95 backdrop-blur-xl border border-graphite p-5 space-y-3 shadow-xl">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-mono text-[10px] text-symbiote-white font-bold uppercase tracking-wider">
                  AVAILABILITY STATUS
                </span>
              </div>
              <p className="font-mono text-[11px] text-text-secondary">
                {personalInfo.status}
              </p>
              <div className="flex items-center gap-2 pt-2 border-t border-graphite/70 font-mono text-[10px] text-text-secondary">
                <Globe className="w-3.5 h-3.5 text-venom-cyan shrink-0" />
                <span>{personalInfo.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

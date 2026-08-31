# Sai Kumar Chukka — Venom-Inspired Portfolio

An award-level digital portfolio application built for **Sai Kumar Chukka** (Associate Project Manager & Business Analyst) with an original Venom/symbiote visual aesthetic, obsidian dark design system, and high-density interaction quality.

---

## 🚀 Features

- **Venom/Symbiote Aesthetic**: Obsidian black base (`#050505`), electric blue (`#1677FF`, `#39A9FF`) and subtle crimson accents, bio-mesh textures, and interactive canvas liquid tendrils.
- **Hero & Identity Anchor**: High-impact editorial typography, studio portrait cutout with rim lighting, ID badge card, and floating counter cards.
- **Competency Matrix**: 6 specialized capability cards with deliverable tags and hover illumination.
- **Asymmetric Editorial Projects**: Mixed-grid case study presentation with interactive deep-dive modal views.
- **Career Chronology**: Illuminated progress timeline detailing Agile experience and delivery metrics.
- **7-Stage Delivery Lifecycle**: Interactive neural process flow (`DISCOVER` → `ANALYZE` → `DESIGN` → `BUILD` → `TEST` → `DELIVER` → `IMPROVE`).
- **Interactive Skill Matrix**: Categorized skill progress levels and technology ecosystem.
- **Masonry Work Gallery**: Lightbox modal overlay supporting keyboard navigation (`ESC`, Arrow Keys).
- **Serverless Contact Form**: Built for Vercel deployment with Resend API integration support.
- **Floating Social Dock**: Bottom glass dock with tooltip hints and magnetic hover scaling.

---

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion & Canvas API
- **Icons**: Lucide React

---

## 💻 Local Development Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Configure Environment Variables** (Optional for Resend Email):
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Production Build & Verification**:
   ```bash
   npm run build
   npm run start
   ```

---

## 🌐 Vercel Deployment Instructions

1. Push this repository to GitHub/GitLab.
2. Log into your [Vercel Dashboard](https://vercel.com).
3. Click **Add New Project** and import this repository.
4. Set the Framework Preset to **Next.js**.
5. Add Optional Environment Variables:
   - `RESEND_API_KEY`: Your Resend API key for transactional emails.
   - `CONTACT_EMAIL`: Recipient email address for contact form submissions.
6. Click **Deploy**. Vercel will automatically build and deploy the application.

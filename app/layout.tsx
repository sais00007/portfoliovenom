import type { Metadata } from "next";
import { Bebas_Neue, Oswald, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "SKC's - Portfolio",
  description:
    "Portfolio of Sai Kumar Chukka, Senior Business Analyst with 8 years of experience bridging Business Analysis, Product Thinking, and Project Delivery.",
  keywords: [
    "Sai Kumar Chukka",
    "Senior Business Analyst",
    "Business Analysis",
    "Product Thinking",
    "Project Delivery",
    "Requirements Engineering",
    "BRD FRD",
    "Stakeholder Collaboration",
  ],
  authors: [{ name: "Sai Kumar Chukka" }],
  openGraph: {
    title: "Sai Kumar Chukka | Senior Business Analyst",
    description:
      "Senior Business Analyst bridging Business Analysis, Product Thinking, and Project Delivery across 50+ portfolio projects.",
    url: "https://saikumarchukka.vercel.app",
    siteName: "Sai Kumar Chukka Portfolio",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.png?v=2",
    shortcut: "/favicon.png?v=2",
    apple: "/favicon.png?v=2",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sai Kumar Chukka | Senior Business Analyst",
    description:
      "Senior Business Analyst bridging Business Analysis, Product Thinking, and Project Delivery.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`dark scroll-smooth ${bebas.variable} ${oswald.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-obsidian text-text-primary antialiased selection:bg-accent-blue selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}

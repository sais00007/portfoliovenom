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
  title: "Sai Kumar Chukka | Associate Project Manager & Business Analyst",
  description:
    "Portfolio of Sai Kumar Chukka, Associate Project Manager and Business Analyst working across product, technology, software delivery and digital experiences.",
  keywords: [
    "Sai Kumar Chukka",
    "Associate Project Manager",
    "Business Analyst",
    "Product Management",
    "Agile Scrum",
    "Requirements Engineering",
    "UAT Delivery",
    "FinTech BA",
  ],
  authors: [{ name: "Sai Kumar Chukka" }],
  openGraph: {
    title: "Sai Kumar Chukka | Associate Project Manager & Business Analyst",
    description:
      "Portfolio of Sai Kumar Chukka, Associate Project Manager and Business Analyst working across product, technology, software delivery and digital experiences.",
    url: "https://saikumarchukka.vercel.app",
    siteName: "Sai Kumar Chukka Portfolio",
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sai Kumar Chukka | Associate Project Manager & Business Analyst",
    description:
      "Associate Project Manager and Business Analyst working across product, technology, and agile software delivery.",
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

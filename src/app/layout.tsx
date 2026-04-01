import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ANAQIO — Digital Precision. Intentional Transformation.",
  description:
    "A boutique digital agency engineering sustainable, high-performance systems. Fewer clients, more profit. 10+ years of founding experience distilled into a new paradigm.",
  keywords: [
    "digital transformation",
    "software engineering",
    "legacy modernization",
    "boutique agency",
    "sustainable engineering",
    "CTO as a service",
  ],
  authors: [{ name: "ANAQIO" }],
  openGraph: {
    title: "ANAQIO — Digital Precision. Intentional Transformation.",
    description:
      "A boutique digital agency engineering sustainable, high-performance systems.",
    type: "website",
    locale: "en_US",
    siteName: "ANAQIO",
  },
  twitter: {
    card: "summary_large_image",
    title: "ANAQIO — Digital Precision. Intentional Transformation.",
    description:
      "A boutique digital agency engineering sustainable, high-performance systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

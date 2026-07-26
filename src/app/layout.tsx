import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import Providers from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Generative Intelligence - Create Anything",
  description: "Create anything with Generative Intelligence. No coding required. Turn your ideas into working apps and games in minutes.",
  icons: {
    icon: [
      { url: "/favicon-32.png?v=2", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16.png?v=2", type: "image/png", sizes: "16x16" },
    ],
    apple: [
      { url: "/logo.png?v=2", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon-32.png?v=2",
  },
  openGraph: {
    title: "Generative Intelligence - Create Anything",
    description: "Turn your ideas into working apps and games in minutes. No coding required.",
    url: "https://generativeint.app",
    siteName: "Generative Intelligence",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Generative Intelligence Logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Generative Intelligence - Create Anything",
    description: "Turn your ideas into working apps and games in minutes. No coding required.",
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon-32.png?v=2" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon-16.png?v=2" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/logo.png?v=2" />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}

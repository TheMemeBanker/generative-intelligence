import type { Metadata } from "next";
import { Inter, Silkscreen } from "next/font/google";
import Providers from "@/components/Providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const pixel = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pixel",
});

export const metadata: Metadata = {
  title: "Generative Intelligence - Create Anything",
  description: "Create anything with Generative Intelligence. No coding required. Turn your ideas into working apps and games in minutes.",
  icons: {
    icon: [
      { url: "/favicon-32.png?v=3", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16.png?v=3", type: "image/png", sizes: "16x16" },
    ],
    apple: [
      { url: "/apple-touch.png?v=3", sizes: "180x180", type: "image/png" },
    ],
    shortcut: "/favicon-32.png?v=3",
  },
  metadataBase: new URL("https://generativeint.app"),
  openGraph: {
    title: "Generative Intelligence - Create Anything",
    description: "Turn your ideas into working apps and games in minutes. No coding required.",
    url: "https://generativeint.app",
    siteName: "Generative Intelligence",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Generative Intelligence Logo",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Generative Intelligence - Create Anything",
    description: "Turn your ideas into working apps and games in minutes. No coding required.",
    images: ["/og.png"],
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
        <link rel="icon" href="/favicon-32.png?v=3" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon-16.png?v=3" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/apple-touch.png?v=3" />
      </head>
      <body className={`${inter.variable} ${pixel.variable} font-sans antialiased`}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

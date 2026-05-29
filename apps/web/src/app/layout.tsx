import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Overt — What your AI conversations reveal",
  description:
    "Upload your ChatGPT, Claude, Gemini, and Grok exports. Overt reads them all and generates insight reports that tell you something true about how you think.",
  openGraph: {
    title: "Overt — What your AI conversations reveal",
    description:
      "Upload your ChatGPT, Claude, Gemini, and Grok exports. Overt reads them all and generates insight reports that tell you something true about how you think.",
    url: "https://overt.streamables.live",
    siteName: "Overt",
    locale: "en_AU",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100">
        {children}
      </body>
    </html>
  );
}

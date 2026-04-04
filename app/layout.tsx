import type { Metadata } from "next";
import Script from "next/script";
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
  title: "TubeNotes – AI YouTube Summarizer",
  description:
    "TubeNotes uses AI to instantly summarize any YouTube video — giving you the key ideas, a full outline, and action items without sitting through the whole thing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <Script
          src="https://umami.forgeai.dev/script.js"
          data-website-id="4f4c6004-5778-4309-9658-09e30615d9f4"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}

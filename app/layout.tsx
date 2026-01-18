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
  title: "Plan Vault",
  description: "A futuristic workspace to organize plans with photos and sub-plans.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="min-h-screen bg-black text-zinc-50">
          <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(56,189,248,0.22),transparent_60%),radial-gradient(60%_60%_at_80%_20%,rgba(168,85,247,0.18),transparent_55%),radial-gradient(60%_60%_at_20%_30%,rgba(34,211,238,0.14),transparent_55%)]" />
          <div className="pointer-events-none fixed inset-0 opacity-30 [background-image:linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:52px_52px]" />
          <div className="relative">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}

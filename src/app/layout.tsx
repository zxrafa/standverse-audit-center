import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuditProvider } from "@/context/AuditContext";
import { Navbar } from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Standverse Audit Center",
  description:
    "Central interativa de auditoria, revisão visual e aprovação de melhorias do servidor Discord Standverse | Bot.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#09090b] text-zinc-50 flex flex-col">
        <AuditProvider>
          <Suspense fallback={<div className="h-16 border-b border-white/8 bg-[#09090b]" />}>
            <Navbar />
          </Suspense>
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:py-8">{children}</main>
        </AuditProvider>
      </body>
    </html>
  );
}

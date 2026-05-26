import type { Metadata } from "next";
import React from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "ByteScript Studio",
  description: "Simulation-First AI Operating System",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <meta name="referrer" content="no-referrer" />
      <body className="bg-[#030712] text-slate-100 min-h-screen font-sans antialiased text-left selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}

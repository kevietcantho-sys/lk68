import type { Metadata } from "next";
import Script from "next/script";
import { Toaster } from "react-hot-toast";
import "./globals.css";

export const metadata: Metadata = {
  title: "LK68 Admin",
  description: "LK68 Administration Dashboard",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <Script src="/config.js" strategy="beforeInteractive" />
      </head>
      <body className="min-h-screen bg-white antialiased">
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}

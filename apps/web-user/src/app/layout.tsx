import type { Metadata } from "next";
import { Exo, Montserrat, Nunito_Sans } from "next/font/google";
import Script from "next/script";
import { I18nProvider } from "@/i18n";
import { AppProviders } from "./providers";
import "./globals.css";

const exo = Exo({
  subsets: ["latin", "vietnamese"],
  variable: "--font-exo",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "vietnamese"],
  variable: "--font-montserrat",
  display: "swap",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-nunito-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "LK68",
  description: "LK68 Gaming Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      className={`dark ${exo.variable} ${montserrat.variable} ${nunitoSans.variable}`}
    >
      <head>
        <Script src="/config.js" strategy="beforeInteractive" />
        <link rel="stylesheet" href="/tcplayer/tcplayer.min.css" />
        <Script
          src="/tcplayer/tcplayer.v5.3.3.min.js"
          strategy="beforeInteractive"
        />
      </head>
      <body
        className="min-h-screen bg-background font-sans text-white antialiased"
        style={{ backgroundColor: "#15161B" }}
      >
        <I18nProvider>
          <AppProviders>{children}</AppProviders>
        </I18nProvider>
      </body>
    </html>
  );
}

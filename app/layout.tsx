import type { Metadata } from "next";
import localFont from "next/font/local";
import { Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { Toaster } from "sonner";
import Script from "next/script";
import { siteMeta } from "@/content/site";
import "./globals.css";

// Satoshi Regular loaded locally from public/fonts/ (weight 400 only).
const satoshi = localFont({
  src: [
    {
      path: "../public/fonts/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

// Mono font used only for code snippets and trace blocks.
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMeta.url),
  title: siteMeta.title,
  description: siteMeta.description,
  authors: [{ name: "Ahmad Imran" }],
  openGraph: {
    title: siteMeta.title,
    description: siteMeta.description,
    type: "website",
  },
  verification: {
    google: "VMDzTCjPuPvMQv8nE4t_obHGaCBtmmY28Bm3IwrfeME",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-T582FH00TY"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-T582FH00TY');
          `}
        </Script>
      </head>
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)] font-sans selection:bg-[#F5A524]/30 selection:text-[#F5A524]">
        {children}
        <Toaster position="bottom-right" />
        <Analytics />
      </body>
    </html>
  );
}

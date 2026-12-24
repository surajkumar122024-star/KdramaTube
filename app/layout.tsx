import type { Metadata } from "next";
import { Fraunces, Work_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kdramastube.vercel.app"),
  title: {
    default: "DramaVerse — Korean, Chinese & Turkish Dramas",
    template: "%s | DramaVerse",
  },
  description:
    "Explore a curated catalog of the best Korean, Chinese, and Turkish dramas. Find your next binge-worthy show on DramaVerse.",
  keywords: ["Korean drama", "Chinese drama", "Turkish drama", "kdrama", "cdrama", "drama catalog"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    siteName: "DramaVerse",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    google: "GGvF0UPj84iXp1cP1DJ_wHErlNISZjBJvqL34DwgOOY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${workSans.variable} ${fraunces.variable}`}>
      <head>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6461565201811259"
          google.com, pub-6461565201811259, DIRECT, f08c47fec0942fa0
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="bg-[var(--color-bg)] text-[var(--color-text)] antialiased min-h-screen">
        <Header />
        <main className="pt-16">{children}</main>
                <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-84LDHM91NL"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-84LDHM91NL');
          `}
        </Script>
        <Footer />
      </body>
    </html>
  );
}

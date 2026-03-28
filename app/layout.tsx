import type { Metadata, Viewport } from "next";
import type { CSSProperties } from "react";
import Script from "next/script";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SchemaOrg } from "@/components/SchemaOrg";
import { getSiteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const siteUrl = getSiteUrl();
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const heroImagePath = `${basePath}/images/ChatGPT%20Image%20Mar%2018%2C%202026%2C%2003_55_45%20PM.png`;
const googleAdsId = "AW-18043240950";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Eren Psikoteknik | Muğla Psikoteknik Değerlendirme Merkezi",
    template: "%s | Eren Psikoteknik",
  },
  description:
    "Eren Psikoteknik, Muğla'da T.C. Sağlık Bakanlığı onaylı psikoteknik değerlendirme merkezi. Sürücü belgesi aynı gün sonuç.",
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: "/",
    siteName: "Eren Psikoteknik",
    title: "Eren Psikoteknik | Muğla Psikoteknik Değerlendirme Merkezi",
    description:
      "Muğla'da Sağlık Bakanlığı onaylı psikoteknik değerlendirme merkezi. Sürücü belgesi ve iş yeri uygunluk değerlendirmelerinde aynı gün sonuç.",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${inter.variable} ${plusJakarta.variable}`}
        style={
          {
            "--hero-image-url": `url("${heroImagePath}")`,
          } as CSSProperties
        }
      >
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${googleAdsId}`}
          strategy="afterInteractive"
        />
        <Script id="google-ads-gtag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${googleAdsId}');
          `}
        </Script>
        <SchemaOrg />
        <a href="#main-content" className="skip-link">
          İçeriğe geç
        </a>
        <div className="page-shell">
          <AnnouncementBar />
          <Navbar />
          <main id="main-content" className="page-content">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}


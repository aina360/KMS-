import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "KPS Prime Wealth | Mutual Funds, Bonds, PMS, AIF, Insurance & Tax – Kolkata",
    template: "%s | KPS Prime Wealth",
  },
  description:
    "KPS Prime Wealth helps individuals and families grow, protect and manage wealth through Mutual Funds, Bonds, PMS, AIF, Insurance and Income Tax services. AMFI Registered Mutual Fund Distributor, Kolkata.",
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "KPS Prime Wealth – Smart Financial Planning For A Secure Future",
    description: "Mutual Funds, Bonds, PMS, AIF, Insurance and Income Tax services led by Krishna Prasad Singh.",
    images: ["/images/hero.png"],
  },
};

export const viewport: Viewport = { themeColor: "#1f2328" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: site.name,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/images/hero.png`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Mirania Horizon, 1005, E.M. Bypass, 1st Floor, Room No 116",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    postalCode: "700105",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}

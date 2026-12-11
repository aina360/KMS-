import { Suspense } from "react";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FooterCta from "@/components/FooterCta";
import FooterCtaGate from "@/components/FooterCtaGate";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-white focus:p-3">
        Skip to content
      </a>
      <TopBar />
      <Suspense fallback={<div className="h-[65px] border-b border-black/10 bg-white" />}>
        <Header />
      </Suspense>
      <main id="main" className="flex-1">
        {children}
      </main>
      <Suspense fallback={null}>
        <FooterCtaGate>
          <FooterCta />
        </FooterCtaGate>
      </Suspense>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}

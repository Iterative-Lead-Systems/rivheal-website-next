import type { Metadata } from "next";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Modules from "@/components/Modules";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import {
  HOME_DESCRIPTION,
  HOME_OG_DESCRIPTION,
  HOME_TITLE,
  pageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: HOME_TITLE,
  description: HOME_DESCRIPTION,
  ogDescription: HOME_OG_DESCRIPTION,
  path: "/",
  absolute: true,
});

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <Header />
      <main id="main-content">
        <Hero />
        <TrustBar />
        <Modules />
        <Features />
        <Stats />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

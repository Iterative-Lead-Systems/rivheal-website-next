import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactSupportModal from "@/components/ContactSupportModal";
import FaqContent from "@/domain/faq-content/FaqContent";
import { faqs } from "@/data/faq";

export const metadata: Metadata = {
  title: "FAQ & Help Center",
  description:
    "Answers for patients, hospital staff, home care, EMR workflows, billing, and subscriptions on RivHeal.",
  alternates: { canonical: "/faq" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim(),
    },
  })),
};

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />
      <FaqContent />
      <Footer />
      <ContactSupportModal />
    </div>
  );
}

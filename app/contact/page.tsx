import type { Metadata } from "next";
import ContentPage from "@/domain/contact-content/ContactContent";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact RivHeal | Get in Touch",
  description:
    "Contact RivHeal to learn more about our healthcare technology, discuss your needs, or reach our team.",
  path: "/contact",
  absolute: true,
});

export default function ContactPage() {
  return <ContentPage />;
}

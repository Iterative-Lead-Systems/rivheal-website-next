import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Patient Experience",
  description:
    "RivHeal patient portal technology for appointment booking, live queue tracking, digital medical records, and telemedicine.",
  path: "/patient-experience",
});

export default function PatientExperienceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

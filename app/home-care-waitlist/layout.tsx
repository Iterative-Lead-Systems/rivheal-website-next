import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Home Care Waitlist",
  description:
    "Join the RivHeal home care waitlist for healthcare delivered at home by verified practitioners.",
  path: "/home-care-waitlist",
});

export default function HomeCareWaitlistLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

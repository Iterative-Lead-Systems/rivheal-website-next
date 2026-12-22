import type { Metadata } from "next";
import RequestDemoContent from "@/domain/request-content/RequestContent";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Request a RivHeal Demo | Get Started",
  description:
    "Request a RivHeal demo to explore its healthcare technology and discuss how it may support your organisation.",
  path: "/request-demo",
  absolute: true,
});

export default function RequestDemoPage() {
  return <RequestDemoContent />;
}

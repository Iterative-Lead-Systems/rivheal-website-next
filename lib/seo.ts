import type { Metadata } from "next";

export const SITE_URL = "https://rivheal.com";
export const SITE_NAME = "RivHeal";

export const HOME_TITLE = "RivHeal | Connected Healthcare Experience";

export const HOME_DESCRIPTION =
  "RivHeal connects Nigeria's healthcare ecosystem through digital medical records, hospital operations, appointment booking, telemedicine, and emergency care coordination, supporting healthcare providers and patients in one connected experience.";

export const HOME_OG_DESCRIPTION =
  "Connecting healthcare providers and patients through digital medical records, healthcare operations, appointments, and emergency care, all within a single connected healthcare ecosystem.";

/**
 * Public GA4 measurement ID. It is visible in the page source, so it is not a secret.
 * Set NEXT_PUBLIC_GA_ID to override it, or to "off" to disable analytics.
 */
export const DEFAULT_GA_MEASUREMENT_ID = "G-HR8CYX9E8N";

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "RivHeal, a connected healthcare experience for providers and patients",
} as const;

/** Paths that belong to the private product, not the public marketing site. */
export const PRIVATE_PATHS = ["/api/", "/login", "/dashboard", "/admin"];

export function googleAnalyticsId(): string | undefined {
  const configured = process.env.NEXT_PUBLIC_GA_ID?.trim();
  const id = configured || DEFAULT_GA_MEASUREMENT_ID;
  if (!id || id.toLowerCase() === "off") return undefined;
  // Skip local development so preview clicks do not land in the production property.
  if (process.env.NODE_ENV !== "production") return undefined;
  return id;
}

type PageSeo = {
  /** Title without the "| RivHeal" suffix, unless absolute is true. */
  title: string;
  description: string;
  /** Path beginning with "/". Use "/" for the homepage. */
  path: string;
  /** Use the title exactly, without the root title template. */
  absolute?: boolean;
  ogDescription?: string;
};

export function pageMetadata({
  title,
  description,
  path,
  absolute = false,
  ogDescription,
}: PageSeo): Metadata {
  const canonicalPath = path === "/" ? "/" : path.replace(/\/$/, "");
  const url =
    canonicalPath === "/" ? `${SITE_URL}/` : `${SITE_URL}${canonicalPath}`;
  const socialDescription = ogDescription ?? description;
  const socialTitle =
    absolute || title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: "website",
      url,
      title: socialTitle,
      description: socialDescription,
      siteName: SITE_NAME,
      locale: "en_NG",
      images: [{ ...OG_IMAGE }],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: socialDescription,
      images: [OG_IMAGE.url],
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/rivheal.png`,
        image: `${SITE_URL}/og-image.png`,
        description: HOME_DESCRIPTION,
        email: "info@rivheal.com",
        areaServed: { "@type": "Country", name: "Nigeria" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lagos",
          addressCountry: "NG",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: "info@rivheal.com",
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: HOME_DESCRIPTION,
        publisher: { "@id": `${SITE_URL}/#organization` },
        inLanguage: "en",
      },
    ],
  };
}

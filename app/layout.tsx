import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Outfit, Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const SITE_URL = "https://rivheal.com";
const TITLE = "RivHeal | Connected Healthcare Experience";
const DESCRIPTION =
  "RivHeal connects Nigeria’s healthcare ecosystem through digital medical records, hospital operations, appointment booking, telemedicine, and emergency care coordination, supporting healthcare providers and patients in one connected experience.";
const OG_DESCRIPTION =
  "Connecting healthcare providers and patients through digital medical records, healthcare operations, appointments, and emergency care, all within a single connected healthcare ecosystem.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | RivHeal" },
  description: DESCRIPTION,
  // "./" resolves to each page's own path
  alternates: { canonical: "./" },
  authors: [{ name: "RivHeal" }],
  creator: "RivHeal",
  openGraph: {
    type: "website",
    locale: "en_NG",
    siteName: "RivHeal",
    url: "./",
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [{ url: "/rivheal.png", alt: "RivHeal Healthcare Platform" }],
  },
  // Title and description are taken from openGraph
  twitter: {
    card: "summary_large_image",
    site: "@rivheal",
    creator: "@rivheal",
    images: ["/rivheal.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/rivheal.png",
    shortcut: "/rivheal.png",
    apple: "/rivheal.png",
  },
  manifest: "/site.webmanifest",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RivHeal",
  description: DESCRIPTION,
  url: SITE_URL,
  logo: `${SITE_URL}/rivheal.png`,
  areaServed: { "@type": "Country", name: "Nigeria" },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    email: "info@rivheal.com",
    availableLanguage: ["English", "Yoruba", "Hausa", "Igbo"],
  },
};

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster richColors position="top-right" />
        </ThemeProvider>
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useContactModal } from "@/stores/contactModalStore";

const navLinks = [
  { label: "Solutions", href: "/#modules" },
  { label: "Features", href: "/#features" },
  { label: "Impact", href: "/#impact" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isFaq = pathname === "/faq";
  const [activeSection, setActiveSection] = useState<string | null>(null);

  // Scroll-spy: on the home page, highlight the section under the top third of the screen
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection(null);
      return;
    }
    const ids = navLinks
      .filter((l) => l.href.startsWith("/#"))
      .map((l) => l.href.slice(2));

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight / 3;
      let current: string | null = null;
      for (const id of ids) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (rect && rect.top <= line && rect.bottom > line) current = id;
      }
      setActiveSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const isActive = (href: string) =>
    href.startsWith("/#")
      ? pathname === "/" && activeSection === href.slice(2)
      : pathname === href;
  const ariaCurrent = (href: string) =>
    isActive(href) ? (href.startsWith("/#") ? "location" : "page") : undefined;
  const openContactModal = useContactModal((s) => s.openModal);

  return (
<<<<<<< HEAD
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <nav aria-label="Primary" className="contents">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
=======
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto h-16 flex items-center justify-between gap-4">
>>>>>>> 07be17f5fdc92c6b78e923e4ed896bbad17891af
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <Link href="/" className="flex items-center gap-2 shrink-0">
            {/* <Link href="/" className="flex items-center gap-2"> */}
            {/* TODO: add /public/rivheal.png — use text fallback until then */}
            <Image
              src="/rivheal.png"
              alt="RivHeal"
              width={499}
              height={499}
              // className="h-16 w-auto object-contain"
              className="h-[84px] sm:h-[100px] w-auto object-contain"
              style={{ maxHeight: "none" }} // override any max-height
              onError={() => {}}
              priority
            />
          </Link>
          {isFaq && (
            <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
              FAQ
            </span>
          )}
        </div>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              aria-current={ariaCurrent(link.href)}
              className={`relative text-sm transition-colors after:absolute after:left-0 after:right-0 after:-bottom-1.5 after:h-0.5 after:rounded-full after:bg-primary after:transition-transform after:duration-200 ${
                isActive(link.href)
                  ? "text-primary font-medium after:scale-x-100"
                  : "text-muted-foreground hover:text-foreground after:scale-x-0"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          {isFaq && (
            <button
              onClick={openContactModal}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
            >
              Contact Support
            </button>
          )}
          <Link
            href="/request-demo"
            className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity shadow-soft"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
<<<<<<< HEAD
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
=======
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
>>>>>>> 07be17f5fdc92c6b78e923e4ed896bbad17891af
        >
          {mobileOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-background border-b border-border/50 px-4 sm:px-6 py-4 space-y-1 max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              aria-current={ariaCurrent(link.href)}
              className={`block py-2.5 px-3 rounded-lg transition-colors ${
                isActive(link.href)
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-border/50 space-y-2">
            {isFaq && (
              <button
                onClick={() => {
                  setMobileOpen(false);
                  openContactModal();
                }}
                className="block w-full py-3 text-center rounded-xl text-sm font-semibold border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
              >
                Contact Support
              </button>
            )}
            <Link
              href="/request-demo"
              className="block py-3 text-center rounded-xl text-sm font-semibold bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity"
              onClick={() => setMobileOpen(false)}
            >
              Request Demo
            </Link>
          </div>
        </div>
      )}
      </nav>
    </header>
  );
}

"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  ChevronDown,
  ClipboardList,
  CreditCard,
  Frown,
  HeartPulse,
  Home,
  Lock,
  RefreshCw,
  Search,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  audiences,
  categories,
  faqs,
  popularTopics,
  type FaqAudience,
  type FaqIcon,
} from "@/data/faq";

const icons: Record<FaqIcon, LucideIcon> = {
  Building2,
  HeartPulse,
  Home,
  Zap,
  ClipboardList,
  CreditCard,
  RefreshCw,
  Lock,
};

const categoryById = new Map(categories.map((c) => [c.id, c]));
const audienceIds = new Set<string>(audiences.map((a) => a.id));
const stripHtml = (html: string) => html.replace(/<[^>]*>/g, " ").toLowerCase();

export default function FaqContent() {
  const [audience, setAudience] = useState<"all" | FaqAudience>("all");
  const [category, setCategory] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [openIds, setOpenIds] = useState<Set<string>>(
    () =>
      new Set(["what-is-rivheal", "patient-live-queue", "homecare-services-offered"]),
  );

  const [urlReady, setUrlReady] = useState(false);

  // Restore filters from the URL (?filter=patients&category=patient-guide)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    const filter = params.get("filter");
    if (cat && categoryById.has(cat)) {
      setCategory(cat);
      setAudience(categoryById.get(cat)!.audience);
    } else if (filter && audienceIds.has(filter)) {
      setAudience(filter as FaqAudience);
    }
    setUrlReady(true);
  }, []);

  // Keep the URL in sync with the active filters
  useEffect(() => {
    if (!urlReady) return;
    const params = new URLSearchParams(window.location.search);
    if (audience === "all") params.delete("filter");
    else params.set("filter", audience);
    if (category) params.set("category", category);
    else params.delete("category");
    const qs = params.toString();
    const url = `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`;
    window.history.replaceState(window.history.state, "", url);
  }, [urlReady, audience, category]);

  const query = search.trim().toLowerCase();
  const isSearching = query.length > 0;
  const activeCategory = category ? categoryById.get(category) : undefined;

  const visibleCategories =
    audience === "all"
      ? categories
      : categories.filter((c) => c.audience === audience);

  const filtered = useMemo(
    () =>
      faqs.filter((faq) => {
        if (category && faq.category !== category) return false;
        if (!category && audience !== "all") {
          if (categoryById.get(faq.category)?.audience !== audience) return false;
        }
        if (query) {
          return (
            faq.question.toLowerCase().includes(query) ||
            stripHtml(faq.answer).includes(query)
          );
        }
        return true;
      }),
    [audience, category, query],
  );

  const selectAudience = (id: "all" | FaqAudience) => {
    setAudience(id);
    setCategory(null);
  };

  const selectCategory = (id: string) => {
    const cat = categoryById.get(id);
    if (cat) setAudience(cat.audience);
    setCategory(id);
  };

  const toggle = (id: string) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const toggleAllVisible = () =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      const allOpen = filtered.every((f) => next.has(f.id));
      filtered.forEach((f) => (allOpen ? next.delete(f.id) : next.add(f.id)));
      return next;
    });

  const jumpToFaq = (id: string) => {
    const faq = faqs.find((f) => f.id === id);
    if (!faq) return;
    setSearch("");
    selectCategory(faq.category);
    setOpenIds((prev) => new Set(prev).add(id));
    setTimeout(() => {
      document
        .getElementById(`faq-${id}`)
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 50);
  };

  const resetAll = () => {
    setSearch("");
    selectAudience("all");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Hero + search */}
      <section className="bg-gradient-primary text-primary-foreground pt-32 pb-14 sm:pb-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider bg-white/15 px-3 py-1 rounded-full mb-4">
            Help Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight mb-3">
            How can we help you today?
          </h1>
          <p className="text-primary-foreground/80 text-sm sm:text-base mb-7">
            Search answers for patients, hospital staff, EMR workflows, and
            account subscriptions.
          </p>

          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles, e.g. home care, escrow, AI assistant, family account..."
              aria-label="Search FAQs"
              className="w-full pl-11 pr-20 py-4 rounded-2xl bg-background text-foreground placeholder:text-muted-foreground shadow-elevated focus:outline-none focus:ring-4 focus:ring-white/30 text-sm sm:text-base"
            />
            {isSearching && (
              <button
                onClick={() => setSearch("")}
                className="absolute inset-y-2 right-2 px-3 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground text-xs font-medium transition-colors"
              >
                Clear
              </button>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm">
            <span className="text-primary-foreground/80 font-medium">
              Popular topics:
            </span>
            {popularTopics.map((t) => (
              <button
                key={t.term}
                onClick={() => setSearch(t.term)}
                className="bg-white/10 hover:bg-white/20 px-3 py-1 rounded-full transition-colors"
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <main className="container mx-auto max-w-6xl px-4 py-10 sm:py-14">
        {/* Audience tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-border">
          <div className="flex flex-wrap gap-2">
            {audiences.map((a) => (
              <button
                key={a.id}
                onClick={() => selectAudience(a.id)}
                className={
                  audience === a.id
                    ? "px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-primary text-primary-foreground shadow-soft transition"
                    : "px-4 py-2 rounded-xl text-sm font-medium bg-card text-muted-foreground hover:text-foreground hover:bg-muted border border-border transition"
                }
              >
                {a.label}
              </button>
            ))}
          </div>
          <div className="text-xs sm:text-sm text-muted-foreground">
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
          </div>
        </div>

        {!isSearching && !category && (
          <>
            {/* Category grid */}
            <div className="mb-12">
              <h2 className="text-lg font-display font-bold text-foreground mb-4">
                Browse by Category
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleCategories.map((cat) => {
                  const Icon = icons[cat.icon];
                  const count = faqs.filter((f) => f.category === cat.id).length;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => selectCategory(cat.id)}
                      className="group text-left bg-card border border-border hover:border-primary rounded-2xl p-5 transition shadow-sm hover:shadow-soft flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground flex items-center justify-center mb-3.5 transition">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="font-display font-bold text-foreground group-hover:text-primary text-base mb-1 transition">
                          {cat.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {cat.description}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs font-medium text-muted-foreground group-hover:text-primary">
                        <span>
                          {count} {count === 1 ? "article" : "articles"}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          View articles <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Popular questions */}
            <div className="mb-12 bg-card rounded-2xl border border-border p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-display font-bold text-foreground">
                  Frequently Asked Questions
                </h2>
                <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full">
                  Quick Answers
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {faqs
                  .filter((f) => f.popular)
                  .map((f) => (
                    <button
                      key={f.id}
                      onClick={() => jumpToFaq(f.id)}
                      className="text-left p-3 rounded-xl hover:bg-muted border border-transparent hover:border-border flex items-center justify-between gap-3 group transition"
                    >
                      <span className="text-sm font-medium text-foreground group-hover:text-primary">
                        {f.question}
                      </span>
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0" />
                    </button>
                  ))}
              </div>
            </div>
          </>
        )}

        {/* Active category header */}
        {activeCategory && !isSearching && (
          <div className="mb-6 bg-card p-5 rounded-2xl border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <button
                onClick={() => setCategory(null)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:opacity-80 mb-1"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to all categories
              </button>
              <h2 className="text-xl font-display font-bold text-foreground">
                {activeCategory.title}
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                {activeCategory.description}
              </p>
            </div>
            <button
              onClick={toggleAllVisible}
              className="self-start sm:self-center text-xs font-medium text-muted-foreground hover:text-foreground bg-muted hover:bg-muted/80 px-3 py-2 rounded-xl transition"
            >
              Expand / Collapse All
            </button>
          </div>
        )}

        {/* FAQ accordion */}
        {filtered.length > 0 ? (
          <div className="space-y-4">
            {filtered.map((faq) => {
              const cat = categoryById.get(faq.category);
              const isOpen = isSearching || openIds.has(faq.id);
              return (
                <div
                  key={faq.id}
                  id={`faq-${faq.id}`}
                  className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => toggle(faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 sm:px-6 py-4 sm:py-5 flex items-start sm:items-center justify-between gap-4 hover:bg-muted/50 transition"
                  >
                    <div>
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-md mb-1.5">
                        {cat?.title}
                      </span>
                      <h3 className="text-base sm:text-lg font-semibold text-foreground">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-muted-foreground mt-1 sm:mt-0 shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className="faq-answer px-5 sm:px-6 pb-5 pt-3 text-sm sm:text-base text-muted-foreground leading-relaxed border-t border-border"
                        // Static, trusted content from data/faq.ts
                        dangerouslySetInnerHTML={{ __html: faq.answer }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-card rounded-2xl border border-border px-4">
            <div className="w-12 h-12 rounded-2xl bg-muted text-muted-foreground flex items-center justify-center mx-auto mb-3">
              <Frown className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-foreground mb-1">
              No matching articles found
            </h3>
            <p className="text-sm text-muted-foreground max-w-md mx-auto mb-5">
              We could not find any questions matching your search. Try
              different keywords or browse our categories.
            </p>
            <button
              onClick={resetAll}
              className="px-4 py-2 bg-gradient-primary text-primary-foreground text-sm font-medium rounded-xl hover:opacity-90 transition-opacity"
            >
              View All Articles
            </button>
          </div>
        )}

        {/* Still need help */}
        <section className="mt-14 bg-gradient-card rounded-2xl border border-primary/10 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-soft">
          <div>
            <h3 className="text-lg sm:text-xl font-display font-bold text-foreground">
              Still need help?
            </h3>
            <p className="text-sm text-muted-foreground mt-1 max-w-xl">
              Hospital staff should reach out to their hospital administrator
              first. Patients or hospital leaders looking for direct assistance
              can contact our support team at{" "}
              <a
                href="mailto:info@rivheal.com"
                className="text-primary font-medium underline"
              >
                info@rivheal.com
              </a>
              .
            </p>
          </div>
          <Link
            href="/contact"
            className="shrink-0 px-5 py-2.5 bg-gradient-primary text-primary-foreground text-sm font-semibold rounded-xl shadow-soft hover:opacity-90 transition-opacity"
          >
            Contact Support
          </Link>
        </section>
      </main>
    </>
  );
}

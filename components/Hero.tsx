"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-28 3xl:pt-48 3xl:pb-32 relative overflow-hidden">
      {/* Background radial gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--primary)/0.1)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(var(--accent)/0.08)_0%,_transparent_50%)]" />

      <div className="container mx-auto text-center relative z-10">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-primary/10 text-primary text-xs sm:text-sm font-medium mb-5 sm:mb-6 animate-fade-in">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          Now Available
        </div>

        {/* Heading */}
<<<<<<< HEAD
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-foreground mb-6 leading-tight animate-fade-in-up">
          Building a More Connected
          <span className="block text-gradient-primary">Healthcare Experience</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-in-up">
          RivHeal is a healthcare technology platform for Nigeria. It connects providers and patients through digital medical records, hospital operations, appointment booking, telemedicine, and emergency care.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up">
          <Link
            href="/request-demo"
            className="px-8 py-4 rounded-xl text-base font-semibold bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity shadow-elevated"
=======
        <h1 className="text-[2rem] leading-[1.15] sm:text-5xl md:text-6xl lg:text-7xl 3xl:text-8xl sm:leading-tight font-display font-bold text-foreground mb-5 sm:mb-6 text-balance max-w-5xl 3xl:max-w-6xl mx-auto animate-fade-in-up">
          Healthcare That Respects Your Time
          <span className="block text-gradient-primary">
            Book. Track. Heal.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg md:text-xl 3xl:text-2xl text-muted-foreground max-w-2xl 3xl:max-w-3xl mx-auto mb-8 sm:mb-10 text-pretty animate-fade-in-up">
          Book appointments in seconds. See real-time wait times. Access your
          medical records from any hospital. Stop wasting time in waiting rooms.
          Experience smarter healthcare today.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-sm sm:max-w-none mx-auto animate-fade-in-up">
          <a
            href="#modules"
            className="text-center px-8 py-3.5 sm:py-4 rounded-xl text-base font-semibold bg-gradient-primary text-primary-foreground hover:opacity-90 transition-opacity shadow-elevated"
>>>>>>> 07be17f5fdc92c6b78e923e4ed896bbad17891af
          >
            Get Started
          </Link>
          <a
            href="#modules"
            className="text-center px-8 py-3.5 sm:py-4 rounded-xl text-base font-semibold border-2 border-primary text-primary hover:bg-primary/5 transition-colors"
          >
            See Our Solutions
          </a>
        </div>

        {/* Social proof micro-copy */}
        <p className="mt-6 text-sm text-muted-foreground animate-fade-in">
          Available now · No credit card required
        </p>
      </div>

      {/* Floating decorative blobs */}
      <div className="absolute top-40 left-4 sm:left-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-primary/10 blur-xl animate-float" />
      <div
        className="absolute bottom-20 right-4 sm:right-10 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-secondary/10 blur-xl animate-float"
        style={{ animationDelay: "-2s" }}
      />
    </section>
  );
}

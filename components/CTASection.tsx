"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="py-14 md:py-20 lg:py-24">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-primary border-0 overflow-hidden relative rounded-2xl shadow-elevated"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_hsl(0_0%_100%/0.1)_0%,_transparent_50%)]" />
          <div className="px-5 py-10 sm:p-10 md:p-12 lg:p-16 text-center relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl 3xl:text-5xl font-display font-bold text-primary-foreground mb-4">
              Transform Healthcare Today
            </h2>
<<<<<<< HEAD
            <p className="text-primary-foreground/80 text-lg mb-8 max-w-xl mx-auto">
              See how RivHeal can support your hospital, clinic, or care team.
=======
            <p className="text-primary-foreground/80 text-base sm:text-lg mb-8 max-w-xl mx-auto text-pretty">
              Join thousands of patients and healthcare providers already using
              RivHeal to deliver better care.
>>>>>>> 07be17f5fdc92c6b78e923e4ed896bbad17891af
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-sm sm:max-w-none mx-auto">
              <Link
                href="/patient-experience"
                className="text-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-base font-semibold bg-gradient-warm text-primary-foreground hover:opacity-90 transition-opacity shadow-elevated"
              >
                Get Started as Patient
              </Link>
              <Link
                href="/request-demo"
                className="text-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-xl text-base font-semibold border-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:border-primary-foreground/50 transition-colors"
              >
                For Healthcare Providers
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

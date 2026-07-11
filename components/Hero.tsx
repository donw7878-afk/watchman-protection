"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import QuoteForm from "./QuoteForm";
import Icon from "./Icon";

const chips = [
  "24/7 Response",
  "Licensed, Insured & Bonded Partners",
  "All 50 States",
];

export default function Hero() {
  return (
    <section id="home" className="relative">
      <div className="absolute inset-0">
        <Image
          src="/assets/hero.png"
          alt="Professional security guard overlooking a Los Angeles property at night"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/65 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/30" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="font-heading text-blood uppercase tracking-[0.25em] text-sm mb-4">
            Security Consulting &amp; Services
          </p>
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-semibold uppercase leading-[1.05] tracking-wide">
            Nationwide Security Solutions.
            <br />
            <span className="text-blood">One Trusted Partner.</span>
          </h1>
          <p className="mt-6 text-silver text-lg leading-relaxed max-w-xl">
            Security firms are licensed state-by-state — most can only protect you locally.
            Watchman Protection partners with the top licensed, insured &amp; bonded security
            firms in every state, so you get elite protection anywhere in America with a
            single point of contact.
          </p>
          <ul className="mt-8 flex flex-wrap gap-3">
            {chips.map((chip) => (
              <li
                key={chip}
                className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-silver"
              >
                <Icon name="check" className="w-4 h-4 text-blood" />
                {chip}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          id="quote"
          className="scroll-mt-24"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
        >
          <QuoteForm />
        </motion.div>
      </div>
    </section>
  );
}

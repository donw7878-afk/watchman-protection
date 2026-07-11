import Image from "next/image";
import Reveal from "./Reveal";
import { SITE } from "@/lib/data";

export default function CTA() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/assets/patrol.png"
          alt="Marked security patrol vehicle on duty at night"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
      </div>
      <div className="relative mx-auto max-w-4xl px-4 py-20 text-center">
        <Reveal>
          <h2 className="font-heading text-3xl sm:text-5xl font-semibold uppercase tracking-wide leading-tight">
            Your Security Can&apos;t Wait.
            <br />
            <span className="text-blood">Neither Do We.</span>
          </h2>
          <p className="mt-5 text-silver text-lg max-w-2xl mx-auto">
            Get a free, no-obligation security assessment from a Watchman consultant —
            anywhere in the United States, any hour of the day.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#quote"
              className="bg-blood hover:bg-blood-dark transition-colors text-white font-heading uppercase tracking-wider px-8 py-4 rounded"
            >
              Get My Free Quote
            </a>
            <a
              href={`tel:${SITE.phoneIntl}`}
              className="border border-white/25 hover:border-white transition-colors text-white font-heading uppercase tracking-wider px-8 py-4 rounded"
            >
              Call {SITE.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

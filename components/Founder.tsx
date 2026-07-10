import Image from "next/image";
import Reveal from "./Reveal";

export default function Founder() {
  return (
    <section id="about" className="scroll-mt-20 bg-ink">
      <div className="mx-auto max-w-7xl px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal className="lg:order-2">
          <div className="relative aspect-[4/5] max-w-md mx-auto rounded-lg overflow-hidden border border-white/10">
            <Image
              src="/assets/founder.png"
              alt="Don Williams, founder of Watchman Protection, in professional attire"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5">
              <p className="font-heading text-xl uppercase tracking-wide">Don Williams</p>
              <p className="text-blood text-sm font-medium">Founder</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:order-1">
          <p className="font-heading text-blood uppercase tracking-[0.25em] text-sm">
            Built From the Field
          </p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-semibold uppercase tracking-wide">
            20+ Years Protecting High-Profile Clients
          </h2>
          <p className="mt-5 text-silver leading-relaxed">
            Watchman Protection wasn&apos;t built in a boardroom. Founder Don Williams spent
            more than two decades in the field — as a bodyguard and head of security for
            high-profile clients whose safety could never be left to chance.
          </p>
          <p className="mt-4 text-silver leading-relaxed">
            That experience shaped everything about how we work: the standard we hold our
            partners to, the way we plan before we deploy, and the belief that real security
            is measured by what never happens. When you work with Watchman, your security
            plan is designed by someone who has stood the post — not just sold the contract.
          </p>
          <a
            href="#quote"
            className="mt-8 inline-block bg-blood hover:bg-blood-dark transition-colors text-white font-heading uppercase tracking-wider text-sm px-7 py-3.5 rounded"
          >
            Work With Us
          </a>
        </Reveal>
      </div>
    </section>
  );
}

import Image from "next/image";
import Icon from "./Icon";
import Reveal from "./Reveal";

const clients = [
  "A-list celebrities & professional athletes",
  "Business executives",
  "Foreign diplomats",
  "High-net-worth individuals & families",
];

export default function WhoWeProtect() {
  return (
    <section className="bg-ink-soft border-y border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="relative aspect-[3/2] rounded-lg overflow-hidden border border-white/10">
            <Image
              src="/assets/escort.png"
              alt="Executive protection agent escorting a client to a secure vehicle"
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-heading text-blood uppercase tracking-[0.25em] text-sm">
            Executive Protection
          </p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-semibold uppercase tracking-wide">
            Who We Protect
          </h2>
          <p className="mt-4 text-silver leading-relaxed">
            Our close-protection details safeguard the people the world watches — and the
            families who value their privacy above all.
          </p>
          <ul className="mt-6 space-y-3">
            {clients.map((client) => (
              <li key={client} className="flex items-start gap-3">
                <Icon name="check" className="w-5 h-5 text-blood shrink-0 mt-0.5" />
                <span className="text-silver">{client}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-silver leading-relaxed">
            Live-in estate security or shift coverage — we accommodate any request, and our
            agents can travel with you anywhere in the world.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

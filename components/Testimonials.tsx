import Icon from "./Icon";
import Reveal from "./Reveal";

const testimonials = [
  {
    quote:
      "Watchman has held down our in-store security for years and we call them for all of our one-off security needs. Seamless from day one.",
    name: "Sto",
    title: "Warren Lotas",
  },
  {
    quote:
      "Their executive protection detail is professional, discreet, and always three steps ahead. I wouldn't travel without them. We always use them for our production security and I have trusted them with my own executive protection for years.",
    name: "Jojo Ryder",
    title: "Executive Producer/Director",
  },
  {
    quote:
      "We have used Watchman Protection for our event security for years. From Los Angeles to San Francisco, they've been able to support us with professional and experienced security no matter the lead time, they have come through.",
    name: "Lexi",
    title: "Malbon Golf",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-ink-soft border-y border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-20">
        <Reveal>
          <p className="font-heading text-blood uppercase tracking-[0.25em] text-sm text-center">
            Testimonials
          </p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-semibold uppercase tracking-wide text-center">
            Trusted By Those Who Can&apos;t Afford Mistakes
          </h2>
        </Reveal>

        <div className="mt-12 grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <figure className="h-full rounded-lg border border-white/10 bg-ink p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blood/50">
                <div className="flex gap-1 text-blood" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Icon key={s} name="star" className="w-4 h-4" />
                  ))}
                </div>
                <blockquote className="mt-4 text-silver text-sm leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-5">
                  <p className="font-heading uppercase tracking-wide">{t.name}</p>
                  <p className="text-xs text-silver-dim">{t.title}</p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

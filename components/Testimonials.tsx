import Icon from "./Icon";
import Reveal from "./Reveal";

/*
 * PLACEHOLDER TESTIMONIALS — replace the quotes, names, and titles below
 * with real client testimonials before launch.
 */
const testimonials = [
  {
    quote:
      "[Placeholder] Watchman coordinated coverage for our properties in three different states and it felt like working with one local team. Seamless from day one.",
    name: "Client Name",
    title: "Property Management Executive",
  },
  {
    quote:
      "[Placeholder] Their executive protection detail was professional, discreet, and always three steps ahead. I wouldn't travel without them.",
    name: "Client Name",
    title: "Entertainment Industry Client",
  },
  {
    quote:
      "[Placeholder] From the first consultation to the officers on site, everything was handled at a level we hadn't experienced with any other security company.",
    name: "Client Name",
    title: "Retail Operations Director",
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

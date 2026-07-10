import Icon from "./Icon";
import Reveal from "./Reveal";
import { SERVICES } from "@/lib/data";

export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-ink">
      <div className="mx-auto max-w-7xl px-4 py-20">
        <Reveal>
          <p className="font-heading text-blood uppercase tracking-[0.25em] text-sm text-center">
            What We Do
          </p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-semibold uppercase tracking-wide text-center">
            Security Services Built Around You
          </h2>
          <p className="mt-4 text-silver text-center max-w-2xl mx-auto">
            Armed and unarmed options, marked patrol vehicles, and specialist teams — designed
            by our consultants and executed by vetted, licensed partners nationwide.
          </p>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => (
            <Reveal key={service.slug} delay={(i % 3) * 0.08}>
              <article className="group h-full rounded-lg bg-ink-card border border-white/10 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-blood/50 hover:shadow-[0_12px_40px_-12px_rgba(215,38,56,0.35)]">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded bg-blood/10 text-blood group-hover:bg-blood group-hover:text-white transition-colors">
                  <Icon name={service.icon} className="w-6 h-6" />
                </span>
                <h3 className="mt-4 font-heading text-lg uppercase tracking-wide">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-silver leading-relaxed">{service.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

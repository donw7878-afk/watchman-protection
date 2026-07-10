import Icon from "./Icon";
import Reveal from "./Reveal";
import { INDUSTRIES } from "@/lib/data";

export default function Industries() {
  return (
    <section id="industries" className="scroll-mt-20 bg-ink">
      <div className="mx-auto max-w-7xl px-4 py-20">
        <Reveal>
          <p className="font-heading text-blood uppercase tracking-[0.25em] text-sm text-center">
            Who We Serve
          </p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-semibold uppercase tracking-wide text-center">
            Industries We Protect
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {INDUSTRIES.map((industry, i) => (
            <Reveal key={industry.title} delay={(i % 4) * 0.06}>
              <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-ink-card px-5 py-5 transition-all duration-300 hover:-translate-y-1 hover:border-blood/50">
                <Icon name={industry.icon} className="w-6 h-6 text-blood shrink-0" />
                <span className="font-heading uppercase tracking-wide text-sm sm:text-base">
                  {industry.title}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

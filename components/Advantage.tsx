import Icon from "./Icon";
import Reveal from "./Reveal";
import CountUp from "./CountUp";

const blocks = [
  {
    icon: "network",
    title: "The 50-State Network",
    text: "Security licensing stops at state lines — our coverage doesn't. We partner with top licensed, insured & bonded firms in every state, so one call protects you anywhere in America.",
  },
  {
    icon: "check",
    title: "The Watchman Standard",
    text: "Every partner is vetted against our standard for licensing, insurance, training, and track record. Firms that don't meet it don't make the network. Period.",
  },
  {
    icon: "contact",
    title: "One Point of Contact",
    text: "No juggling vendors across cities and states. You work with one Watchman consultant who coordinates every detail, every location, every time.",
  },
  {
    icon: "compass",
    title: "Consulting-First Approach",
    text: "We start with the plan, not the manpower. Our consultants assess your risk and design the security strategy — then our vetted partners execute it flawlessly.",
  },
];

const stats = [
  { end: 50, suffix: "", label: "States Covered" },
  { end: 20, suffix: "+", label: "Years of Experience" },
  { end: 24, suffix: "/7", label: "Response Availability" },
  { end: 100, suffix: "%", label: "Licensed & Insured Partners" },
];

export default function Advantage() {
  return (
    <section className="bg-ink-soft border-y border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-20">
        <Reveal>
          <p className="font-heading text-blood uppercase tracking-[0.25em] text-sm text-center">
            Why Watchman
          </p>
          <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-semibold uppercase tracking-wide text-center">
            The Watchman Advantage
          </h2>
        </Reveal>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {blocks.map((block, i) => (
            <Reveal key={block.title} delay={i * 0.08}>
              <div className="h-full rounded-lg border border-white/10 bg-ink p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-blood/50">
                <Icon name={block.icon} className="w-8 h-8 text-blood" />
                <h3 className="mt-4 font-heading text-lg uppercase tracking-wide">{block.title}</h3>
                <p className="mt-2 text-sm text-silver leading-relaxed">{block.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14" delay={0.1}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 rounded-lg border border-white/10 bg-ink p-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-heading text-4xl sm:text-5xl font-semibold text-blood">
                  <CountUp end={stat.end} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-xs sm:text-sm uppercase tracking-wider text-silver-dim">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

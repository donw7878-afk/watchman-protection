import Icon from "./Icon";

const items = [
  { icon: "shield", label: "Licensed & Insured Partners" },
  { icon: "check", label: "Vetted to Our Standard" },
  { icon: "siren", label: "24/7 Availability" },
  { icon: "star", label: "Armed & Unarmed" },
  { icon: "globe", label: "Nationwide Coverage" },
];

export default function TrustStrip() {
  return (
    <section className="bg-ink-soft border-y border-white/10" aria-label="Why clients trust us">
      <div className="mx-auto max-w-7xl px-4 py-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-3 justify-center sm:justify-start">
            <Icon name={item.icon} className="w-6 h-6 text-blood shrink-0" />
            <span className="text-sm font-medium text-silver">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

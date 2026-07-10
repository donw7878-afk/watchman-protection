import Image from "next/image";
import Icon from "./Icon";
import { SERVICES, SITE } from "@/lib/data";

export default function Footer() {
  return (
    <footer id="contact" className="scroll-mt-20 bg-ink border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-16 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/assets/logo.png"
              alt={`${SITE.name} crest logo`}
              width={48}
              height={48}
              className="rounded"
            />
            <span className="font-heading text-lg font-semibold uppercase tracking-wider">
              Watchman <span className="text-blood">Protection</span>
            </span>
          </div>
          <p className="mt-4 text-sm text-silver leading-relaxed">
            Nationwide security consulting. We design your security plan and deliver it
            through the top licensed, insured &amp; bonded firms in all 50 states — vetted
            to the Watchman standard.
          </p>
        </div>

        <nav aria-label="Services">
          <h3 className="font-heading uppercase tracking-wider text-sm text-silver-dim">
            Services
          </h3>
          <ul className="mt-4 space-y-2.5">
            {SERVICES.slice(0, 5).map((s) => (
              <li key={s.slug}>
                <a href="#services" className="text-sm text-silver hover:text-white transition-colors">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="More services">
          <h3 className="font-heading uppercase tracking-wider text-sm text-silver-dim">
            More Services
          </h3>
          <ul className="mt-4 space-y-2.5">
            {SERVICES.slice(5).map((s) => (
              <li key={s.slug}>
                <a href="#services" className="text-sm text-silver hover:text-white transition-colors">
                  {s.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#faq" className="text-sm text-silver hover:text-white transition-colors">
                FAQ
              </a>
            </li>
          </ul>
        </nav>

        <address className="not-italic">
          <h3 className="font-heading uppercase tracking-wider text-sm text-silver-dim">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-silver">
            <li className="flex items-start gap-2.5">
              <Icon name="pin" className="w-4.5 h-4.5 text-blood shrink-0 mt-0.5" />
              <span>
                {SITE.address.street}
                <br />
                {SITE.address.city}, {SITE.address.state} {SITE.address.zip}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Icon name="phone" className="w-4.5 h-4.5 text-blood shrink-0" />
              <a href={`tel:${SITE.phoneIntl}`} className="hover:text-white transition-colors">
                {SITE.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Icon name="mail" className="w-4.5 h-4.5 text-blood shrink-0" />
              <a href={`mailto:${SITE.email}`} className="hover:text-white transition-colors">
                {SITE.email}
              </a>
            </li>
          </ul>
        </address>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-silver-dim">
          <p>&copy; 2026 Watchman Protection. All rights reserved.</p>
          <p>Serving all 50 states through our licensed partner network.</p>
        </div>
      </div>
    </footer>
  );
}

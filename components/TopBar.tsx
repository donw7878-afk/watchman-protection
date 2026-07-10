import Icon from "./Icon";
import { SITE } from "@/lib/data";

export default function TopBar() {
  return (
    <div className="bg-blood text-white text-xs sm:text-sm">
      <div className="mx-auto max-w-7xl px-4 py-1.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <p className="font-medium tracking-wide">
          Serving all 50 states through our licensed partner network
        </p>
        <div className="flex items-center gap-5">
          <a
            href={`mailto:${SITE.email}`}
            className="hidden sm:flex items-center gap-1.5 hover:underline"
          >
            <Icon name="mail" className="w-3.5 h-3.5" />
            {SITE.email}
          </a>
          <a href={`tel:${SITE.phoneIntl}`} className="flex items-center gap-1.5 font-semibold hover:underline">
            <Icon name="phone" className="w-3.5 h-3.5" />
            {SITE.phone}
          </a>
        </div>
      </div>
    </div>
  );
}

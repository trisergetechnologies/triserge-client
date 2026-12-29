import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { menuFocusRing, SERVICES_OVERVIEW_HREF } from "./servicesMenuData";

export default function OverviewLink({ onNavigate }: { onNavigate: () => void }) {
  return (
    <Link
      to={SERVICES_OVERVIEW_HREF}
      onClick={onNavigate}
      aria-label="Services overview"
      className={`group inline-flex shrink-0 items-center gap-1 border-b border-[#d4d4d4] pb-0.5 text-sm font-medium text-[#333333] transition-colors duration-200 hover:border-teal-600 hover:text-teal-700 motion-reduce:transition-none ${menuFocusRing}`}
    >
      Overview
      <ArrowUpRight
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
      />
    </Link>
  );
}

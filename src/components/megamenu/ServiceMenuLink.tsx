import { Link } from "react-router-dom";
import { formatIndex, menuFocusRing, type ServiceMenuItem } from "./servicesMenuData";

type Props = {
  item: ServiceMenuItem;
  index: number;
  onNavigate: () => void;
};

export default function ServiceMenuLink({ item, index, onNavigate }: Props) {
  return (
    <Link
      to={item.href}
      onClick={onNavigate}
      className={`group flex h-full items-start gap-3.5 rounded-xl p-3.5 transition-colors duration-200 hover:bg-teal-50/70 focus-visible:bg-teal-50/70 motion-reduce:transition-none ${menuFocusRing}`}
    >
      <span
        aria-hidden="true"
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f1f3f3] text-[11px] font-semibold tabular-nums text-[#666666] transition-colors duration-200 group-hover:bg-teal-600 group-hover:text-white group-focus-visible:bg-teal-600 group-focus-visible:text-white motion-reduce:transition-none"
      >
        {formatIndex(index + 1)}
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold leading-snug tracking-[-0.015em] text-[#111111] transition-colors duration-200 group-hover:text-teal-700 group-focus-visible:text-teal-700 motion-reduce:transition-none">
          {item.title}
        </span>
        <span className="mt-1 block text-[13px] leading-5 text-[#666666]">{item.description}</span>
      </span>
    </Link>
  );
}

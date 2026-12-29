import OverviewLink from "./OverviewLink";
import ServiceMenuLink from "./ServiceMenuLink";
import { categoryCount, type ServiceMenuCategory } from "./servicesMenuData";

type Props = {
  category: ServiceMenuCategory;
  onNavigate: () => void;
};

export default function ServiceGrid({ category, onNavigate }: Props) {
  const count = categoryCount(category);

  return (
    <div className="px-5 py-7 lg:px-8">
      <div className="flex items-start justify-between gap-6 px-3.5">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-teal-700">
            Services{count && ` · ${count}`}
          </p>
          <p className="mt-1.5 text-2xl font-semibold tracking-[-0.04em] text-[#111111]">
            {category.label}
          </p>
        </div>
        <OverviewLink onNavigate={onNavigate} />
      </div>

      <ul className="mt-5 grid grid-cols-1 gap-x-4 gap-y-2 lg:grid-cols-2 xl:grid-cols-3">
        {category.items.map((item, index) => (
          <li key={item.title}>
            <ServiceMenuLink item={item} index={index} onNavigate={onNavigate} />
          </li>
        ))}
      </ul>
    </div>
  );
}

import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { serviceRoutes, type ServiceKey, type ServiceRoute } from "../../pages/services/serviceRoutes";
import { focusRing, h3, small } from "./styles";

export default function RelatedServices({ services }: { services: ServiceKey[] }) {
  return (
    <ul className="border-t border-[#E5E5E5]">
      {services.map((key) => {
        const service: ServiceRoute = serviceRoutes[key];
        return (
          <li
            key={service.path}
            className="group relative grid gap-2 border-b border-[#E5E5E5] py-6 md:grid-cols-12 md:items-baseline md:gap-8"
          >
            <h3 className={`${h3} md:col-span-5`}>
              {service.available ? (
                <Link
                  to={service.path}
                  className={`rounded transition-colors after:absolute after:inset-0 group-hover:text-teal-700 ${focusRing}`}
                >
                  {service.title}
                </Link>
              ) : (
                service.title
              )}
            </h3>
            <p className={`${small} md:col-span-6`}>{service.description}</p>
            {service.available && (
              <ArrowUpRight
                aria-hidden="true"
                className="hidden h-5 w-5 justify-self-end text-[#888888] transition-colors group-hover:text-teal-700 md:col-span-1 md:block"
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}

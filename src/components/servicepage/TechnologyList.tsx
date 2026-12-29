import { ArrowLeftRight, BookOpen, Braces, CreditCard, GitBranch, MapPin, Plug, Sparkles, Video } from "lucide-react";
import type { IconType } from "react-icons";
import { FaAws, FaCss3Alt } from "react-icons/fa";
import {
  SiClaude,
  SiDocker,
  SiGooglegemini,
  SiOpenai,
  SiGooglecloud,
  SiKubernetes,
  SiLinux,
  SiNginx,
  SiAgora,
  SiDart,
  SiExpo,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiSupabase,
  SiFlask,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMui,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiShopify,
  SiTailwindcss,
  SiTypescript,
  SiWoocommerce,
  SiWordpress,
} from "react-icons/si";
import { h3 } from "./styles";

const logos: Record<string, { icon: IconType; color: string }> = {
  "React.js": { icon: SiReact, color: "#0aa5c9" },
  "Next.js": { icon: SiNextdotjs, color: "#111111" },
  JavaScript: { icon: SiJavascript, color: "#c9a800" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  HTML5: { icon: SiHtml5, color: "#E34F26" },
  CSS3: { icon: FaCss3Alt, color: "#2D8CE0" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "Material UI": { icon: SiMui, color: "#007FFF" },
  "Node.js": { icon: SiNodedotjs, color: "#5FA04E" },
  "Express.js": { icon: SiExpress, color: "#111111" },
  Python: { icon: SiPython, color: "#3776AB" },
  Flask: { icon: SiFlask, color: "#111111" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  Redis: { icon: SiRedis, color: "#DC382D" },
  GraphQL: { icon: SiGraphql, color: "#E10098" },
  "React Native": { icon: SiReact, color: "#0aa5c9" },
  Expo: { icon: SiExpo, color: "#111111" },
  Flutter: { icon: SiFlutter, color: "#02569B" },
  Dart: { icon: SiDart, color: "#0175C2" },
  Firebase: { icon: SiFirebase, color: "#E8A400" },
  Supabase: { icon: SiSupabase, color: "#1f9d6b" },
  "Firebase Cloud Messaging": { icon: SiFirebase, color: "#E8A400" },
  "Agora SDK": { icon: SiAgora, color: "#099DFD" },
  AWS: { icon: FaAws, color: "#232F3E" },
  "Google Cloud Platform": { icon: SiGooglecloud, color: "#4285F4" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  Kubernetes: { icon: SiKubernetes, color: "#326CE5" },
  Linux: { icon: SiLinux, color: "#111111" },
  Nginx: { icon: SiNginx, color: "#009639" },
  Shopify: { icon: SiShopify, color: "#7AB55C" },
  WooCommerce: { icon: SiWoocommerce, color: "#96588A" },
  WordPress: { icon: SiWordpress, color: "#21759B" },
  "OpenAI API": { icon: SiOpenai, color: "#111111" },
  "Claude API": { icon: SiClaude, color: "#D97757" },
  "Gemini API": { icon: SiGooglegemini, color: "#8E75B2" },
};

const fallbackIcons: Record<string, typeof Braces> = {
  "REST APIs": Braces,
  WebSockets: ArrowLeftRight,
  "Third-party API integrations": Plug,
  "Payment gateway integrations": CreditCard,
  "Device and location integrations": MapPin,
  "CI/CD": GitBranch,
  "AI API integrations": Sparkles,
  "Video and live communication": Video,
  "Content and learning integrations": BookOpen,
};

export default function TechnologyList({ categories }: { categories: { title: string; items: string[] }[] }) {
  return (
    <div className="border-t border-[#d9dede]">
      {categories.map((category) => (
        <div key={category.title} className="grid gap-4 border-b border-[#d9dede] py-7 md:grid-cols-12 md:gap-8">
          <h3 className={`${h3} md:col-span-4`}>{category.title}</h3>
          <ul className="flex flex-wrap gap-2.5 md:col-span-8">
            {category.items.map((name) => {
              const logo = logos[name];
              const Fallback = fallbackIcons[name];
              return (
                <li
                  key={name}
                  className="inline-flex items-center gap-2 rounded-full border border-[#dfe5e5] bg-white px-3.5 py-2 text-sm font-medium text-[#222222]"
                >
                  {logo ? (
                    <logo.icon aria-hidden="true" className="h-4 w-4 shrink-0" style={{ color: logo.color }} />
                  ) : (
                    Fallback && <Fallback aria-hidden="true" className="h-4 w-4 shrink-0 text-teal-700" />
                  )}
                  {name}
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

import { Check } from "lucide-react";

export function RetailHeroVisual() {
  const channels = ["Online store", "Retail stores", "B2B portal"];
  const stock = [
    { name: "Linen shirt", sku: "SKU-104", level: 0.8 },
    { name: "Canvas tote", sku: "SKU-218", level: 0.55 },
    { name: "Ceramic mug", sku: "SKU-342", level: 0.3 },
  ];
  const flow = ["Placed", "Packed", "Shipped", "Delivered"];

  return (
    <svg
      viewBox="0 0 600 500"
      role="img"
      aria-label="Illustrative retail operations dashboard connecting online store, retail store and B2B portal channels with product stock levels and an order fulfilment flow"
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <rect width="600" height="500" rx="24" fill="#f4f7f7" />

      {channels.map((channel, i) => {
        const x = 30 + i * 185;
        return (
          <g key={channel}>
            <rect x={x} y="28" width="170" height="48" rx="12" fill="#ffffff" stroke="#d9e0e0" />
            <rect x={x + 14} y="43" width="18" height="18" rx="5" fill={i === 0 ? "#0f766e" : "#e6f6f4"} />
            <text x={x + 42} y="56" fontSize="11.5" fontWeight="600" fill="#222222">{channel}</text>
            <path d={`M${x + 85} 76v18`} stroke="#14b8a6" strokeWidth="1.5" />
          </g>
        );
      })}
      <path d="M115 94h370M300 94v18" stroke="#14b8a6" strokeWidth="1.5" fill="none" />

      <rect x="30" y="112" width="540" height="360" rx="14" fill="#ffffff" stroke="#d9e0e0" />
      <path d="M30 126a14 14 0 0 1 14-14h512a14 14 0 0 1 14 14v30H30z" fill="#111111" />
      <text x="50" y="139" fontSize="12" fontWeight="600" fill="#ffffff">Commerce operations</text>
      <rect x="470" y="124" width="82" height="20" rx="10" fill="#ffffff" fillOpacity="0.12" />
      <text x="511" y="137.5" fontSize="9" textAnchor="middle" fill="#99f6e4">All channels</text>

      {/* Catalogue and stock */}
      <text x="50" y="184" fontSize="11" fontWeight="600" fill="#222222">Products and stock</text>
      {stock.map((item, i) => {
        const y = 198 + i * 50;
        return (
          <g key={item.sku}>
            <rect x="50" y={y} width="300" height="42" rx="8" fill="#f7f8f8" />
            <rect x="60" y={y + 8} width="26" height="26" rx="6" fill={i === 1 ? "#d5eef2" : "#d9f1ee"} />
            <text x="96" y={y + 18} fontSize="10.5" fontWeight="600" fill="#222222">{item.name}</text>
            <text x="96" y={y + 32} fontSize="9" fill="#777777">{item.sku}</text>
            <rect x="230" y={y + 18} width="104" height="6" rx="3" fill="#e3e8e8" />
            <rect x="230" y={y + 18} width={104 * item.level} height="6" rx="3" fill={i === 2 ? "#0891b2" : "#14b8a6"} />
          </g>
        );
      })}

      {/* Customer */}
      <rect x="366" y="198" width="184" height="142" rx="10" fill="#f0fdfa" stroke="#c9ece8" />
      <text x="382" y="220" fontSize="10" fill="#0f766e">Customer account</text>
      <circle cx="398" cy="248" r="14" fill="#0f766e" />
      <circle cx="398" cy="244" r="4.5" fill="#ffffff" />
      <path d="M390 256a8 7 0 0 1 16 0z" fill="#ffffff" />
      <rect x="422" y="240" width="90" height="6" rx="3" fill="#9fcfc9" />
      <rect x="422" y="253" width="64" height="5" rx="2.5" fill="#c4e3df" />
      <rect x="382" y="278" width="152" height="5" rx="2.5" fill="#c4e3df" />
      <rect x="382" y="291" width="120" height="5" rx="2.5" fill="#c4e3df" />
      <rect x="382" y="308" width="96" height="18" rx="9" fill="#ffffff" />
      <text x="430" y="320.5" fontSize="9" textAnchor="middle" fill="#0f766e">Order history</text>

      {/* Order flow */}
      <path d="M50 362h500" stroke="#eef1f1" />
      <text x="50" y="388" fontSize="11" fontWeight="600" fill="#222222">Order fulfilment</text>
      <path d="M90 420h420" stroke="#e3e8e8" strokeWidth="3" />
      <path d="M90 420h280" stroke="#14b8a6" strokeWidth="3" />
      {flow.map((step, i) => {
        const x = 90 + i * 140;
        const done = i < 3;
        return (
          <g key={step}>
            <circle cx={x} cy="420" r="10" fill={done ? "#0f766e" : "#ffffff"} stroke={done ? "#0f766e" : "#c7cfcf"} strokeWidth="2" />
            {done && <path d={`M${x - 4} 420l3 3 5-6`} fill="none" stroke="#ffffff" strokeWidth="1.8" />}
            <text x={x} y="450" fontSize="10" textAnchor="middle" fill={done ? "#222222" : "#777777"}>{step}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function B2BOrderPreview() {
  const lines = [
    { item: "Packaging boxes", qty: "200 units" },
    { item: "Shipping labels", qty: "50 rolls" },
    { item: "Packing tape", qty: "120 rolls" },
  ];
  return (
    <figure className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
      <div
        role="img"
        aria-label="Illustrative B2B ordering screen showing a business account with bulk quantities and account pricing"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-semibold text-[#111111]">Business order</span>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">Account pricing</span>
        </div>
        <div className="mt-4 divide-y divide-[#eef1f1] rounded-xl bg-[#f7f8f8] px-4">
          {lines.map((line) => (
            <div key={line.item} className="flex items-center justify-between gap-3 py-3 text-sm">
              <span className="text-[#333333]">{line.item}</span>
              <span className="shrink-0 text-xs font-medium text-[#555555]">{line.qty}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs text-[#555555]">
          <Check className="h-4 w-4 text-teal-700" />
          Approved business account
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-[#666666]">
        An illustrative B2B order with bulk quantities for an approved account.
      </figcaption>
    </figure>
  );
}

export function CataloguePreview() {
  return (
    <figure className="rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6">
      <div
        role="img"
        aria-label="Illustrative product catalogue editor showing a product with category, size and colour variations and stock status"
      >
        <div className="flex items-center gap-4">
          <span className="h-14 w-14 shrink-0 rounded-xl bg-[#d9f1ee]" />
          <div>
            <p className="text-sm font-semibold text-[#111111]">Linen shirt</p>
            <p className="text-xs text-[#666666]">Apparel · Shirts</p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
          <div>
            <p className="text-xs font-semibold text-[#333333]">Size</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {["S", "M", "L", "XL"].map((size) => (
                <span
                  key={size}
                  className={`flex h-8 min-w-8 items-center justify-center rounded-lg border px-2 text-xs ${
                    size === "M" ? "border-[#111111] bg-[#111111] text-white" : "border-[#d9e0e0] text-[#444444]"
                  }`}
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#333333]">Colour</p>
            <div className="mt-3 flex gap-2">
              {["bg-[#111111]", "bg-teal-600", "bg-cyan-200", "bg-[#d4d4d4]"].map((tone) => (
                <span key={tone} className={`h-6 w-6 rounded-full ${tone}`} />
              ))}
            </div>
          </div>
        </div>
        <div className="mt-5 flex items-center justify-between border-t border-[#eef1f1] pt-4 text-xs">
          <span className="text-[#666666]">Stock status</span>
          <span className="rounded-full bg-teal-50 px-2.5 py-1 font-medium text-teal-800">In stock</span>
        </div>
      </div>
      <figcaption className="mt-4 text-sm leading-6 text-[#666666]">
        An illustrative catalogue entry with product variations and stock status.
      </figcaption>
    </figure>
  );
}

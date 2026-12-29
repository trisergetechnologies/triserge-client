import { Check, CreditCard, ShoppingBag, Truck } from "lucide-react";

type ProductKind = "vase" | "lamp" | "bag" | "mug" | "headphones" | "box";

function ProductShape({ kind, x, y, scale = 1 }: { kind: ProductKind; x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {kind === "vase" && (
        <>
          <path d="M22 8h16v8c8 6 12 14 12 22 0 9-6 14-12 14H22c-6 0-12-5-12-14 0-8 4-16 12-22z" fill="#14b8a6" />
          <rect x="21" y="6" width="18" height="4" rx="2" fill="#0f766e" />
        </>
      )}
      {kind === "lamp" && (
        <>
          <path d="M18 8h24l10 20H8z" fill="#222222" />
          <rect x="28.5" y="28" width="3" height="22" fill="#555555" />
          <rect x="18" y="50" width="24" height="4" rx="2" fill="#222222" />
        </>
      )}
      {kind === "bag" && (
        <>
          <path d="M21 22v-6a9 9 0 0 1 18 0v6" fill="none" stroke="#222222" strokeWidth="3" />
          <path d="M12 20h36l3 34H9z" fill="#333333" />
          <rect x="24" y="32" width="12" height="4" rx="2" fill="#2dd4bf" />
        </>
      )}
      {kind === "mug" && (
        <>
          <path d="M42 22h4a8 8 0 0 1 0 16h-4" fill="none" stroke="#0e7490" strokeWidth="4" />
          <path d="M12 16h32v28a8 8 0 0 1-8 8H20a8 8 0 0 1-8-8z" fill="#06b6d4" />
        </>
      )}
      {kind === "headphones" && (
        <>
          <path d="M12 38V30a18 18 0 0 1 36 0v8" fill="none" stroke="#222222" strokeWidth="4" />
          <rect x="8" y="32" width="12" height="20" rx="5" fill="#222222" />
          <rect x="40" y="32" width="12" height="20" rx="5" fill="#222222" />
          <rect x="17" y="35" width="4" height="14" rx="2" fill="#14b8a6" />
          <rect x="39" y="35" width="4" height="14" rx="2" fill="#14b8a6" />
        </>
      )}
      {kind === "box" && (
        <>
          <path d="M30 8l20 10v24L30 52 10 42V18z" fill="#99e2d8" />
          <path d="M30 28l20-10v24L30 52z" fill="#14b8a6" />
          <path d="M10 18l20 10 20-10" fill="none" stroke="#ffffff" strokeWidth="1.5" />
        </>
      )}
    </g>
  );
}

const products: { kind: ProductKind; name: string; bg: string }[] = [
  { kind: "vase", name: "Ceramic vase", bg: "#eef7f6" },
  { kind: "lamp", name: "Table lamp", bg: "#f1f3f3" },
  { kind: "bag", name: "Tote bag", bg: "#eef4f5" },
  { kind: "mug", name: "Stoneware mug", bg: "#f1f3f3" },
  { kind: "headphones", name: "Headphones", bg: "#eef7f6" },
  { kind: "box", name: "Gift set", bg: "#f1f3f3" },
];

export function EcommerceHeroVisual() {
  return (
    <svg
      viewBox="0 0 600 480"
      role="img"
      aria-label="Illustrative online storefront in a browser window, with category filters, a product grid and a shopping cart panel leading to checkout"
      className="h-auto w-full"
      fontFamily="inherit"
    >
      <rect width="600" height="480" rx="24" fill="#f4f7f7" />
      <rect x="22" y="26" width="556" height="428" rx="14" fill="#ffffff" stroke="#d9e0e0" />
      <path d="M22 40a14 14 0 0 1 14-14h528a14 14 0 0 1 14 14v20H22z" fill="#eef2f2" />
      {[42, 56, 70].map((x) => (
        <circle key={x} cx={x} cy="43" r="4" fill="#c7cfcf" />
      ))}
      <rect x="150" y="35" width="300" height="16" rx="8" fill="#ffffff" />
      <rect x="162" y="40" width="6" height="6" rx="1.5" fill="#14b8a6" />
      <rect x="176" y="41" width="110" height="4" rx="2" fill="#d4dada" />

      {/* Store navigation */}
      <rect x="40" y="74" width="16" height="16" rx="4" fill="#111111" />
      <text x="63" y="86" fontSize="11" fontWeight="600" fill="#111111">Storefront</text>
      {["New in", "Home", "Accessories"].map((item, i) => (
        <text key={item} x={160 + i * 62} y="86" fontSize="9.5" fill="#555555">{item}</text>
      ))}
      <rect x="400" y="72" width="118" height="20" rx="10" fill="#f4f6f6" />
      <circle cx="412" cy="81.5" r="3.5" fill="none" stroke="#888888" strokeWidth="1.3" />
      <text x="422" y="85" fontSize="8.5" fill="#888888">Search products</text>
      <rect x="530" y="72" width="30" height="20" rx="10" fill="#111111" />
      <text x="545" y="85.5" fontSize="9" fontWeight="600" textAnchor="middle" fill="#ffffff">2</text>
      <path d="M22 104h556" stroke="#eef1f1" />

      {/* Catalogue */}
      <text x="40" y="130" fontSize="13" fontWeight="600" fill="#111111">All products</text>
      {[
        { label: "All", w: 30 },
        { label: "Home", w: 42 },
        { label: "Lifestyle", w: 56 },
        { label: "Gifts", w: 40 },
      ].map((chip, i, all) => {
        const x = 40 + all.slice(0, i).reduce((sum, c) => sum + c.w + 6, 0);
        return (
          <g key={chip.label}>
            <rect x={x} y="142" width={chip.w} height="18" rx="9" fill={i === 0 ? "#0f766e" : "#f1f3f3"} />
            <text x={x + chip.w / 2} y="154" fontSize="8.5" textAnchor="middle" fill={i === 0 ? "#ffffff" : "#444444"}>
              {chip.label}
            </text>
          </g>
        );
      })}

      {products.map((p, i) => {
        const x = 40 + (i % 3) * 116;
        const y = 174 + Math.floor(i / 3) * 136;
        return (
          <g key={p.name}>
            <rect x={x} y={y} width="106" height="88" rx="8" fill={p.bg} />
            <ProductShape kind={p.kind} x={x + 23} y={y + 14} />
            <text x={x} y={y + 104} fontSize="9.5" fontWeight="600" fill="#222222">{p.name}</text>
            <rect x={x} y={y + 112} width="34" height="5" rx="2.5" fill="#cfd6d6" />
            <circle cx={x + 98} cy={y + 108} r="8" fill={i === 0 || i === 2 ? "#14b8a6" : "#ffffff"} stroke={i === 0 || i === 2 ? "#14b8a6" : "#cfd6d6"} />
            <path d={`M${x + 94.5} ${y + 108}h7M${x + 98} ${y + 104.5}v7`} stroke={i === 0 || i === 2 ? "#ffffff" : "#333333"} strokeWidth="1.4" />
          </g>
        );
      })}

      {/* Cart */}
      <rect x="396" y="118" width="166" height="320" rx="10" fill="#f7f9f9" stroke="#e3e8e8" />
      <text x="410" y="142" fontSize="12" fontWeight="600" fill="#111111">Your cart</text>
      {[products[0], products[2]].map((p, i) => {
        const y = 158 + i * 56;
        return (
          <g key={p.name}>
            <rect x="410" y={y} width="42" height="42" rx="6" fill="#ffffff" stroke="#e3e8e8" />
            <ProductShape kind={p.kind} x={416} y={y + 6} scale={0.5} />
            <text x="462" y={y + 13} fontSize="9.5" fontWeight="600" fill="#222222">{p.name}</text>
            <rect x="462" y={y + 22} width="50" height="16" rx="8" fill="#ffffff" stroke="#d9e0e0" />
            <text x="470" y={y + 33} fontSize="9" fill="#666666">−</text>
            <text x="487" y={y + 33} fontSize="8.5" textAnchor="middle" fill="#222222">1</text>
            <text x="500" y={y + 33} fontSize="9" fill="#666666">+</text>
          </g>
        );
      })}
      <path d="M410 272h138" stroke="#e3e8e8" />
      {["Subtotal", "Delivery", "Discount"].map((row, i) => (
        <g key={row}>
          <text x="410" y={294 + i * 22} fontSize="9" fill="#666666">{row}</text>
          <rect x="514" y={287 + i * 22} width="34" height="5" rx="2.5" fill={i === 2 ? "#99e2d8" : "#d4dada"} />
        </g>
      ))}
      <path d="M410 352h138" stroke="#e3e8e8" />
      <text x="410" y="372" fontSize="10" fontWeight="600" fill="#111111">Total</text>
      <rect x="504" y="365" width="44" height="6" rx="3" fill="#333333" />
      <rect x="410" y="392" width="138" height="30" rx="15" fill="#111111" />
      <text x="479" y="411" fontSize="10" fontWeight="600" textAnchor="middle" fill="#ffffff">Checkout</text>
    </svg>
  );
}

export function CheckoutPreview() {
  const steps = [
    { label: "Cart", Icon: ShoppingBag },
    { label: "Delivery", Icon: Truck },
    { label: "Payment", Icon: CreditCard },
  ];
  return (
    <div
      role="img"
      aria-label="Illustrative checkout preview showing cart, delivery and payment steps with an order summary"
      className="flex flex-col rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6"
    >
      <div className="relative grid grid-cols-3">
        <span className="absolute left-[16.6%] right-[16.6%] top-4 h-px bg-teal-500/50" />
        {steps.map(({ label, Icon }, i) => (
          <div key={label} className="relative flex flex-col items-center gap-1.5">
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-4 ring-white ${
                i === 2 ? "bg-[#111111] text-white" : "bg-teal-50 text-teal-700"
              }`}
            >
              {i < 2 ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
            </span>
            <span className="text-xs font-medium text-[#333333]">{label}</span>
          </div>
        ))}
      </div>
      <div className="mt-5 grid flex-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col justify-between gap-2 rounded-xl bg-[#f7f8f8] p-4">
          <p className="text-xs font-semibold text-[#333333]">Payment method</p>
          {["Card", "Digital wallet"].map((method, i) => (
            <div key={method} className="flex items-center gap-2 rounded-lg border border-[#e3e8e8] bg-white px-3 py-2 text-xs text-[#444444]">
              <span className={`h-3 w-3 rounded-full border ${i === 0 ? "border-[4px] border-teal-600" : "border-[#bbbbbb]"}`} />
              {method}
            </div>
          ))}
        </div>
        <div className="flex flex-col justify-between gap-3 rounded-xl bg-[#f7f8f8] p-4">
          <p className="text-xs font-semibold text-[#333333]">Order summary</p>
          <div className="space-y-2">
            <div className="h-1.5 w-full rounded-full bg-[#e0e5e5]" />
            <div className="h-1.5 w-2/3 rounded-full bg-[#e0e5e5]" />
          </div>
          <span className="rounded-full bg-teal-700 py-2 text-center text-xs font-semibold text-white">Place order</span>
        </div>
      </div>
    </div>
  );
}

export function OrdersPreview() {
  const orders = [
    { id: "Order 1042", status: "Processing", tone: "bg-cyan-50 text-cyan-800" },
    { id: "Order 1041", status: "Shipped", tone: "bg-teal-50 text-teal-800" },
    { id: "Order 1040", status: "Delivered", tone: "bg-[#f1f3f3] text-[#444444]" },
  ];
  return (
    <div
      role="img"
      aria-label="Illustrative order management dashboard listing orders with processing, shipped and delivered statuses"
      className="flex flex-col rounded-2xl border border-[#E5E5E5] bg-white p-5 sm:p-6"
    >
      <div className="flex h-8 items-center justify-between">
        <span className="text-sm font-semibold text-[#111111]">Orders</span>
        <span className="rounded-full bg-[#f1f3f3] px-3 py-1 text-xs text-[#555555]">All statuses</span>
      </div>
      <div className="mt-5 flex flex-1 flex-col justify-between divide-y divide-[#eef1f1] rounded-xl bg-[#f7f8f8] px-4">
        {orders.map((order) => (
          <div key={order.id} className="flex flex-1 items-center justify-between gap-3 py-3">
            <span className="text-xs font-medium text-[#333333]">{order.id}</span>
            <span className="hidden h-1.5 w-20 rounded-full bg-[#e0e5e5] sm:block" />
            <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${order.tone}`}>{order.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ApproachDiagram({ index }: { index: number }) {
  const block = "flex items-center justify-center rounded-md px-1.5 py-2 text-center text-[11px] font-medium leading-tight";
  return (
    <div aria-hidden="true" className="flex h-28 flex-col justify-center gap-1.5 rounded-xl bg-[#f4f7f7] p-3">
      {index === 0 && (
        <>
          <div className={`${block} bg-[#111111] text-white`}>Custom storefront</div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className={`${block} bg-white text-[#333333]`}>Catalogue</div>
            <div className={`${block} bg-teal-700 text-white`}>Workflow</div>
            <div className={`${block} bg-white text-[#333333]`}>Orders</div>
          </div>
        </>
      )}
      {index === 1 && (
        <div className="rounded-lg border border-dashed border-teal-600/50 p-1.5">
          <div className={`${block} mb-1.5 bg-[#111111] text-white`}>Commerce platform</div>
          <div className="grid grid-cols-3 gap-1.5">
            {["Theme", "Apps", "Settings"].map((label) => (
              <div key={label} className={`${block} bg-white text-[#333333]`}>{label}</div>
            ))}
          </div>
        </div>
      )}
      {index === 2 && (
        <div className="flex items-center gap-1.5">
          <div className="flex flex-1 flex-col gap-1.5">
            <div className={`${block} bg-[#111111] text-white`}>Web</div>
            <div className={`${block} bg-[#111111] text-white`}>App</div>
          </div>
          <div className={`${block} rounded-full bg-teal-700 text-white`}>API</div>
          <div className={`${block} flex-1 self-stretch bg-white text-[#333333]`}>Commerce backend</div>
        </div>
      )}
    </div>
  );
}

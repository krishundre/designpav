import Link from "next/link";
import ServicePage from "@/components/ServicePage";
import { serviceMetadata, servicePages } from "@/lib/service-pages";

export const metadata = serviceMetadata(servicePages.webDevelopment);

const platforms = [
  {
    name: "Next.js",
    fit: "Custom designs, web apps and sites where speed matters most",
    work: [
      { name: "The Kind Crew", href: "/work/the-kind-crew" },
      { name: "The1Collective", href: "/work/the1collective" },
      { name: "Movynn", href: "/work/movynn" },
    ],
  },
  {
    name: "WordPress",
    fit: "Service businesses whose team wants to edit pages themselves",
    work: [
      { name: "Laundroville", href: "/work/laundroville" },
      { name: "DPM Flowchain", href: "/work/dpm-flowchain" },
    ],
  },
  {
    name: "Shopify",
    fit: "Shops that need stock, orders and payments in one place",
    work: [{ name: "Exstra", href: "/work/exstra" }],
  },
];

export default function WebDevelopmentPage() {
  return (
    <ServicePage service={servicePages.webDevelopment}>
      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">Platforms we use, and who runs on them</h2>
          <p className="text-zinc-400 leading-relaxed max-w-2xl">
            We pick the platform around how you&apos;ll run the site. Each client below is live today.
          </p>
        </div>
        <ul className="flex flex-col">
          {platforms.map((p) => (
            <li
              key={p.name}
              className="grid grid-cols-1 sm:grid-cols-[8rem_1fr_1fr] gap-2 sm:gap-8 py-5 border-t border-white/10"
            >
              <h3 className="text-lg font-semibold text-[#c1ef18]">{p.name}</h3>
              <p className="text-zinc-400 leading-relaxed">{p.fit}</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {p.work.map((w) => (
                  <li key={w.name}>
                    <Link href={w.href} className="text-white underline decoration-[#8A7CFF] underline-offset-4 hover:text-[#A89FFF] transition-colors">{w.name}</Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>
    </ServicePage>
  );
}

import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { projects } from "@/lib/projects";
import { allServicePages, type ServicePageContent } from "@/lib/service-pages";

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight text-white";
const link = "text-white underline decoration-[#8A7CFF] underline-offset-4 hover:text-[#A89FFF] transition-colors";

/** Layout shared by every service page. `children` sits between the offers and the featured project. */
export default function ServicePage({
  service,
  children,
}: {
  service: ServicePageContent;
  children?: React.ReactNode;
}) {
  const { detail, featured } = service;
  const project = projects.find((p) => p.slug === featured.slug);
  if (!project) throw new Error(`Unknown featured project: ${featured.slug}`);
  const projectHref = `/work/${project.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    url: `https://www.designpav.in/${service.slug}`,
    description: service.description,
    areaServed: ["India", "United Arab Emirates"],
    provider: { "@type": "ProfessionalService", name: "DesignPav", url: "https://www.designpav.in" },
  };

  return (
    <PageShell
      crumb={service.name}
      ctaTitle={service.ctaTitle}
      ctaHref={`/?services=${encodeURIComponent(service.contactService)}#contact`}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="flex flex-col gap-6">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
          {service.heading}
        </h1>
        <p className="text-lg leading-relaxed text-zinc-300 max-w-2xl">{service.intro}</p>
      </header>

      <section className="flex flex-col gap-8">
        <h2 className={h2}>{service.offersHeading}</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
          {service.offers.map((o) => (
            <div key={o.title} className="border-t border-white/10 pt-5 flex flex-col gap-2">
              <dt className="text-lg font-semibold text-white">{o.title}</dt>
              <dd className="text-zinc-400 leading-relaxed">{o.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {detail && (
        <section className="flex flex-col gap-4 max-w-2xl">
          <h2 className={h2}>{detail.heading}</h2>
          {detail.paragraphs.map((p) => (
            <p key={p} className="text-zinc-300 leading-relaxed">{p}</p>
          ))}
        </section>
      )}

      {children}

      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        <Link href={projectHref} className="block overflow-hidden rounded-2xl border border-white/10">
          <Image
            src={project.image}
            alt={`${project.name} homepage`}
            width={800}
            height={500}
            sizes="(max-width: 768px) 100vw, 430px"
            className="w-full h-auto"
          />
        </Link>
        <div className="flex flex-col gap-4">
          <h2 className={h2}>{featured.heading}</h2>
          <p className="text-zinc-400 leading-relaxed">{featured.text}</p>
          <p>
            <Link href={projectHref} className={link}>See the case study for {project.name}</Link>
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <h2 className={h2}>How a project runs</h2>
        <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
          {service.steps.map((s, i) => (
            <li key={s.title} className="border-t border-white/10 pt-5 flex flex-col gap-2">
              <h3 className="text-lg font-semibold text-white">{i + 1}. {s.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="flex flex-col gap-8">
        <h2 className={h2}>Common questions</h2>
        <div className="flex flex-col gap-8">
          {service.faqs.map((f) => (
            <div key={f.q} className="flex flex-col gap-2 max-w-2xl">
              <h3 className="text-lg font-semibold text-white">{f.q}</h3>
              <p className="text-zinc-400 leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={h2}>Other services</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {allServicePages
            .filter((s) => s.slug !== service.slug)
            .map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className={link}>{s.name}</Link>
              </li>
            ))}
        </ul>
      </section>
    </PageShell>
  );
}

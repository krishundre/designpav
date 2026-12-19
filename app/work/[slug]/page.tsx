import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import { projects, STATUS_LABEL, STATUS_NOTE } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

/* Only the projects in lib/projects.ts exist; anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const { title, description, image, name } = project;
  const url = `/work/${slug}`;
  const shareTitle = `${title} | DesignPav`;
  return {
    title,
    description,
    alternates: { canonical: url },
    /* Nested openGraph and twitter replace the root ones wholesale, so restate the shared fields. */
    openGraph: {
      type: "article",
      locale: "en_US",
      siteName: "DesignPav",
      images: [{ url: image, width: 800, height: 500, alt: `${name} homepage` }],
      title: shareTitle,
      description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: [image],
      creator: "@designpav",
    },
  };
}

const link = "text-white underline decoration-[#8A7CFF] underline-offset-4 hover:text-[#A89FFF] transition-colors";

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const note = STATUS_NOTE[project.status];
  const facts = [
    { label: "Location", value: project.location },
    { label: "Industry", value: project.industry },
    { label: "Platform", value: project.platform },
    { label: "Status", value: STATUS_LABEL[project.status] },
  ];

  return (
    <PageShell crumb={project.name} ctaTitle="Want a website like this?" ctaHref="/#contact">
      <header className="flex flex-col gap-6">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
          {project.heading}
        </h1>
        <p className="text-lg leading-relaxed text-zinc-300 max-w-2xl">{project.intro}</p>
        {note && <p className="text-zinc-400 leading-relaxed max-w-2xl">{note}</p>}
        <p>
          <a href={project.url} target="_blank" rel="noopener" className={link}>
            Visit {new URL(project.url).hostname.replace(/^www\./, "")}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </p>
      </header>

      <Image
        src={project.image}
        alt={`${project.name} homepage`}
        width={800}
        height={500}
        sizes="(max-width: 896px) 100vw, 848px"
        preload
        className="w-full h-auto rounded-2xl border border-white/10"
      />

      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6">
        {facts.map((f) => (
          <div key={f.label} className="flex flex-col gap-1">
            <dt className="text-sm text-zinc-400">{f.label}</dt>
            <dd className="font-semibold text-white">{f.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-col gap-14 max-w-2xl">
        {project.sections.map((s) => (
          <section key={s.heading} className="flex flex-col gap-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{s.heading}</h2>
            <p className="text-zinc-300 leading-relaxed">{s.body}</p>
          </section>
        ))}

        <p className="text-zinc-300 leading-relaxed">
          See how we approach <Link href="/web-design" className={link}>web design</Link> and{" "}
          <Link href="/web-development" className={link}>web development</Link>, or read the next
          project: <Link href={`/work/${next.slug}`} className={link}>{next.name}</Link>.
        </p>
      </div>
    </PageShell>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { allServicePages } from "@/lib/service-pages";

const TITLE = "About Us: Web Studio in Pune, India";
const DESCRIPTION =
  "DesignPav is a small web design and development studio in Pune, founded by Krish Undre in 2026. Meet the studio and see how we work with clients.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
  /* Nested openGraph and twitter replace the root ones wholesale, so restate the shared fields. */
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DesignPav",
    images: ["/opengraph-image"],
    title: `${TITLE} | DesignPav`,
    description: DESCRIPTION,
    url: "/about",
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | DesignPav`,
    description: DESCRIPTION,
    creator: "@designpav",
  },
};

const facts = [
  { label: "Founded", value: "2026" },
  { label: "Based in", value: "Pune, India" },
  { label: "Team", value: "2 to 9 people" },
  { label: "Clients in", value: "India and the UAE" },
];

const promises = [
  {
    title: "One team, start to finish",
    text: "The people who design your site also build it, so nothing gets lost in a handover.",
  },
  {
    title: "You see it before we build it",
    text: "You review a clickable prototype while changes are still quick to make.",
  },
  {
    title: "Small projects are welcome",
    text: "A single landing page gets the same care as a full website.",
  },
  {
    title: "A reply within 24 hours",
    text: "Send us a question or a brief and you'll hear back within a day.",
  },
];

const h2 = "text-2xl sm:text-3xl font-bold tracking-tight text-white";
const body = "text-zinc-300 leading-relaxed";
const link = "text-white underline decoration-[#8A7CFF] underline-offset-4 hover:text-[#A89FFF] transition-colors";

export default function AboutPage() {
  return (
    <PageShell crumb="About" ctaTitle="Want to work with us?" ctaHref="/#contact">
      <header className="flex flex-col gap-6">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
          A small web studio from Pune
        </h1>
        <p className="text-lg leading-relaxed text-zinc-300 max-w-2xl">
          DesignPav designs and builds websites, web apps and online stores. Our clients include
          a laundry in Dubai, a customs broker in Mumbai and a streetwear label that ships across India.
        </p>
      </header>

      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-6">
        {facts.map((f) => (
          <div key={f.label} className="flex flex-col gap-1">
            <dt className="text-sm text-zinc-400">{f.label}</dt>
            <dd className="font-semibold text-white">{f.value}</dd>
          </div>
        ))}
      </dl>

      <section className="flex flex-col gap-4 max-w-2xl">
        <h2 className={h2}>Who started it</h2>
        <p className={body}>
          <a href="https://krishundre.vercel.app/" target="_blank" rel="noopener" className={link}>
            Krish Undre<span className="sr-only"> (opens in a new tab)</span>
          </a>{" "}
          founded DesignPav in 2026, after working as a freelance website developer since 2023.
          Several projects in our portfolio began in those freelance years, including{" "}
          <Link href="/work/exstra" className={link}>Exstra</Link> and{" "}
          <Link href="/work/dpm-flowchain" className={link}>DPM Flowchain</Link>.
        </p>
        <p className={body}>
          Freelancing meant handling design, development and SEO for the same client. The studio
          keeps that approach, with more people to share the work.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-[14rem_1fr] gap-8 sm:gap-12 items-center">
        <div className="rounded-2xl bg-zinc-100 p-8 flex justify-center">
          <Image
            src="/logo-mark.png"
            alt="DesignPav logo: a bread roll with the word Design as its filling and a chilli on top"
            width={572}
            height={700}
            sizes="160px"
            className="w-40 h-auto"
          />
        </div>
        <div className="flex flex-col gap-4">
          <h2 className={h2}>Why there&apos;s a sandwich in our logo</h2>
          <p className={body}>
            Pav is the soft bread roll that holds a vada pav together, and it&apos;s on street
            corners all over Maharashtra. Ours has design in the middle and a chilli on top. It&apos;s
            also why our email address starts with &ldquo;chef&rdquo;.
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <h2 className={h2}>What you can expect from us</h2>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8">
          {promises.map((p) => (
            <div key={p.title} className="border-t border-white/10 pt-5 flex flex-col gap-2">
              <dt className="text-lg font-semibold text-white">{p.title}</dt>
              <dd className="text-zinc-400 leading-relaxed">{p.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-col gap-4">
        <h2 className={h2}>What we do</h2>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {allServicePages.map((s) => (
            <li key={s.slug}>
              <Link href={`/${s.slug}`} className={link}>{s.name}</Link>
            </li>
          ))}
          <li>
            <Link href="/#work" className={link}>See our work</Link>
          </li>
        </ul>
      </section>
    </PageShell>
  );
}

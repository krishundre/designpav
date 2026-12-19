import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Background from "./Background";
import Navbar from "./Navbar";
import Footer from "./Footer";

/** Frame shared by the inner pages: background, nav, breadcrumb, closing CTA, footer. */
export default function PageShell({
  crumb,
  ctaTitle,
  ctaHref,
  children,
}: {
  crumb: string;
  ctaTitle: string;
  ctaHref: string;
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex flex-col min-h-screen">
      <div className="noise-overlay" aria-hidden="true" />
      <Background />
      <Navbar />

      <main
        id="main-content"
        className="relative z-10 w-full max-w-4xl mx-auto px-6 pt-32 pb-16 flex flex-col gap-20"
      >
        <div className="flex flex-col gap-20">
          <nav aria-label="Breadcrumb" className="-mb-12 text-sm text-zinc-400">
            <ol className="flex gap-2">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Home</Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-zinc-200">{crumb}</li>
            </ol>
          </nav>
          {children}
        </div>

        <section className="rounded-2xl border border-white/10 bg-zinc-950/70 p-8 sm:p-10 flex flex-col items-start gap-5">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">{ctaTitle}</h2>
          <p className="text-zinc-400 leading-relaxed">
            Tell us what you need and your budget. We reply within 24 hours.
          </p>
          <Link
            href={ctaHref}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white bg-[#6D5EF8] hover:bg-[#5b4ce0] transition-colors"
          >
            Start a project <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="relative flex flex-1 min-h-screen flex-col items-center justify-center gap-8 px-6 py-24 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] rounded-full opacity-20"
        style={{
          background: "radial-gradient(circle, #6D5EF8 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      <Link href="/" aria-label="DesignPav home" className="relative">
        <Image src="/logo.svg" alt="DesignPav" width={96} height={54} priority />
      </Link>

      <div className="relative flex flex-col items-center gap-4">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#8A7CFF] px-3 py-1 rounded-full bg-[#6D5EF8]/10 border border-[#6D5EF8]/20">
          Error 404
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
          This page wandered off.
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-zinc-400">
          The link may be broken or the page may have moved. Let&apos;s get you back to
          something good.
        </p>
      </div>

      <nav aria-label="Helpful links" className="relative flex flex-col sm:flex-row items-center gap-3">
        <Link
          href="/"
          className="px-6 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#6D5EF8] to-[#8A7CFF] hover:shadow-[0_0_25px_rgba(109,94,248,0.4)] transition-all"
        >
          Back to home
        </Link>
        <Link
          href="/burger-builder"
          className="px-6 py-3 rounded-xl text-sm font-semibold text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
        >
          Build your project stack
        </Link>
        <Link
          href="/#contact"
          className="px-6 py-3 rounded-xl text-sm font-semibold text-zinc-300 hover:text-white transition-colors"
        >
          Contact us
        </Link>
      </nav>
    </main>
  );
}

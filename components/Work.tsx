"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import BlurText from "./reactbits/BlurText";

/** Only the fields a card shows, so the case study text stays out of the browser bundle. */
type WorkCard = Pick<Project, "slug" | "name" | "category" | "summary" | "image">;

export default function Work({ projects }: { projects: WorkCard[] }) {
  return (
    <section id="work" className="relative py-24 px-6 bg-zinc-950/20">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="flex flex-col gap-4 max-w-lg">
            <span className="self-start text-xs font-semibold uppercase tracking-widest text-[#8A7CFF] px-3 py-1 rounded-full bg-[#6D5EF8]/10 border border-[#6D5EF8]/20">
              Our Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mt-2">
              <BlurText text="Selected projects crafted with pixel-perfect details." animateBy="words" />
            </h2>
          </div>
          <p className="text-zinc-400 max-w-sm text-sm sm:text-base leading-relaxed">
            Take a look at how we combine creative brand concepts with robust code systems to deliver results.
          </p>
        </div>

        {/* Project grid */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.li
              key={project.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/work/${project.slug}`}
                className="group flex flex-col h-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/70 hover:border-[#6D5EF8]/50 focus-visible:outline-2 focus-visible:outline-[#8A7CFF] transition-colors"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden border-b border-white/5">
                  <Image
                    src={project.image}
                    alt={`${project.name} homepage`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col gap-2 p-5 flex-1">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#c1ef18]">
                    {project.category}
                  </span>
                  <h3 className="flex items-center justify-between gap-3 text-lg font-bold tracking-tight text-white">
                    {project.name}
                    <ArrowRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 transition-all"
                    />
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">{project.summary}</p>
                  <span className="mt-auto pt-2 text-sm font-semibold text-white">Read the case study</span>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

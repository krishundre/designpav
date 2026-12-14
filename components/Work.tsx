"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import BlurText from "./reactbits/BlurText";

/* Live client sites first; unreleased concept builds are labelled as such. */
const projects = [
  { title: "The Kind Crew", category: "Marketing & Sustainability · UAE", description: "Platform site for a UAE marketing and sustainability collective, with separate Studio and Impact arms.", image: "/work/the-kind-crew.jpg", link: "https://www.thekindcrew.co/" },
  { title: "The1Collective", category: "Creative Agency · Dubai", description: "Cinematic site for a senior-led creative and marketing agency working across Dubai, Doha, Cairo, Mumbai and Bangkok.", image: "/work/the-1-collective.jpg", link: "https://www.the1collective.com/" },
  { title: "Laundroville", category: "Laundry & Dry Cleaning · Dubai", description: "Booking site for a Dubai laundry and dry-cleaning brand, with shoe care, alterations and doorstep pickup.", image: "/work/laundroville.jpg", link: "https://laundroville.ae/" },
  { title: "Northlight Studio", category: "Photography · Mumbai", description: "Portfolio and booking site for a wedding, portrait and brand photography studio.", image: "/work/northlight-studio.jpg", link: "https://northlight-studio-blond.vercel.app/" },
  { title: "Movynn", category: "Fitness App · India", description: "Launch site for a fitness app that finds workouts, sports and wellness events near you.", image: "/work/movynn.jpg", link: "https://movynn.in/" },
  { title: "Exstra", category: "Streetwear E-commerce", description: "Online store for a modern Indian streetwear label, with new drops for men and women.", image: "/work/exstra.jpg", link: "https://exstra.in/" },
  { title: "DPM Flowchain", category: "Logistics · Mumbai", description: "Site for a licensed customs broker and international freight forwarder with a 34-year legacy.", image: "/work/dpm-flowchain.jpg", link: "https://dpmflowchain.in/" },
  { title: "Boutiques of India", category: "Lifestyle Exhibitions", description: "Events site for a fashion and lifestyle exhibition brand that has run 180+ shows across India.", image: "/work/boutiques-of-india.jpg", link: "https://www.boutiquesofindia.in/" },
  { title: "Buy Me a Chai", category: "Creator Payments", description: "A page where fans can support Indian creators with UPI in two taps.", image: "/work/buy-me-a-chai.jpg", link: "https://bmacbydp.vercel.app/" },
  { title: "Samarth PG", category: "Accommodation · Pune", description: "Booking-focused site for premium student and professional accommodation in Karve Nagar.", image: "/work/samarth-pg.jpg", link: "https://samarth-pg.vercel.app/" },
  { title: "The Coriander Leaf", category: "Restaurant · Pune", description: "Fine-dining site for a Kothrud restaurant, with menu and table booking.", image: "/work/the-coriander-leaf.jpg", link: "https://the-coriander-leaf-eight.vercel.app/" },
  { title: "Orange Comedy Club", category: "Concept · Entertainment", description: "Website proposal for a Pune comedy club covering events, media and corporate shows.", image: "/work/orange-comedy-club.jpg", link: "https://orange-comedy-club.vercel.app/" },
  { title: "Arcedo", category: "Concept · Renewable Energy", description: "Demo build for a solar EPC company, with region-specific homepages for India and the UAE.", image: "/work/arcedo.jpg", link: "https://arcedo-expansion.vercel.app/" },
];

export default function Work() {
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
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col h-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/70 hover:border-[#6D5EF8]/50 focus-visible:outline-2 focus-visible:outline-[#8A7CFF] transition-colors"
              >
                <div className="relative w-full aspect-[16/10] overflow-hidden border-b border-white/5">
                  <Image
                    src={project.image}
                    alt={`${project.title} homepage`}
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
                    {project.title}
                    <ArrowUpRight
                      size={16}
                      aria-hidden="true"
                      className="shrink-0 text-zinc-400 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">{project.description}</p>
                  <span className="sr-only">(opens in a new tab)</span>
                </div>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}

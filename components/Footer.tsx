"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Mail } from "lucide-react";

const footerLinks = [
  { name: "Web design", href: "/web-design" },
  { name: "Web development", href: "/web-development" },
  { name: "Branding", href: "/branding" },
  { name: "Product design", href: "/product-design" },
  { name: "Our work", href: "/#work" },
  { name: "About", href: "/about" },
];

export default function Footer() {
  const shouldReduce = useReducedMotion();

  return (
    <motion.footer
      initial={shouldReduce ? {} : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.4 }}
      className="relative z-10 pb-8 pt-4"
      role="contentinfo"
      aria-label="Site footer"
    >
      {/* Separator line */}
      <div
        className="max-w-2xl mx-auto mb-6 px-6"
        aria-hidden="true"
        style={{
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.08) 30%, rgba(255,255,255,0.08) 70%, transparent)",
        }}
      />

      <nav aria-label="Footer" className="max-w-2xl mx-auto px-6 mb-6">
        <ul className="flex flex-wrap justify-center sm:justify-start gap-x-6 gap-y-2 text-sm text-zinc-400">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-white transition-colors duration-200">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="max-w-2xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Copyright */}
        <p
          className="text-sm"
          style={{ color: "#A1A1AA" }}
        >
          © 2026 DesignPav. All Rights Reserved.
        </p>

        {/* Email link */}
        <a
          href="mailto:chef@designpav.in"
          aria-label="Send email to chef@designpav.in"
          className="group inline-flex items-center gap-1.5 text-sm transition-colors duration-200"
          style={{ color: "#A1A1AA" }}
        >
          <Mail
            size={13}
            aria-hidden="true"
            className="transition-colors duration-200"
            style={{ color: "#6D5EF8" }}
          />
          <span className="group-hover:text-white transition-colors duration-200">
            chef@designpav.in
          </span>
        </a>
      </div>
    </motion.footer>
  );
}

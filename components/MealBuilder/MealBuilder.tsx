"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { serviceCategories, SERVICES_PARAM } from "@/lib/services";
import "./meal-builder.css";

/* Services come from @/lib/services so the contact API can validate them. */
const categoryItems: Record<string, readonly string[]> = serviceCategories;

/* Real AI Generated ingredient images mapping */
const itemImages: Record<string, string> = {
  // Foundation (Veggies)
  "Brand Identity": "/burger/lettuce.png",
  "Logo Design": "/burger/tomato.png",
  "Style Guide": "/burger/onion.png",
  "Color Palette": "/burger/pickles.png",

  // Development (Patty)
  "Website Dev": "/burger/beef-patty.png",
  "Web App Dev": "/burger/beef-patty.png",
  "E-commerce": "/burger/chicken-patty.png",
  "CMS Integration": "/burger/beef-patty.png",

  // Design (Cheese)
  "UI/UX Design": "/burger/cheese.png",
  "Landing Pages": "/burger/cheese.png",
  "Web Design": "/burger/cheese.png",
  "Mobile Design": "/burger/cheese.png",

  // Extras (Sauce)
  "SEO Optimization": "/burger/sauce.png",
  "Analytics Setup": "/burger/sauce.png",
  "Hosting & Deployment": "/burger/sauce.png",
  "Maintenance": "/burger/sauce.png",
};

/* Order in which layers appear top → bottom in the burger stack */
const LAYER_ORDER = [
  /* Foundation (veggies – top) */
  "Brand Identity",
  "Logo Design",
  "Style Guide",
  "Color Palette",
  /* Development (patty – core) */
  "Website Dev",
  "Web App Dev",
  "E-commerce",
  "CMS Integration",
  /* Design (cheese – flavour) */
  "UI/UX Design",
  "Landing Pages",
  "Web Design",
  "Mobile Design",
  /* Extras (sauce – finishing) */
  "SEO Optimization",
  "Analytics Setup",
  "Hosting & Deployment",
  "Maintenance",
];

function layerClass(item: string): string {
  if (categoryItems.Foundation.includes(item)) return "layer-foundation";
  if (categoryItems.Design.includes(item)) return "layer-design";
  if (categoryItems.Development.includes(item)) return "layer-dev";
  return "layer-extras";
}

/* ── Category icons & mapping labels ─────────────────────────────── */
const categoryMeta: Record<
  string,
  { icon: string; burgerLabel: string }
> = {
  Foundation: { icon: "🎨", burgerLabel: "Veggies" },
  Design: { icon: "✏️", burgerLabel: "Cheese" },
  Development: { icon: "⚙️", burgerLabel: "Patty" },
  Extras: { icon: "🚀", burgerLabel: "Sauce" },
};

/* ── Component ────────────────────────────────────────────────────── */

export default function MealBuilder() {
  const [selected, setSelected] = useState<Record<string, string[]>>({});
  const [openCategories, setOpenCategories] = useState<Set<string>>(
    new Set(["Foundation", "Development"])
  );

  const toggleCategory = useCallback((cat: string) => {
    setOpenCategories((prev) => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  }, []);

  const toggleItem = useCallback((category: string, item: string) => {
    setSelected((prev) => {
      const arr = prev[category] ?? [];
      const next = arr.includes(item)
        ? arr.filter((i) => i !== item)
        : [...arr, item];
      return { ...prev, [category]: next };
    });
  }, []);

  const allSelected = Object.values(selected).flat();
  /* Full page load (not <Link>) so the contact form reads the fresh query string. */
  const quoteHref = `/?${SERVICES_PARAM}=${encodeURIComponent(
    LAYER_ORDER.filter((s) => allSelected.includes(s)).join(",")
  )}#contact`;

  return (
    <div className="mb-container">
      {/* ── Left panel ──────────────────────────────────────────── */}
      <motion.div
        className="mb-panel"
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Link href="/" className="mb-back-link">
          ← Back to DesignPav
        </Link>
        <h1 className="mb-title">
          <span className="mb-title-icon" aria-hidden="true">🍔</span>
          Service Builder
        </h1>
        <p className="mb-subtitle">
          Pick your ingredients — build the perfect project stack.
        </p>

        {/* Builder categories */}
        <div className="mb-categories">
          {Object.entries(categoryItems).map(
            ([category, options]) => {
              const isOpen = openCategories.has(category);
              const selectedCount = (selected[category] ?? []).length;
              const meta = categoryMeta[category];

              return (
                <div key={category} className="mb-category">
                  <button
                    className={`mb-category-header ${
                      isOpen ? "open" : ""
                    }`}
                    onClick={() => toggleCategory(category)}
                    id={`cat-${category.toLowerCase()}`}
                    aria-expanded={isOpen}
                    aria-controls={`opts-${category.toLowerCase()}`}
                  >
                    <span className="mb-category-label">
                      <span className="mb-category-icon" aria-hidden="true">
                        {meta.icon}
                      </span>
                      <span className="mb-category-text">
                        <span className="mb-category-name">
                          {category}
                        </span>
                        <span className="mb-category-hint">
                          {meta.burgerLabel}
                        </span>
                      </span>
                      {selectedCount > 0 && (
                        <span className="mb-badge">
                          {selectedCount}
                          <span className="sr-only"> selected</span>
                        </span>
                      )}
                    </span>
                    <span
                      className={`mb-chevron ${isOpen ? "open" : ""}`}
                      aria-hidden="true"
                    >
                      ▸
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        className="mb-options"
                        id={`opts-${category.toLowerCase()}`}
                        role="group"
                        aria-labelledby={`cat-${category.toLowerCase()}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        {options.map((opt) => {
                          const checked = (
                            selected[category] ?? []
                          ).includes(opt);
                          const imgPath = itemImages[opt];
                          return (
                            <label
                              key={opt}
                              className={`mb-option ${
                                checked ? "checked" : ""
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleItem(category, opt)}
                                id={`opt-${opt
                                  .toLowerCase()
                                  .replace(/[\s&/]+/g, "-")}`}
                              />
                              <span className="mb-check-mark" aria-hidden="true">
                                {checked ? "✓" : ""}
                              </span>
                              {imgPath && (
                                <Image
                                  src={imgPath}
                                  alt=""
                                  width={28}
                                  height={28}
                                  className="mb-option-img"
                                />
                              )}
                              <span>{opt}</span>
                            </label>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }
          )}
        </div>
      </motion.div>

      {/* ── Right panel ─────────────────────────────────────────── */}
      <motion.div
        className="mb-preview-card"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
      >
        <h2 className="mb-preview-title">Your Project Stack</h2>

        {/* Tags */}
        <div className="mb-tags-area">
          <AnimatePresence>
            {Object.entries(selected).map(([category, items]) =>
              items.length === 0
                ? null
                : items.map((item) => (
                    <motion.span
                      key={item}
                      className={`mb-tag mb-tag--${category.toLowerCase()}`}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 20,
                      }}
                      layout
                    >
                      {itemImages[item] && (
                        <Image
                          src={itemImages[item]}
                          alt=""
                          width={18}
                          height={18}
                          className="mb-tag-img"
                        />
                      )}
                      {item}
                      <button
                        className="mb-tag-remove"
                        onClick={() => toggleItem(category, item)}
                        aria-label={`Remove ${item}`}
                      >
                        ×
                      </button>
                    </motion.span>
                  ))
            )}
          </AnimatePresence>
          {allSelected.length === 0 && (
            <p className="mb-empty-hint">
              Pick services from the left to start building your project!
            </p>
          )}
        </div>

        {/* Visual burger preview */}
        <div className="mb-visual">
          <BurgerPreview selected={selected} />
        </div>

        {/* Hand the stack to the contact form */}
        <div className="mb-cta-row">
          <span className="mb-cta-count">
            {allSelected.length === 0
              ? "No services selected yet"
              : `${allSelected.length} service${allSelected.length === 1 ? "" : "s"} in your stack`}
          </span>
          {allSelected.length > 0 ? (
            <a
              href={quoteHref}
              className="mb-cta"
              onClick={() => track("Quote Requested", { services: allSelected.length })}
            >
              Get a quote for this stack →
            </a>
          ) : (
            <span className="mb-cta mb-cta--disabled" aria-disabled="true">
              Get a quote for this stack →
            </span>
          )}
        </div>
      </motion.div>
    </div>
  );
}

/* ── Burger Visual ────────────────────────────────────────────────── */

function BurgerPreview({
  selected,
}: {
  selected: Record<string, string[]>;
}) {
  const all = Object.values(selected).flat();
  const layers = LAYER_ORDER.filter((item) => all.includes(item));

  return (
    /* Visual only: the tag list above already names every selection. */
    <div className="burger-stack" aria-hidden="true">
      {/* Top Bun */}
      <motion.div
        className="bun-graphic bun-top-graphic"
        initial={{ y: -25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Image
          src="/burger/top-bun.png"
          alt="Top Bun"
          width={320}
          height={140}
          className="bun-img"
          priority
        />
        <span className="bun-label bun-label-top">YOUR PROJECT</span>
      </motion.div>

      {/* Layers */}
      <AnimatePresence>
        {layers.map((item, i) => {
          const imgPath = itemImages[item];
          return (
            <motion.div
              key={item}
              className={`burger-layer-graphic ${layerClass(item)}`}
              initial={{ y: -30, scale: 0.8, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{
                delay: i * 0.05,
                type: "spring",
                stiffness: 350,
                damping: 22,
              }}
              layout
            >
              {imgPath && (
                <Image
                  src={imgPath}
                  alt={item}
                  width={300}
                  height={80}
                  className="layer-img"
                />
              )}
              <span className="layer-badge-text">{item}</span>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {layers.length === 0 && (
        <motion.div
          className="burger-empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          Select ingredients to stack your project burger
        </motion.div>
      )}

      {/* Bottom Bun */}
      <motion.div
        className="bun-graphic bun-bottom-graphic"
        initial={{ y: 25, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <Image
          src="/burger/bottom-bun.png"
          alt="Bottom Bun"
          width={320}
          height={100}
          className="bun-img"
          priority
        />
        <span className="bun-label bun-label-bottom">DESIGNPAV</span>
      </motion.div>
    </div>
  );
}

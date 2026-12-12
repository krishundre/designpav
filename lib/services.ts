/** Services offered in the Service Builder, grouped by category. */
export const serviceCategories = {
  Foundation: ["Brand Identity", "Logo Design", "Style Guide", "Color Palette"],
  Design: ["UI/UX Design", "Landing Pages", "Web Design", "Mobile Design"],
  Development: ["Website Dev", "Web App Dev", "E-commerce", "CMS Integration"],
  Extras: [
    "SEO Optimization",
    "Analytics Setup",
    "Hosting & Deployment",
    "Maintenance",
  ],
} as const satisfies Record<string, readonly string[]>;

export type ServiceCategory = keyof typeof serviceCategories;

export const ALL_SERVICES: readonly string[] = Object.values(serviceCategories).flat();

export function isKnownService(value: string): boolean {
  return ALL_SERVICES.includes(value);
}

/** Budget ranges offered in the contact form. */
export const BUDGETS = ["<$5k", "$5k - $10k", "$10k - $25k", "$25k+"] as const;

/** Query-string key the builder uses to hand its selection to the contact form. */
export const SERVICES_PARAM = "services";

/** Parse a `?services=` value into a de-duplicated list of known services. */
export function parseServicesParam(raw: string | null | undefined): string[] {
  if (!raw) return [];
  const seen = new Set<string>();
  for (const part of raw.split(",")) {
    const name = part.trim();
    if (isKnownService(name)) seen.add(name);
  }
  return [...seen];
}

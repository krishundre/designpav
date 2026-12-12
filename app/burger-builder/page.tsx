import type { Metadata } from "next";
import MealBuilder from "@/components/MealBuilder/MealBuilder";

export const metadata: Metadata = {
  title: "Service Builder",
  description:
    "Build your perfect project stack — pick the services you need and watch your digital experience come together, layer by layer.",
  alternates: { canonical: "/burger-builder" },
  /* Nested openGraph replaces the root one wholesale, so restate the shared fields. */
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DesignPav",
    images: ["/opengraph-image"],
    title: "Service Builder | DesignPav",
    description:
      "Pick the services you need and get a quote for your project stack.",
    url: "/burger-builder",
  },
};

export default function BurgerBuilderPage() {
  return (
    <main id="main-content" className="relative min-h-screen">
      <MealBuilder />
    </main>
  );
}

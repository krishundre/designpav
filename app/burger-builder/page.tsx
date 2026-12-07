import type { Metadata } from "next";
import MealBuilder from "@/components/MealBuilder/MealBuilder";

export const metadata: Metadata = {
  title: "Service Builder | DesignPav",
  description:
    "Build your perfect project stack — pick the services you need and watch your digital experience come together, layer by layer.",
};

export default function BurgerBuilderPage() {
  return (
    <main id="main-content" className="relative min-h-screen">
      <MealBuilder />
    </main>
  );
}

import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { projects } from "@/lib/projects";

const workCards = projects.map(({ slug, name, category, summary, image }) => ({
  slug,
  name,
  category,
  summary,
  image,
}));

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "DesignPav",
  url: "https://www.designpav.in",
  logo: "https://www.designpav.in/DesignPavLogo-02.svg",
  email: "chef@designpav.in",
  description:
    "DesignPav is a creative studio crafting bespoke websites, scalable web applications, and digital brand assets for forward-thinking brands.",
  founder: { "@type": "Person", name: "Krish Undre", url: "https://krishundre.vercel.app/" },
  knowsAbout: ["Web design", "Web development", "Next.js", "Brand identity", "UI/UX design", "SaaS product design"],
};

export default function Home() {
  return (
    <main className="relative flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Dynamic noise and animated background */}
      <div className="noise-overlay" aria-hidden="true" />
      <Background />

      {/* Floating navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <div className="relative z-10 w-full">
        {/* Hero Section */}
        <Hero />

        {/* Services / Expertise */}
        <Services />

        {/* Portfolio Showcase */}
        <Work projects={workCards} />

        {/* Step-by-Step Process */}
        <Process />

        {/* Conversational Contact Form */}
        <ContactForm />
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}

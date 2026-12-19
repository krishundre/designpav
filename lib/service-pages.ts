import type { Metadata } from "next";

/** Content for the service pages. Each entry is rendered by components/ServicePage.tsx. */
export type ServicePageContent = {
  /** URL path without the leading slash, e.g. "web-design". */
  slug: string;
  name: string;
  /** Search title and description. */
  title: string;
  description: string;
  heading: string;
  intro: string;
  offersHeading: string;
  offers: { title: string; text: string }[];
  /** Optional text section. Web development passes its platform table as children instead. */
  detail?: { heading: string; paragraphs: string[] };
  /** A project from lib/projects.ts, shown with its screenshot. */
  featured: { slug: string; heading: string; text: string };
  steps: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  ctaTitle: string;
  /** A service name from lib/services.ts, pre-selected in the contact form. */
  contactService: string;
};

const webDesign: ServicePageContent = {
  slug: "web-design",
  name: "Web design",
  title: "Web Design Company in Pune, India",
  description:
    "DesignPav designs websites and landing pages for businesses in India and the UAE, with a clickable prototype to review before anything is built.",
  heading: "Web design that makes the next step obvious",
  intro:
    "A visitor should know what you do and what to do next within seconds. We design websites around that, for businesses in India and the UAE.",
  offersHeading: "What we design",
  offers: [
    {
      title: "Full websites",
      text: "Every page a customer needs, designed together so the site feels like one place.",
    },
    {
      title: "Landing pages",
      text: "A single page for one offer or launch, with nothing competing for attention.",
    },
    {
      title: "Redesigns",
      text: "A new look and a clearer structure for a site that no longer matches the business.",
    },
    {
      title: "Mobile layouts",
      text: "Designs planned for a phone screen too, instead of squeezed onto it at the end.",
    },
  ],
  detail: {
    heading: "What we decide before choosing colours",
    paragraphs: [
      "First we agree who the page is for and the one thing it should get them to do. That might be booking a pickup, asking for a quote or buying a product.",
      "Then we work out what that person needs to know, and in what order. The look comes after that, so the design supports the message instead of hiding it.",
    ],
  },
  featured: {
    slug: "the1collective",
    heading: "Recent project: The1Collective",
    text: "A Dubai agency with an unusual way of working. The homepage names the client's problem first, then explains the idea.",
  },
  steps: [
    { title: "Understand", text: "We talk through your business, your customers and the sites you like or dislike." },
    { title: "Structure", text: "We plan the pages and the order of information on each one." },
    { title: "Design", text: "We design the pages and share a clickable prototype for your comments." },
    { title: "Hand over or build", text: "We can build the site ourselves or pass the designs to your developer." },
  ],
  faqs: [
    {
      q: "What's the difference between web design and web development?",
      a: "Design decides how the site looks, reads and works. Development turns that into a live website. We do both, so you can hire us for one or for the whole project.",
    },
    {
      q: "Can you redesign my current website?",
      a: "Yes. Send us the link and tell us what isn't working. We'll suggest whether it needs a new design or smaller changes.",
    },
    {
      q: "Will I see the design before you build it?",
      a: "Yes. You review the designs and a clickable prototype first, while changes are still easy to make.",
    },
  ],
  ctaTitle: "Need a website designed?",
  contactService: "Web Design",
};

const webDevelopment: ServicePageContent = {
  slug: "web-development",
  name: "Web development",
  title: "Web Development Company in Pune, India",
  description:
    "DesignPav builds websites, web apps and online stores for businesses in India and the UAE, using Next.js, WordPress or Shopify. See live client work.",
  heading: "Web development for businesses in India and the UAE",
  intro:
    "DesignPav is a web studio in Pune. We design and build websites, web apps and online stores, and the same team takes your project from first sketch to launch.",
  offersHeading: "What we build",
  offers: [
    {
      title: "Business websites",
      text: "Sites that explain what you do and make it easy to call, message or book.",
    },
    {
      title: "Landing pages",
      text: "One page for one offer, campaign or launch, with a single clear action.",
    },
    {
      title: "Online stores",
      text: "Product pages, collections and checkout that you can run yourself after launch.",
    },
    {
      title: "Web applications",
      text: "Dashboards, booking flows and calculators for work a normal page can't do.",
    },
  ],
  featured: {
    slug: "laundroville",
    heading: "Recent project: Laundroville",
    text: "A Dubai laundry brand whose customers can price an order on the site and book a pickup through WhatsApp.",
  },
  steps: [
    { title: "Plan", text: "We agree the goals, the pages, the timeline and the price." },
    { title: "Design", text: "You review designs and a clickable prototype before we build." },
    { title: "Build", text: "We develop the site for phones and desktops, with SEO basics in place." },
    { title: "Launch", text: "We put the site live, set up analytics and can look after it from there." },
  ],
  faqs: [
    {
      q: "How much does a website cost?",
      a: "It depends on the number of pages and features. Smaller projects can come in under ₹50,000, and larger builds go past ₹3 lakh. Send us your scope and we'll give you a price for it.",
    },
    {
      q: "Which platform should I choose?",
      a: "If your team will edit pages often, WordPress is usually the easier choice. For a shop, we'd look at Shopify first. For a custom design or a web app, we use Next.js. We'll recommend one after hearing how you plan to run the site.",
    },
    {
      q: "Do you work with businesses outside Pune?",
      a: "Yes. Our live client work includes businesses in Mumbai and Dubai.",
    },
    {
      q: "Can you maintain the site after launch?",
      a: "Yes. Hosting, deployment and maintenance can be added to any project.",
    },
  ],
  ctaTitle: "Have a website to build?",
  contactService: "Website Dev",
};

const branding: ServicePageContent = {
  slug: "branding",
  name: "Branding",
  title: "Branding & Logo Design in Pune, India",
  description:
    "Logo design, colour palettes and style guides from DesignPav, a Pune studio. Get a brand identity that works on your website, packaging and social posts.",
  heading: "Branding and logo design you can use everywhere",
  intro:
    "A logo is only the start. We design the colours, type and rules around it too, so your brand looks like itself on a website, a phone screen or a printed box.",
  offersHeading: "What we create",
  offers: [
    {
      title: "Logo design",
      text: "A mark that stays clear at the size of a browser tab as well as on a sign.",
    },
    {
      title: "Colour palette",
      text: "Main and supporting colours, chosen so text stays readable on top of them.",
    },
    {
      title: "Brand identity",
      text: "Logo, colour, type and icons designed as one set instead of one at a time.",
    },
    {
      title: "Style guide",
      text: "Simple rules that show your team and suppliers how to use all of it.",
    },
  ],
  detail: {
    heading: "When a style guide earns its place",
    paragraphs: [
      "The first person to use your new logo may be a printer, a social media manager or a developer you haven't hired yet. Without rules, each of them will guess the colour and spacing.",
      "A style guide answers those questions once. It shows which version of the logo to use, which colours go together and which type to set, so your brand stays the same whoever is working on it.",
    ],
  },
  featured: {
    slug: "the-kind-crew",
    heading: "A brand on screen: The Kind Crew",
    text: "One name covers a marketing studio and a sustainability practice. The website we built gives each its own space and keeps them recognisable as one business.",
  },
  steps: [
    { title: "Listen", text: "We learn what you sell, who buys it and how you want to come across." },
    { title: "Explore", text: "We share design directions and choose one with you." },
    { title: "Refine", text: "We work on the chosen logo, then build the colours and type around it." },
    { title: "Document", text: "We put the finished identity and its rules into a style guide." },
  ],
  faqs: [
    {
      q: "Can I order only a logo?",
      a: "Yes. Logo design, colour palette and style guide can each be done alone or together as a full identity.",
    },
    {
      q: "I already have a logo. Can you work with it?",
      a: "Yes. We can keep the logo and build the colours, type and style guide around it.",
    },
    {
      q: "Can you design the website as well?",
      a: "Yes. Doing both together means the brand gets tested on real pages before it's final.",
    },
  ],
  ctaTitle: "Starting or refreshing a brand?",
  contactService: "Brand Identity",
};

const productDesign: ServicePageContent = {
  slug: "product-design",
  name: "Product design",
  title: "SaaS & Product Design Studio in India",
  description:
    "UI/UX design for SaaS dashboards, web apps and mobile apps. DesignPav plans the flow, designs the screens and can build the web app too. Based in Pune.",
  heading: "SaaS and product design for tools people use every day",
  intro:
    "Software gets used when it's easy to learn and quick to finish a task in. We design dashboards, web apps and mobile screens around the job someone came to do.",
  offersHeading: "What we design",
  offers: [
    {
      title: "Dashboards",
      text: "Screens that put the numbers people check most often where they look first.",
    },
    {
      title: "Web app flows",
      text: "Sign-up, payment, booking and settings, planned from the first click to the last.",
    },
    {
      title: "Mobile app screens",
      text: "App designs that your developers can build from.",
    },
    {
      title: "Design systems",
      text: "Reusable buttons, forms and layouts, so new features match the old ones.",
    },
  ],
  detail: {
    heading: "We design the awkward moments too",
    paragraphs: [
      "It's easy to make a screen look good when it's full of perfect data. The harder part is the empty account on day one, the payment that fails or the form someone fills in wrong.",
      "We plan those screens along with the main ones. They're often where people decide whether to keep using a product.",
    ],
  },
  featured: {
    slug: "buy-me-a-chai",
    heading: "Recent project: Buy Me a Chai",
    text: "A web app for supporting Indian creators by UPI. It shows the fees on a payment before the supporter pays, so nobody is surprised by the total.",
  },
  steps: [
    { title: "Map", text: "We list who uses the product and what each person needs to get done." },
    { title: "Sketch", text: "We plan the flow in simple screens before adding any detail." },
    { title: "Prototype", text: "You click through the design and tell us where it feels slow or unclear." },
    { title: "Deliver", text: "We finish the screens for your developers or build the web app ourselves." },
  ],
  faqs: [
    {
      q: "Do you build the product or only design it?",
      a: "We can do both for web apps. For iOS and Android apps, we design the screens and your developers build from them.",
    },
    {
      q: "Can you improve a product that's already live?",
      a: "Yes. We can start with one flow that causes trouble, such as sign-up or checkout, instead of redesigning everything.",
    },
    {
      q: "Do you work with early-stage startups?",
      a: "Yes. If the idea is still changing, a clickable prototype is a good first step, because you can show it to people before paying for development.",
    },
  ],
  ctaTitle: "Designing a product?",
  contactService: "UI/UX Design",
};

export const servicePages = { webDesign, webDevelopment, branding, productDesign };

/* Order used for "other services" links. */
export const allServicePages = Object.values(servicePages);

export function serviceMetadata({ slug, title, description }: ServicePageContent): Metadata {
  const url = `/${slug}`;
  const shareTitle = `${title} | DesignPav`;
  return {
    title,
    description,
    alternates: { canonical: url },
    /* Nested openGraph and twitter replace the root ones wholesale, so restate the shared fields. */
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: "DesignPav",
      images: ["/opengraph-image"],
      title: shareTitle,
      description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      creator: "@designpav",
    },
  };
}

/** Every project in the Work section. Each one also gets a case study at /work/[slug]. */

/**
 * live: a finished site in use.
 * preview: built, but some details on the site are still samples.
 * concept: a proposal or demo, not commissioned work in use.
 */
type ProjectStatus = "live" | "preview" | "concept";

export type Project = {
  slug: string;
  name: string;
  /** Shown on the home page card. */
  category: string;
  summary: string;
  image: string;
  url: string;
  status: ProjectStatus;
  location: string;
  industry: string;
  platform: string;
  /** Search title and description for the case study. */
  title: string;
  description: string;
  heading: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export const STATUS_LABEL: Record<ProjectStatus, string> = {
  live: "Live",
  preview: "Preview build",
  concept: "Concept",
};

export const STATUS_NOTE: Partial<Record<ProjectStatus, string>> = {
  preview: "This is a preview build. Contact details and some of the content on it are samples.",
  concept: "This is a concept we built to show an idea. Its content is for demonstration only.",
};

/* Order matters: live sites first, then previews and concepts. */
export const projects: Project[] = [
  {
    slug: "the-kind-crew",
    name: "The Kind Crew",
    category: "Marketing & Sustainability · UAE",
    summary: "Platform site for a UAE marketing and sustainability collective, with separate Studio and Impact arms.",
    image: "/work/the-kind-crew.jpg",
    url: "https://www.thekindcrew.co/",
    status: "live",
    location: "UAE",
    industry: "Marketing and sustainability",
    platform: "Next.js",
    title: "The Kind Crew: Sustainability Website",
    description:
      "How The Kind Crew website presents a sustainability practice and a marketing studio under one brand in the UAE. Built by DesignPav on Next.js.",
    heading: "The Kind Crew: one website for two sides of a business",
    intro:
      "The Kind Crew runs sustainability programs and a marketing studio from the UAE. Its website gives each side room to explain itself under one name.",
    sections: [
      {
        heading: "Two audiences, one brand",
        body: "A school planning a recycling drive and a brand looking for marketing help need different information. The homepage leads with the sustainability work, while TKC Studio has its own page about marketing. The same menu connects them, so visitors can move between the two.",
      },
      {
        heading: "Programs people can compare",
        body: "The sustainability work is split into five types, from national campaigns to youth and corporate programs. A three-part framework of educate, engage and impact explains the thinking behind all of them.",
      },
      {
        heading: "An enquiry form that sorts itself",
        body: "The contact form asks whether someone is interested in marketing, sustainability or isn't sure yet. The page also explains what happens after they send it, starting with a review of the brief and then a 30-minute call.",
      },
    ],
  },
  {
    slug: "the1collective",
    name: "The1Collective",
    category: "Creative Agency · Dubai",
    summary: "Cinematic site for a senior-led creative and marketing agency working across Dubai, Doha, Cairo, Mumbai and Bangkok.",
    image: "/work/the-1-collective.jpg",
    url: "https://www.the1collective.com/",
    status: "live",
    location: "Dubai, UAE",
    industry: "Creative and marketing agency",
    platform: "Next.js",
    title: "The1Collective: Agency Website",
    description:
      "How The1Collective website explains an agency that builds a new team for every brief, and shows its film and photography. Built by DesignPav on Next.js.",
    heading: "The1Collective: explaining a different kind of agency",
    intro:
      "The1Collective is a Dubai agency with a small senior team that brings in specialists for each brief. The website has to make that model clear to someone who has never worked this way.",
    sections: [
      {
        heading: "The idea comes first",
        body: "The homepage opens with a three-word headline and the cities the agency works in. It then names problems clients already recognise, such as disconnected teams and fixed overheads. Only after that does it introduce the agency's answer, so the model arrives as a solution to something familiar.",
      },
      {
        heading: "A process with clear outcomes",
        body: "The How We Work page follows four stages: discover, assemble, create and adapt. Each stage says what the client receives at the end of it, such as an approved brief or a named team. That makes an unusual way of working easier to understand.",
      },
      {
        heading: "Work that can be filtered",
        body: "The Work page collects photography and film, with filters for food and hospitality, people and place, objects and print, and film. A separate page introduces the leadership team by role and city.",
      },
    ],
  },
  {
    slug: "laundroville",
    name: "Laundroville",
    category: "Laundry & Dry Cleaning · Dubai",
    summary: "Booking site for a Dubai laundry and dry-cleaning brand, with shoe care, alterations and doorstep pickup.",
    image: "/work/laundroville.jpg",
    url: "https://laundroville.ae/",
    status: "live",
    location: "Dubai, UAE",
    industry: "Laundry and garment care",
    platform: "WordPress, Elementor",
    title: "Laundroville: Laundry Website",
    description:
      "How the Laundroville website lets Dubai customers estimate a laundry bill, choose a pickup slot and book through WhatsApp. Built by DesignPav on WordPress.",
    heading: "Laundroville: a laundry website that books pickups on WhatsApp",
    intro:
      "Laundroville cleans and repairs clothes, shoes and bags across Dubai. On its site, customers can see prices, estimate their bill and request a doorstep pickup.",
    sections: [
      {
        heading: "What the site has to do",
        body: "Laundroville offers much more than washing. It also restores shoes, cleans luxury bags, alters clothes, and cares for carpets, curtains and bridal wear. Visitors need to find the right service, see what it costs and arrange a pickup.",
      },
      {
        heading: "Booking that ends in WhatsApp",
        body: "The pickup form asks for a name, contact details, an address and one of seven two-hour slots between 8 am and 10 pm. When the customer confirms, WhatsApp opens with those details already written. They press send, and the team confirms the slot by WhatsApp or phone.",
      },
      {
        heading: "Prices before the pickup",
        body: "On the pricing page, customers add items to an order and see a running total with VAT and any express charge. They can then book a pickup for that order, which also goes to WhatsApp already filled in. The page says clearly that the final price is confirmed after inspection.",
      },
      {
        heading: "One page for each service",
        body: "There are seven service pages, from wash and fold to business laundry. Each has its own title naming the service and Dubai, so someone searching for shoe cleaning can land on the shoe cleaning page instead of a general homepage.",
      },
    ],
  },
  {
    slug: "movynn",
    name: "Movynn",
    category: "Fitness App · India",
    summary: "Launch site for a fitness app that finds workouts, sports and wellness events near you.",
    image: "/work/movynn.jpg",
    url: "https://movynn.in/",
    status: "live",
    location: "Mumbai, India",
    industry: "Fitness app",
    platform: "Next.js",
    title: "Movynn: Fitness App Website",
    description:
      "How the Movynn website sends visitors to its iOS and Android app, shows off community events and signs up partner studios. Built by DesignPav on Next.js.",
    heading: "Movynn: a launch website for a fitness app",
    intro:
      "Movynn is an app for finding workouts, sports and wellness events nearby. The website has to win over two groups: people who want to move, and studios with space to fill.",
    sections: [
      {
        heading: "One main action",
        body: "The \"Get Movynn Now\" button appears in the menu, at the top of the page and again further down. Links to the App Store and Google Play sit beside the features they unlock, so the next step is always close by.",
      },
      {
        heading: "Showing what it feels like",
        body: "An app for meeting people is hard to explain with screenshots alone. The Events page names real sessions, such as the Neon Yoga and Run & Rave experiences, and groups the formats by type so newcomers can picture where they'd fit in.",
      },
      {
        heading: "A separate pitch for studios",
        body: "Venue owners get their own page. It talks about filling empty slots and reaching new clients, then explains the process in three steps: list the space, get discovered in the app and receive bookings.",
      },
    ],
  },
  {
    slug: "exstra",
    name: "Exstra",
    category: "Streetwear E-commerce",
    summary: "Online store for a modern Indian streetwear label, with new drops for men and women.",
    image: "/work/exstra.jpg",
    url: "https://exstra.in/",
    status: "live",
    location: "India",
    industry: "Fashion and streetwear",
    platform: "Shopify",
    title: "Exstra: Shopify Fashion Store",
    description:
      "How the Exstra online store helps shoppers find streetwear by collection, check their size and ask for a custom fit. Built by DesignPav on Shopify.",
    heading: "Exstra: a Shopify store for an Indian streetwear label",
    intro:
      "Exstra sells co-ords, corsets and Indo-Western sets online and ships across India. Its store has to show off bold clothes and help shoppers work out whether they'll fit.",
    sections: [
      {
        heading: "The clothes lead",
        body: "The homepage opens with the collection and one button to explore new drops. Men's and women's pieces follow in their own rows, with prices and sale reductions visible before anyone clicks through.",
      },
      {
        heading: "Easy to narrow down",
        body: "Shoppers can browse by men, women, co-ords, corsets or Indo-Western. Inside a collection, they can filter by price and availability, or sort by best selling, newest or price.",
      },
      {
        heading: "Help with sizing",
        body: "The size guide lists measurements in inches from XS to XXL. There is also a custom made option for anyone who doesn't fit a standard size, so a fitting question doesn't have to end the purchase.",
      },
    ],
  },
  {
    slug: "dpm-flowchain",
    name: "DPM Flowchain",
    category: "Logistics · Mumbai",
    summary: "Site for a licensed customs broker and international freight forwarder with a 34-year legacy.",
    image: "/work/dpm-flowchain.jpg",
    url: "https://dpmflowchain.in/",
    status: "live",
    location: "Mumbai, India",
    industry: "Customs and freight",
    platform: "WordPress, Elementor",
    title: "DPM Flowchain: Logistics Website",
    description:
      "How the DPM Flowchain website presents a Mumbai customs broker with a 34-year legacy under its new name and collects quote requests. Built by DesignPav.",
    heading: "DPM Flowchain: a logistics website for a business with a new name",
    intro:
      "DPM Flowchain Logistics was formerly Dayalal Padamshi Meisheri, a Mumbai customs broker with a 34-year legacy. The website introduces the new name and keeps the old one in view.",
    sections: [
      {
        heading: "Old trust, new name",
        body: "The homepage puts the company's history at the top and names the original business in the introduction. The customs licence comes soon after, followed by the specialist cargo it handles, including liquid and hazardous goods.",
      },
      {
        heading: "Five services in plain view",
        body: "Customs clearance, freight forwarding, 3PL, inland transport and consultancy are all introduced on one Services page. A visitor who only knows the problem, not the industry term, can scan the page and find the right one.",
      },
      {
        heading: "Quote requests with context",
        body: "The contact form asks what kind of business is writing and which service it needs, along with the usual details. The team knows what the enquiry is about before replying.",
      },
    ],
  },
  {
    slug: "boutiques-of-india",
    name: "Boutiques of India",
    category: "Lifestyle Exhibitions",
    summary: "Events site for a fashion and lifestyle exhibition brand that has run 180+ shows across India.",
    image: "/work/boutiques-of-india.jpg",
    url: "https://www.boutiquesofindia.in/",
    status: "live",
    location: "Bengaluru, India",
    industry: "Fashion exhibitions",
    platform: "Wix",
    title: "Boutiques of India: Events Website",
    description:
      "How the Boutiques of India website promotes fashion exhibitions across the country and lets designers ask for a stall. Built by DesignPav on Wix.",
    heading: "Boutiques of India: a website for a travelling exhibition",
    intro:
      "Boutiques of India has organised wedding and lifestyle exhibitions since 2009, with more than 180 held so far. The website speaks to the designers who take stalls and the shoppers who visit.",
    sections: [
      {
        heading: "Events at the top",
        body: "Posters for individual exhibitions rotate at the top of the homepage, each with its city and dates. For a brand that moves from place to place, where and when are the first things people need to know.",
      },
      {
        heading: "Stall booking for exhibitors",
        body: "The contact page is built around one request: book your stall. Designers leave their details in a short form, and the phone numbers, email and office address are on the same page for anyone who would rather call.",
      },
      {
        heading: "Background for new exhibitors",
        body: "Separate pages cover the gallery, the team and the partner hotels. Together they help a designer decide whether a stall is worth it before getting in touch.",
      },
    ],
  },
  {
    slug: "buy-me-a-chai",
    name: "Buy Me a Chai",
    category: "Creator Payments",
    summary: "A page where fans can support Indian creators with UPI in two taps.",
    image: "/work/buy-me-a-chai.jpg",
    url: "https://bmacbydp.vercel.app/",
    status: "live",
    location: "India",
    industry: "Creator payments",
    platform: "Next.js",
    title: "Buy Me a Chai: UPI Web App",
    description:
      "How Buy Me a Chai lets fans support Indian creators by UPI, with fees shown before they pay and a page for every creator. Built by DesignPav on Next.js.",
    heading: "Buy Me a Chai: a web app for supporting creators by UPI",
    intro:
      "Buy Me a Chai gives Indian creators a simple page where fans can send them money. It's a full web app, with creator accounts, public pages and payments.",
    sections: [
      {
        heading: "Paying without an account",
        body: "A supporter picks one, three or five chais, or types an amount, and pays by UPI, card, net banking or wallet. They can also send a message that only the creator sees, or hide their name on the public page.",
      },
      {
        heading: "No surprises about fees",
        body: "The homepage works through a ₹100 payment line by line: the platform fee, the estimated processing cost and what the creator receives. Supporters can choose to cover the fees, and the extra amount is shown before they pay.",
      },
      {
        heading: "Built with checks in place",
        body: "Creators add their PAN and bank account, and every page is reviewed before it goes live. Visitors can report a page, and the refund policy, creator agreement and grievance officer are all linked from the footer.",
      },
    ],
  },
  {
    slug: "northlight-studio",
    name: "Northlight Studio",
    category: "Photography · Mumbai",
    summary: "Portfolio and booking site for a wedding, portrait and brand photography studio.",
    image: "/work/northlight-studio.jpg",
    url: "https://northlight-studio-blond.vercel.app/",
    status: "preview",
    location: "Mumbai, India",
    industry: "Photography",
    platform: "Next.js",
    title: "Northlight Studio: Photography Website",
    description:
      "A photography website with six portfolio galleries, published starting prices and an enquiry form that checks a date. Designed and built by DesignPav.",
    heading: "Northlight Studio: a photography website built around the booking",
    intro:
      "Northlight Studio is a website for a wedding, portrait and brand photographer in Mumbai. It shows the pictures first, then answers what couples ask next: how much, and are you free?",
    sections: [
      {
        heading: "Galleries by type of shoot",
        body: "Weddings, portraits, fashion, commercial, events and maternity each have their own gallery and service page. A bride and a product manager can both go straight to work like theirs.",
      },
      {
        heading: "Prices out in the open",
        body: "The pricing page lists wedding collections with a starting price and what's included, such as hours of coverage and number of images. Visitors can tell whether the studio suits their budget before they write.",
      },
      {
        heading: "Pages for local searches",
        body: "Wedding photography in Mumbai, Goa and Udaipur each has a separate page. A journal covers questions such as cost and shoot locations, which gives the site more ways to be found.",
      },
      {
        heading: "A form that starts with the date",
        body: "\"Check my date\" is a main button across the site. The form behind it asks for the type of shoot, the date, the place and a budget range, so the first reply can be a useful one.",
      },
    ],
  },
  {
    slug: "samarth-pg",
    name: "Samarth PG",
    category: "Accommodation · Pune",
    summary: "Booking-focused site for premium student and professional accommodation in Karve Nagar.",
    image: "/work/samarth-pg.jpg",
    url: "https://samarth-pg.vercel.app/",
    status: "preview",
    location: "Pune, India",
    industry: "Student accommodation",
    platform: "React",
    title: "Samarth PG: Accommodation Website",
    description:
      "A website for paying guest rooms in Karve Nagar, Pune, that answers students' and parents' questions before they visit. Designed and built by DesignPav.",
    heading: "Samarth PG: a website for student rooms in Pune",
    intro:
      "Samarth PG offers rooms for students and working professionals in Karve Nagar. The website is written for someone choosing a place to live in a city they may not know yet.",
    sections: [
      {
        heading: "Location first",
        body: "The opening lines name the area and say how close it is to Cummins College and BNCA. For a student comparing rooms, that is often the first question.",
      },
      {
        heading: "Answers for parents too",
        body: "Food, security, cleaning and Wi-Fi are all explained on the homepage. These are things a family is likely to ask about, so having them on the site can save both sides a call.",
      },
      {
        heading: "Two clear next steps",
        body: "Visitors can look at the room options or book a visit. The menu also leads to amenities, gallery, pricing and location, and a call button comes back at the end of the page.",
      },
    ],
  },
  {
    slug: "the-coriander-leaf",
    name: "The Coriander Leaf",
    category: "Restaurant · Pune",
    summary: "Fine-dining site for a Kothrud restaurant, with menu and table booking.",
    image: "/work/the-coriander-leaf.jpg",
    url: "https://the-coriander-leaf-eight.vercel.app/",
    status: "preview",
    location: "Pune, India",
    industry: "Restaurant",
    platform: "React",
    title: "The Coriander Leaf: Restaurant Website",
    description:
      "A restaurant website for Kothrud, Pune, with a priced menu, table booking and a guide to ordering by QR code. Designed and built by DesignPav.",
    heading: "The Coriander Leaf: a restaurant website that starts with the menu",
    intro:
      "The Coriander Leaf is a website for an Indian restaurant in Kothrud, Pune. It covers what diners look for first: what's on the menu, what it costs and how to get a table.",
    sections: [
      {
        heading: "A menu you can read",
        body: "Dishes are listed on the page with a short description and a price, grouped into starters, main course, beverages and desserts. Nobody has to open a PDF and pinch to zoom on a phone.",
      },
      {
        heading: "Booking within reach",
        body: "The first screen offers two buttons, book a table and view the menu, and both come back near the end. The address, opening hours and map link sit together for anyone already on the way.",
      },
      {
        heading: "Ordering from the table",
        body: "One section introduces ordering by QR code in three steps: scan the code, browse the menu and place the order. It explains the idea to guests before they sit down.",
      },
    ],
  },
  {
    slug: "orange-comedy-club",
    name: "Orange Comedy Club",
    category: "Concept · Entertainment",
    summary: "Website proposal for a Pune comedy club covering events, media and corporate shows.",
    image: "/work/orange-comedy-club.jpg",
    url: "https://orange-comedy-club.vercel.app/",
    status: "concept",
    location: "Pune, India",
    industry: "Live entertainment",
    platform: "React",
    title: "Orange Comedy Club: Website Concept",
    description:
      "A website concept for a Pune comedy club that brings show listings, video clips and corporate bookings into one page. Designed by DesignPav as a proposal.",
    heading: "Orange Comedy Club: a website concept for live comedy",
    intro:
      "This is a proposal for a comedy club in Pune. It explores how one page could serve ticket buyers, online fans and companies that want to hire a comedian.",
    sections: [
      {
        heading: "Loud on purpose",
        body: "Comedy clubs sell a night out, so the design uses oversized headlines instead of a polite corporate layout. The page is meant to feel like a show poster.",
      },
      {
        heading: "Shows you can scan",
        body: "Each listing puts the date, act, venue and time together with a ticket button. A short availability label shows how the page could encourage people to book early.",
      },
      {
        heading: "A second business on the same page",
        body: "Video clips give fans a reason to stay, while a separate section covers corporate shows, artist management and college festivals. The menu has its own link for corporate visitors, so they don't have to search through show listings.",
      },
    ],
  },
  {
    slug: "arcedo",
    name: "Arcedo",
    category: "Concept · Renewable Energy",
    summary: "Demo build for a solar EPC company, with region-specific homepages for India and the UAE.",
    image: "/work/arcedo.jpg",
    url: "https://arcedo-expansion.vercel.app/",
    status: "concept",
    location: "India and the UAE",
    industry: "Solar energy",
    platform: "Next.js",
    title: "Arcedo: Solar Website Concept",
    description:
      "A demo website for a solar company entering the UAE, with separate homepages for India and Dubai built from one design. Created by DesignPav on Next.js.",
    heading: "Arcedo: one website concept for two countries",
    intro:
      "This demo explores how a solar company in India could add a UAE homepage without running two separate websites.",
    sections: [
      {
        heading: "Choose a region",
        body: "The first screen offers India or Dubai. After that, a bar at the top shows which version is open and lets visitors switch to the other one.",
      },
      {
        heading: "Same structure, different message",
        body: "Both homepages share a layout and the same four services: solar, battery storage, green hydrogen and mobility. The headline, introduction and contact details change for each country, because an established business and a new arrival have different things to prove.",
      },
      {
        heading: "Ready for real content",
        body: "Image areas are marked with what should go in them, such as site or team photography. A client can approve the structure before anyone spends money on a shoot.",
      },
    ],
  },
];

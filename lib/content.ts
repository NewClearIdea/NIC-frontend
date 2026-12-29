// All page copy lives here so you can edit text without touching layout.

export const contact = {
  // Replace with real details before sharing
  email: "hello@newclearidea.ng",
  whatsapp: "https://wa.me/234XXXXXXXXXX",
};

export const bookingHref = "/#contact";

// Section links start with "/" so they also work from other pages
export const nav = [
  { label: "How it works", href: "/#how" },
  { label: "Services", href: "/#services" },
  { label: "Ideas", href: "/ideas" },
  { label: "Coverage", href: "/#coverage" },
  { label: "FAQ", href: "/#faq" },
];

export const services = {
  ideas: [
    {
      title: "Idea packs",
      body: "A short list of business ideas matched to your budget, your state and the skills you already have.",
    },
    {
      title: "Market check",
      body: "We test one idea against real demand, local competitors and start-up cost before you spend on it.",
    },
    {
      title: "Launch plan",
      body: "A plain plan with costs, suppliers, pricing and the first ninety days written out step by step.",
    },
  ],
  tech: [
    {
      title: "Websites",
      body: "Fast sites that tell customers what you sell and how to reach you. Built to work well on phones.",
    },
    {
      title: "Web apps",
      body: "Booking, ordering, payments and customer accounts, built around how your business already works.",
    },
    {
      title: "Business systems",
      body: "Inventory, staff, sales and reporting tools that replace notebooks and scattered spreadsheets.",
    },
    {
      title: "Support",
      body: "Hosting, fixes and updates after launch, so the system keeps running while you run the business.",
    },
  ],
};

export const process = [
  { n: "01", title: "First call", body: "We hear your budget, location and what you want from a business." },
  { n: "02", title: "Ideas", body: "You get a short list of ideas that fit. You pick one, or bring your own." },
  { n: "03", title: "Test", body: "We check demand, cost and competition in your area before anything is built." },
  { n: "04", title: "Build", body: "We set up the website, app or system the business needs on day one." },
  { n: "05", title: "Launch", body: "You open with a working system. We stay on for support if you want us." },
];

// Sample ideas for the marquee. Illustrative, not client work.
export const ideas = [
  { sector: "Agro", title: "Cold room sharing for tomato farmers" },
  { sector: "Logistics", title: "Same-day parcel runs between campus towns" },
  { sector: "Food", title: "Office lunch subscriptions with weekly menus" },
  { sector: "Retail", title: "Phone accessory kiosks with stock tracking" },
  { sector: "Services", title: "Booking app for barbers and salons" },
  { sector: "Education", title: "WAEC prep classes with online practice tests" },
  { sector: "Health", title: "Pharmacy delivery for estates" },
  { sector: "Energy", title: "Solar panel cleaning and inverter checks" },
  { sector: "Property", title: "Short-let management for absent owners" },
  { sector: "Fashion", title: "Made-to-measure tailoring with online orders" },
];

export const states = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe", "Imo",
  "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa",
  "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba",
  "Yobe", "Zamfara",
];

export const faq = [
  {
    q: "Does it matter where I am based?",
    a: "No. We work with founders in every state and the FCT. Calls and reviews happen online, and ideas are tested against the market where you plan to operate.",
  },
  {
    q: "Can I bring my own idea?",
    a: "Yes. We can skip the idea stage, test what you have, and move straight to building if it holds up.",
  },
  {
    q: "Do you only build for businesses you helped start?",
    a: "No. Any company can hire us for a website, web app or business system.",
  },
  {
    q: "Who owns the code and the idea?",
    a: "You do. Once the work is paid for, the idea, the code and the accounts are yours.",
  },
  {
    q: "How long does a build take?",
    a: "A website usually takes one to two weeks. Apps and systems depend on scope, and we agree a timeline before starting.",
  },
];

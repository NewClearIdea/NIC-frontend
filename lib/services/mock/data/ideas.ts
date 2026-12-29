import { states } from "@/lib/content";
import type { IdeaPreview } from "../../types";

// SAMPLE CONTENT. Every figure here is a placeholder, not research. Newest first.

const naira = (n: number) => n * 100;

const sectionTitles = ["Overview", "Start-up costs", "Suppliers", "Pricing", "First 90 days", "Risks"];

type Sample = Omit<IdeaPreview, "id" | "sectionTitles" | "budgetMinKobo" | "budgetMaxKobo" | "priceKobo"> & {
  budget: [number, number];
  price: number;
};

const samples: Sample[] = [
  {
    slug: "salon-booking-app",
    title: "Booking app for barbers and salons",
    summary: "Help salons fill quiet hours and cut waiting time with simple online booking.",
    category: "Services",
    problem:
      "Customers wait in line or leave when a salon is full. Owners take bookings by phone and lose track of them.",
    suitedTo: ["People who can sell in person to local shops", "Founders happy to run a small software service"],
    budget: [600_000, 1_800_000],
    price: 25_000,
    states: ["Lagos", "FCT", "Rivers", "Oyo", "Enugu", "Kaduna"],
    lastCheckedAt: "2026-12-01",
    slotsPerState: 5,
  },
  {
    slug: "tomato-cold-room-sharing",
    title: "Cold room sharing for tomato farmers",
    summary: "Rent out cold storage by the crate so farmers can sell later and waste less.",
    category: "Agro",
    problem:
      "Fresh tomatoes spoil quickly after harvest. Small farmers often sell at once because they have nowhere cool to keep them.",
    suitedTo: ["People with links to farming groups", "Founders who can manage a site and a small team"],
    budget: [4_000_000, 12_000_000],
    price: 40_000,
    states: ["Kano", "Kaduna", "Katsina", "Jigawa", "Plateau", "Gombe"],
    lastCheckedAt: "2026-11-24",
    slotsPerState: 3,
  },
  {
    slug: "office-lunch-subscriptions",
    title: "Office lunch subscriptions with weekly menus",
    summary: "Deliver planned weekday lunches to small offices on a weekly plan.",
    category: "Food",
    problem: "Office workers spend time and money finding lunch each day. Small offices rarely have a canteen.",
    suitedTo: ["Cooks who want steady weekday orders", "Organised people who can plan menus and delivery"],
    budget: [350_000, 1_200_000],
    price: 15_000,
    states,
    lastCheckedAt: "2026-11-18",
    slotsPerState: null,
  },
  {
    slug: "campus-parcel-runs",
    title: "Same-day parcel runs between campus towns",
    summary: "Move small parcels between nearby campus towns on fixed daily trips.",
    category: "Logistics",
    problem: "Students and small sellers need to send items to nearby towns, but single trips cost too much.",
    suitedTo: ["People who know campus communities", "Founders with access to a vehicle or riders"],
    budget: [900_000, 3_500_000],
    price: 20_000,
    states: ["Oyo", "Osun", "Ogun", "Kwara", "Enugu", "Anambra", "Edo"],
    lastCheckedAt: "2026-11-10",
    slotsPerState: 4,
  },
  {
    slug: "phone-accessory-kiosks",
    title: "Phone accessory kiosks with stock tracking",
    summary: "Run small kiosks that know what sells and never run out of it.",
    category: "Retail",
    problem: "Accessory sellers often guess what to restock. Money sits in slow items while popular ones run out.",
    suitedTo: ["Traders ready to run more than one spot", "People who are careful with stock and cash"],
    budget: [400_000, 1_500_000],
    price: 12_000,
    states,
    lastCheckedAt: "2026-11-03",
    slotsPerState: null,
  },
  {
    slug: "waec-prep-classes",
    title: "WAEC prep classes with online practice tests",
    summary: "Teach small groups in person and let them practise online between classes.",
    category: "Education",
    problem: "Many students prepare with crowded lessons and little feedback on where they are weak.",
    suitedTo: ["Teachers and graduate tutors", "People with access to a classroom at weekends"],
    budget: [250_000, 900_000],
    price: 12_000,
    states,
    lastCheckedAt: "2026-10-27",
    slotsPerState: null,
  },
  {
    slug: "estate-pharmacy-delivery",
    title: "Pharmacy delivery for estates",
    summary: "Partner with licensed pharmacies to deliver orders inside housing estates.",
    category: "Health",
    problem: "Residents who are ill, busy or older may struggle to get to a pharmacy when they need one.",
    suitedTo: ["Pharmacists or people who can partner with one", "Founders who can follow health rules closely"],
    budget: [700_000, 2_500_000],
    price: 22_000,
    states: ["Lagos", "FCT", "Rivers", "Ogun", "Delta"],
    lastCheckedAt: "2026-10-20",
    slotsPerState: 4,
  },
  {
    slug: "solar-cleaning-inverter-checks",
    title: "Solar panel cleaning and inverter checks",
    summary: "Offer planned cleaning and basic checks to homes and shops with solar power.",
    category: "Energy",
    problem: "Dust lowers what solar panels produce, and many owners only call for help after a fault.",
    suitedTo: ["Electricians and solar installers", "People who can work safely at height with training"],
    budget: [300_000, 1_100_000],
    price: 18_000,
    states,
    lastCheckedAt: "2026-10-12",
    slotsPerState: null,
  },
  {
    slug: "short-let-management",
    title: "Short-let management for absent owners",
    summary: "Look after bookings, cleaning and guests for owners who live elsewhere.",
    category: "Property",
    problem: "Owners who live in another city or country cannot check guests in or keep a flat ready.",
    suitedTo: ["People with hospitality or property experience", "Founders who can respond at odd hours"],
    budget: [500_000, 2_200_000],
    price: 28_000,
    states: ["Lagos", "FCT", "Rivers", "Oyo", "Akwa Ibom", "Cross River"],
    lastCheckedAt: "2026-10-05",
    slotsPerState: 5,
  },
  {
    slug: "made-to-measure-tailoring",
    title: "Made-to-measure tailoring with online orders",
    summary: "Take measurements once, then let customers reorder clothes online.",
    category: "Fashion",
    problem: "Customers visit a tailor many times for one outfit, and measurements are often lost.",
    suitedTo: ["Tailors who want repeat customers", "Fashion founders who can manage a small workshop"],
    budget: [450_000, 1_600_000],
    price: 15_000,
    states,
    lastCheckedAt: "2026-09-28",
    slotsPerState: null,
  },
];

export const ideas: IdeaPreview[] = samples.map(({ budget, price, ...idea }, i) => ({
  ...idea,
  id: `idea-${String(i + 1).padStart(2, "0")}`,
  budgetMinKobo: naira(budget[0]),
  budgetMaxKobo: naira(budget[1]),
  priceKobo: naira(price),
  sectionTitles,
}));

import type { PackSections } from "../../types";

// SAMPLE CONTENT. Figures are placeholders and suppliers are types of business, not real companies.

const naira = (n: number) => n * 100;
const cost = (item: string, low: number, high: number, note: string) => ({
  item,
  lowKobo: naira(low),
  highKobo: naira(high),
  note,
});
const offer = (name: string, price: number, note: string) => ({ offer: name, priceKobo: naira(price), note });

export const emptySections: PackSections = {
  overview: [],
  startupCosts: [],
  suppliers: [],
  pricing: [],
  first90Days: [],
  risks: [],
};

export const packs: Record<string, PackSections> = {
  "salon-booking-app": {
    overview: [
      "You offer barbers and salons a simple booking page and a daily list of appointments. Customers pick a service and a time on their phone.",
      "Salons pay a monthly fee. Start in one area so you can visit owners, train staff and fix problems in person.",
      "Begin with booking and reminders only. Add payments and staff rotas once salons use the basic service every week.",
    ],
    startupCosts: [
      cost("Booking site and admin tools", 350_000, 1_000_000, "First version with one salon type"),
      cost("Business registration", 30_000, 80_000, "Confirm current fees before you apply"),
      cost("Hosting, domain and messages", 40_000, 120_000, "First three months"),
      cost("Sales visits and transport", 80_000, 250_000, "One launch area"),
      cost("Printed booking cards", 30_000, 100_000, "Counter cards with a scan code"),
      cost("Reserve", 70_000, 250_000, "For changes and slow months"),
    ],
    suppliers: [
      {
        type: "Sample supplier A: message provider",
        whereToLook: "Compare providers that send SMS and WhatsApp messages in Nigeria.",
        whatToAsk: "Ask for the price per message, delivery reports and any set-up fee.",
      },
      {
        type: "Sample supplier B: local printer",
        whereToLook: "Visit print shops near your launch area.",
        whatToAsk: "Ask for a sample card, the smallest order and the reprint time.",
      },
      {
        type: "Sample supplier C: payment provider",
        whereToLook: "Compare licensed providers once salons ask for deposits.",
        whatToAsk: "Ask about fees, payout times and how refunds work.",
      },
    ],
    pricing: [
      offer("Single chair", 5_000, "Per month, for one barber or stylist"),
      offer("Small salon", 12_000, "Per month, up to five staff"),
      offer("Set-up visit", 10_000, "One time, includes staff training"),
    ],
    first90Days: [
      {
        period: "Days 1 to 30",
        tasks: [
          "Visit 30 salons and ask how they take bookings now.",
          "Choose one area and one type of salon.",
          "Agree a free trial with five owners.",
          "Set up the first version of the booking page.",
        ],
      },
      {
        period: "Days 31 to 60",
        tasks: [
          "Train staff at each trial salon.",
          "Check bookings with owners every week.",
          "Fix the three problems owners mention most.",
        ],
      },
      {
        period: "Days 61 to 90",
        tasks: [
          "Move trial salons to a paid plan.",
          "Ask each happy owner to introduce you to another.",
          "Compare income with costs before you add a second area.",
        ],
      },
    ],
    risks: [
      {
        risk: "Owners stop using it after a few weeks.",
        response: "Visit weekly at first and keep the daily list easy to read on a small phone.",
      },
      {
        risk: "Customers book and do not arrive.",
        response: "Send reminders. Test a small deposit only if the salon agrees.",
      },
      {
        risk: "Customer details are not handled properly.",
        response: "Collect only what you need and get advice on Nigerian data protection rules.",
      },
    ],
  },

  "tomato-cold-room-sharing": {
    overview: [
      "You run a shared cold room near a farm cluster or market. Farmers and traders pay for each crate, each day.",
      "The business depends on location, steady power and trust. Agree interest with farming groups before you buy equipment.",
      "Start with one small unit. Keep clear records of every crate that comes in and goes out.",
    ],
    startupCosts: [
      cost("Small cold room unit", 2_200_000, 6_500_000, "Size and power source change this most"),
      cost("Power and backup", 900_000, 3_000_000, "Get a load check before you choose"),
      cost("Site preparation", 300_000, 900_000, "Floor, shade, drainage and security"),
      cost("Reusable crates", 200_000, 600_000, "Start small and add more with demand"),
      cost("Permits and registration", 80_000, 250_000, "Confirm with local offices"),
      cost("Reserve", 320_000, 750_000, "Repairs and early running costs"),
    ],
    suppliers: [
      {
        type: "Sample supplier A: cold room installer",
        whereToLook: "Ask food processors and hotels who services their units.",
        whatToAsk: "Ask for a site visit, warranty terms and how quickly they repair faults.",
      },
      {
        type: "Sample supplier B: solar installer",
        whereToLook: "Compare at least three installers with working sites you can visit.",
        whatToAsk: "Ask for a load calculation and written battery warranty terms.",
      },
      {
        type: "Sample supplier C: crate maker",
        whereToLook: "Check plastics dealers in large produce markets.",
        whatToAsk: "Ask about food safety, stacking strength and bulk prices.",
      },
    ],
    pricing: [
      offer("Daily storage", 300, "Per crate, per day"),
      offer("Weekly storage", 1_700, "Per crate, for seven days"),
      offer("Reserved space", 60_000, "Per month, for a fixed block of 50 crates"),
    ],
    first90Days: [
      {
        period: "Days 1 to 30",
        tasks: [
          "Meet farming groups and market leaders.",
          "Record how many crates they would store in a normal week.",
          "Compare three sites for access, power and safety.",
          "Get written quotes for the unit and its power supply.",
        ],
      },
      {
        period: "Days 31 to 60",
        tasks: [
          "Secure the site and permits.",
          "Install and test the unit before accepting produce.",
          "Train two people to record crates and check temperature.",
        ],
      },
      {
        period: "Days 61 to 90",
        tasks: [
          "Open to a small first group of farmers.",
          "Track use, spoilage and power cost every day.",
          "Adjust prices once you know the real running cost.",
        ],
      },
    ],
    risks: [
      {
        risk: "Power fails and produce spoils.",
        response: "Install backup, log temperature and agree in writing who covers losses.",
      },
      {
        risk: "The room is empty outside the main harvest.",
        response: "Speak to sellers of other produce early. Check which items can safely share a room.",
      },
      {
        risk: "Farmers do not trust a new service.",
        response: "Work through known farming groups and give a receipt for every crate.",
      },
    ],
  },

  "office-lunch-subscriptions": {
    overview: [
      "You cook and deliver weekday lunches to small offices. Teams choose from a short menu and pay by the week.",
      "Weekly orders help you buy the right amount of food. A short menu keeps cooking quick and waste low.",
      "Start with offices close to each other so one rider can finish every delivery before lunch.",
    ],
    startupCosts: [
      cost("Cooking equipment", 120_000, 450_000, "Lower if you already have a kitchen"),
      cost("Containers and packaging", 40_000, 130_000, "First month"),
      cost("Food stock", 70_000, 220_000, "First two weeks"),
      cost("Delivery", 50_000, 160_000, "Rider fees for the first month"),
      cost("Permits and health checks", 30_000, 90_000, "Confirm local rules"),
      cost("Reserve", 40_000, 150_000, "Price changes and lost orders"),
    ],
    suppliers: [
      {
        type: "Sample supplier A: market food seller",
        whereToLook: "Compare prices at two large markets on the same day.",
        whatToAsk: "Ask about weekly prices, delivery and what happens when goods are poor.",
      },
      {
        type: "Sample supplier B: packaging dealer",
        whereToLook: "Visit packaging sections in wholesale markets.",
        whatToAsk: "Ask for samples and test them with hot, oily and wet food.",
      },
      {
        type: "Sample supplier C: delivery rider",
        whereToLook: "Ask nearby restaurants and rider groups.",
        whatToAsk: "Ask about fixed weekday times, a backup rider and food handling.",
      },
    ],
    pricing: [
      offer("Single lunch", 3_500, "Trial order for one person"),
      offer("Weekly plan", 16_000, "Five weekday lunches for one person"),
      offer("Office plan", 150_000, "Per week, for ten people"),
    ],
    first90Days: [
      {
        period: "Days 1 to 30",
        tasks: [
          "Ask 20 nearby offices what they eat and what they pay.",
          "Test six meals and work out the full cost of each.",
          "Check food safety rules and complete health checks.",
          "Run a one week trial with two offices.",
        ],
      },
      {
        period: "Days 31 to 60",
        tasks: [
          "Launch a weekly menu with a clear order deadline.",
          "Measure delivery time and food waste each day.",
          "Drop meals that travel badly or cost too much.",
        ],
      },
      {
        period: "Days 61 to 90",
        tasks: [
          "Offer the office plan to teams that order often.",
          "Train a second cook or assistant.",
          "Review prices against real food costs.",
        ],
      },
    ],
    risks: [
      {
        risk: "Food prices rise after customers pay.",
        response: "Sell one week at a time and keep one flexible meal on the menu.",
      },
      {
        risk: "Lunch arrives late.",
        response: "Limit the delivery area and keep a backup rider.",
      },
      {
        risk: "Food makes a customer ill.",
        response: "Keep hot food hot, record cooking times and stop deliveries if something is wrong.",
      },
    ],
  },
};

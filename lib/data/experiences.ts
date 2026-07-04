export type Experience = {
  id: string;
  title: string;
  hours?: string;
  price?: string;
  description: string;
  details: string[];
};

export const experiences: Experience[] = [
  {
    id: "prawning",
    title: "Prawning & Fishing",
    hours: "Mon–Thu 2:00 PM–1:00 AM · Fri–Sun 12:00 PM–1:00 AM",
    price: "Pricing varies by prawn type and session duration",
    description:
      "Cast a line into our live prawn and fish ponds, catch your own prawns, and have them cooked exactly how you like at our kitchen.",
    details: [
      "Rods and bait provided at the pond",
      "Catch-and-cook: your catch can be grilled, steamed, or added to your steamboat",
      "Great for groups, dates, and after-work unwinding",
    ],
  },
  {
    id: "petting-zoo",
    title: "Petting Zoo",
    hours: "Fri–Sun 11:00 AM–7:00 PM",
    description:
      "Rabbits, ducks, and other farm animals roam our petting zoo — a favourite for little ones and families.",
    details: [
      "Safe, supervised animal interaction area",
      "Best paired with a farm tour or weekend lunch",
      "Open weekends only",
    ],
  },
  {
    id: "farm-tour",
    title: "Farm Tour & Veggie Harvest",
    price: "RM 25 per pax",
    description:
      "Tour our aquaponic setup and harvest your own pesticide-free vegetables straight from the farm beds.",
    details: [
      "See how our fish and vegetables grow in a closed-loop system",
      "Harvest kailan, siew bak choy, sweet potato leaves, and kangkong",
      "Pick-your-own also available à la carte: RM 12 per harvest or RM 3 per bundle at the restaurant",
    ],
  },
  {
    id: "events",
    title: "Events & Corporate",
    description:
      "Our farm and dining space host corporate team-building days, birthday parties, and private functions.",
    details: [
      "Flexible packages for groups of all sizes",
      "Farm activities can be built into team-building agendas",
      "Contact us directly for capacity and pricing",
    ],
  },
  {
    id: "batting-cage",
    title: "Baseball Batting Cage",
    description:
      "An on-site recreational batting cage — a fun extra for groups and families waiting on their steamboat.",
    details: [
      "Casual, walk-up activity",
      "Great for kids and teens",
      "Available during restaurant hours",
    ],
  },
];

import { Ticket, Users, Dog, Mountain } from 'lucide-react';

export interface TicketPrice {
  label: string;
  price: number;
}

export interface TicketProduct {
  id: string;
  name: string;
  category: "Daily" | "Multi-Day" | "Season Pass";
  prices: TicketPrice[];
  description: string;
  includes: string[];
  highlight?: string;
  icon?: any;
}

export const TICKET_PRODUCTS: TicketProduct[] = [
  // Daily
  {
    id: "daily-trail",
    name: "Daily Trail Ticket",
    category: "Daily",
    prices: [
      { label: "Adult (13-64)", price: 30 },
      { label: "Senior (65+)", price: 25 },
      { label: "Children (12 & under)", price: 25 },
    ],
    description: "Full day access to groomed trails at one location of your choice—either SSTC or Haymaker. Perfect for visitors and locals who want a world-class Nordic experience for a day.",
    includes: ["Full day access to groomed trails", "Valid at one location (SSTC or Haymaker)", "Parking included", "Access to warming huts"],
    icon: Ticket
  },
  // Multi-Day
  {
    id: "3-day-pass",
    name: "3-Day Pass",
    category: "Multi-Day",
    prices: [
      { label: "Adult", price: 84 },
      { label: "Youth/Senior", price: 66 },
    ],
    description: "Punch card valid at both locations. Do not need to be used consecutively.",
    includes: ["3 days of access", "Valid at both locations", "Non-consecutive use allowed"],
    icon: Ticket
  },
  {
    id: "6-day-pass",
    name: "6-Day Pass",
    category: "Multi-Day",
    prices: [
      { label: "Adult", price: 156 },
      { label: "Youth/Senior", price: 120 },
    ],
    description: "Punch card valid at both locations. Do not need to be used consecutively.",
    includes: ["6 days of access", "Valid at both locations", "Non-consecutive use allowed"],
    highlight: "Popular",
    icon: Ticket
  },
  {
    id: "10-day-pass",
    name: "10-Day Pass",
    category: "Multi-Day",
    prices: [
      { label: "Adult", price: 250 },
      { label: "Youth/Senior", price: 200 },
    ],
    description: "Shareable punch card! Transferable between friends & family.",
    includes: ["10 days of access", "Valid at both locations", "Transferable/Shareable"],
    icon: Users
  },
  // Season
  {
    id: "premier-valley-pass",
    name: "Premier Valley Pass",
    category: "Season Pass",
    prices: [
      { label: "Adult", price: 1050 },
      { label: "Youth", price: 335 },
    ],
    description: "Unlimited access to 4 locations: SSTC, Haymaker, Catamount, and Howelsen Hill.",
    includes: ["Unlimited access to 4 centers", "Valid for cross country & snowshoeing", "Season long access"],
    highlight: "Ultimate Access",
    icon: Mountain
  },
  {
    id: "haymaker-dog",
    name: "Haymaker Dog Pass",
    category: "Season Pass",
    prices: [
      { label: "Dog", price: 60 },
    ],
    description: "A season pass for your pup at Haymaker. Strict dog rules apply.",
    includes: ["Season access for 1 dog", "Valid at Haymaker only", "Leash rules apply"],
    icon: Dog
  }
];

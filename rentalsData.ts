import { Snowflake, Footprints, Baby } from 'lucide-react';

export interface RentalPrice {
  label: string;
  price: number;
}

export interface RentalProduct {
  id: string;
  name: string;
  type: 'daily' | 'seasonal';
  prices: RentalPrice[];
  description: string;
  includes: string[];
  highlight?: string;
  icon?: any;
}

export const RENTAL_PRODUCTS: RentalProduct[] = [
  // Daily Rentals
  {
    id: "daily-classic",
    name: "Classic Ski Package",
    type: "daily",
    prices: [
      { label: "Adult", price: 30 },
      { label: "Children (12 and under)", price: 25 },
    ],
    description: "Complete traditional cross-country skiing setup. Perfect for beginners and those who prefer the classic diagonal stride technique. The package includes properly fitted skis, boots, and poles.",
    includes: ["Classic cross-country skis", "Comfortable classic boots", "Poles", "Equipment fitting", "Trail map included"],
    highlight: "Most Popular"
  },
  {
    id: "daily-skate",
    name: "Skate Ski Package",
    type: "daily",
    prices: [
      { label: "Adult", price: 30 },
      { label: "Children (12 and under)", price: 25 },
    ],
    description: "Complete skate ski set up. Ideal for those looking for a faster paced skiing experience on groomed trails.",
    includes: ["Skate skis", "Comfortable boots", "Poles", "Equipment fitting", "Trail map included"],
  },
  {
    id: "daily-snowshoe",
    name: "Snowshoe Package",
    type: "daily",
    prices: [
      { label: "Adult", price: 30 },
      { label: "Children (12 and under)", price: 25 },
    ],
    description: "Complete snowshoe set up. Explore the trails at your own pace.",
    includes: ["Eva Foam snowshoes", "Poles", "Trail map included"],
    icon: Footprints
  },
  {
    id: "daily-sled",
    name: "Polk Sled Rental",
    type: "daily",
    prices: [
      { label: "Adult", price: 20 },
    ],
    description: "Kids sled- wraps around adults waist! Perfect for pulling little ones along the trails.",
    includes: ["Kids sled", "Waist harness"],
    icon: Baby
  },

  // Seasonal Rentals
  {
    id: "seasonal-classic",
    name: "Seasonal Classic Package",
    type: "seasonal",
    prices: [
      { label: "Elementary ages", price: 140 },
      { label: "NRCCS Student", price: 130 },
      { label: "Middle/High School", price: 250 },
    ],
    description: "Complete traditional cross-country skiing setup you can use all season. Ideal for beginners and skiers who prefer the classic diagonal stride technique.",
    includes: ["Classic skis", "Comfortable boots", "Poles", "Equipment fitting", "Trail map included"],
    highlight: "Great for Students"
  },
  {
    id: "seasonal-skate",
    name: "Seasonal Skate Package",
    type: "seasonal",
    prices: [
      { label: "Adult", price: 300 },
      { label: "Elementary ages", price: 170 },
      { label: "Middle/High School", price: 250 },
    ],
    description: "Complete skate ski set up you can use all season. Perfect for those looking to master the skating technique.",
    includes: ["Skate skis", "Comfortable boots", "Poles", "Equipment fitting"],
  },
  {
    id: "seasonal-touring",
    name: "Seasonal Touring Package",
    type: "seasonal",
    prices: [
      { label: "Adult", price: 250 },
    ],
    description: "Complete touring skiing setup you can use all season. Wider skis for better stability.",
    includes: ["Touring skis", "Comfortable boots", "Poles", "Equipment fitting"],
  },
  {
    id: "seasonal-combo-2-boots",
    name: "Skate & Classic Combo (2 Boots)",
    type: "seasonal",
    prices: [
      { label: "Middle/High School", price: 320 },
    ],
    description: "The ultimate package for the multi-disciplinary skier. Includes specific boots for each discipline.",
    includes: ["Skate skis", "Classic skis", "Skate boots", "Classic boots", "Poles"],
  },
  {
    id: "seasonal-combo-1-boot",
    name: "Skate & Classic Combo (1 Boot)",
    type: "seasonal",
    prices: [
      { label: "Middle/High School", price: 300 },
    ],
    description: "Efficient combo package using Combi boots suitable for both techniques.",
    includes: ["Skate skis", "Classic skis", "Combi boots", "Poles"],
  }
];

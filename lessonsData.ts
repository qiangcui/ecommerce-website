import { User, Users, Check } from 'lucide-react';

export interface LessonPrice {
  label: string;
  price: number;
}

export interface LessonProduct {
  id: string;
  name: string;
  location: 'SSTC' | 'Haymaker';
  type: 'Private' | 'Semi-Private' | 'Group';
  discipline: 'Classic' | 'Skate';
  prices: LessonPrice[];
  description: string;
  includes: string[];
  icon?: any;
}

export const LESSON_PRODUCTS: LessonProduct[] = [
  {
    id: "private-classic-sstc",
    name: "Private Classic Lesson",
    location: "SSTC",
    type: "Private",
    discipline: "Classic",
    prices: [
      { label: "1 Person", price: 130 }
    ],
    description: "Individual classic skiing instruction focused on proper technique. We will begin with an assessment of your current abilities and discuss your objectives.",
    includes: ["Professional instruction", "Trail pass for the day", "Personalized technique assessment", "1 hour 15 min long lesson"],
    icon: User
  },
  {
    id: "semi-private-classic-sstc",
    name: "Semi-private Classic Lesson",
    location: "SSTC",
    type: "Semi-Private",
    discipline: "Classic",
    prices: [
      { label: "2 People", price: 215 }
    ],
    description: "Small group (2) classic skiing instruction focused on proper technique. Enjoy this lesson with one other person!",
    includes: ["Traditional Classic technique", "Classic stride focus", "Hill climbing strategies", "Personalized feedback"],
    icon: Users
  },
  {
    id: "group-classic-sstc",
    name: "Group Classic Lesson",
    location: "SSTC",
    type: "Group",
    discipline: "Classic",
    prices: [
      { label: "Per Person", price: 80 }
    ],
    description: "Classic skiing instruction in a group setting. You will be joining others you may not know.",
    includes: ["Traditional Classic technique", "Classic stride focus", "Hill climbing strategies", "Social learning environment"],
    icon: Users
  },
  {
    id: "private-skate-haymaker",
    name: "Private Skate Lesson",
    location: "Haymaker",
    type: "Private",
    discipline: "Skate",
    prices: [
      { label: "1 Person", price: 130 }
    ],
    description: "Individual skate skiing instruction focused on proper technique. Basic skate technique, stride focus, and proper pole usage.",
    includes: ["Professional instruction", "Trail pass for the day", "Personalized technique assessment", "1 hour 15 min long lesson"],
    icon: User
  },
   {
    id: "semi-private-skate-haymaker",
    name: "Semi-private Skate Lesson",
    location: "Haymaker",
    type: "Semi-Private",
    discipline: "Skate",
    prices: [
      { label: "2 People", price: 215 }
    ],
    description: "Small group (2) skate skiing instruction. Perfect for couples or friends learning together.",
    includes: ["Basic Skate technique", "Skate stride focus", "Hill climbing strategies", "Personalized feedback"],
    icon: Users
  }
];

import shallataWrap from "@/assets/food/shallata-wrap.jpg";
import chickenWrap from "@/assets/food/chicken-wrap.jpg";
import sausageFries from "@/assets/food/sausage-fries.jpg";
import tboneFries from "@/assets/food/tbone-fries.jpg";
import fishFries from "@/assets/food/fish-fries.jpg";
import nshimaChickenStew from "@/assets/food/nshima-chicken-stew.jpg";
import nshimaGrilledChicken from "@/assets/food/nshima-grilled-chicken.jpg";
import nshimaVillageChicken from "@/assets/food/nshima-village-chicken.jpg";
import nshimaFish from "@/assets/food/nshima-fish.png";
import nshimaBeef from "@/assets/food/nshima-beef.png";
import nshimaKapenta from "@/assets/food/nshima-kapenta.png";
import kapentaPlate from "@/assets/food/kapenta-plate.png";

export type Category = "Local Meals" | "Quick Bites" | "Specials" | "Drinks" | "Extras";

export type Variant = { label: string; price: number };

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  category: Category;
  image?: string;
  variants: Variant[];
  featured?: boolean;
};

export const MENU: MenuItem[] = [
  // LOCAL MEALS — Nshima
  {
    id: "nshima-tbone",
    name: "Nshima with T-Bone",
    description: "Char-grilled T-bone steak served with fresh nshima.",
    category: "Local Meals",
    image: tboneFries,
    variants: [{ label: "Small", price: 60 }, { label: "Big", price: 90 }],
    featured: true,
  },
  {
    id: "nshima-fish",
    name: "Nshima with Fish",
    description: "Pan-fried bream with nshima and relish.",
    category: "Local Meals",
    image: nshimaFish,
    variants: [{ label: "Half Fish", price: 60 }, { label: "Full", price: 90 }],
  },
  {
    id: "nshima-beef",
    name: "Nshima with Beef",
    description: "Tender beef stew with hot nshima.",
    category: "Local Meals",
    image: nshimaBeef,
    variants: [{ label: "1 Piece", price: 35 }, { label: "2 Pieces", price: 80 }],
  },
  {
    id: "nshima-grilled-chicken",
    name: "Nshima with Grilled Chicken",
    description: "Smoky grilled chicken with nshima and greens.",
    category: "Local Meals",
    image: nshimaGrilledChicken,
    variants: [{ label: "Plate", price: 40 }],
    featured: true,
  },
  {
    id: "nshima-chicken-stew",
    name: "Nshima with Chicken Stew",
    description: "Slow-cooked chicken stew over nshima.",
    category: "Local Meals",
    image: nshimaChickenStew,
    variants: [{ label: "Plate", price: 40 }],
  },
  {
    id: "nshima-village",
    name: "Nshima with Village Chicken",
    description: "Traditional free-range village chicken.",
    category: "Local Meals",
    image: nshimaVillageChicken,
    variants: [{ label: "Plate", price: 60 }],
  },
  {
    id: "nshima-kapenta",
    name: "Nshima with Kapenta",
    description: "Crispy kapenta served with nshima.",
    category: "Local Meals",
    image: nshimaKapenta,
    variants: [{ label: "Plate", price: 40 }],
  },
  {
    id: "nshima-trotters",
    name: "Nshima with Trotters",
    description: "Slow-braised trotters and nshima.",
    category: "Local Meals",
    variants: [{ label: "1 Piece", price: 35 }],
  },
  {
    id: "nshima-dryfish",
    name: "Nshima with Boiled Dry Fish",
    description: "Traditional boiled dry fish with nshima.",
    category: "Local Meals",
    image: kapentaPlate,
    variants: [{ label: "Plate", price: 80 }],
  },
  {
    id: "nshima-beans",
    name: "Nshima with Beans",
    description: "Hearty beans served with nshima.",
    category: "Local Meals",
    variants: [{ label: "Plate", price: 25 }],
  },
  {
    id: "nshima-plain",
    name: "Plain Nshima",
    description: "Freshly cooked nshima.",
    category: "Local Meals",
    variants: [{ label: "Plate", price: 15 }],
  },

  // SPECIALS — Premium plates
  {
    id: "tbone-fries",
    name: "T-Bone & Fries",
    description: "Grilled T-bone steak with seasoned fries and slaw.",
    category: "Specials",
    image: tboneFries,
    variants: [{ label: "Plate", price: 165 }],
    featured: true,
  },
  {
    id: "fish-fries",
    name: "Fish & Chips",
    description: "Whole grilled fish, golden fries and salad.",
    category: "Specials",
    image: fishFries,
    variants: [{ label: "Plate", price: 175 }],
  },
  {
    id: "chicken-chips",
    name: "Chicken & Chips",
    description: "Crispy chicken pieces with chips.",
    category: "Specials",
    image: nshimaGrilledChicken,
    variants: [{ label: "1 Piece", price: 65 }, { label: "3 Pieces", price: 155 }],
  },

  // QUICK BITES
  {
    id: "shallata-wrap-fries",
    name: "Shallata Wrap & Fries",
    description: "Shawarma-style wrap with fresh salad and crispy fries.",
    category: "Quick Bites",
    image: shallataWrap,
    variants: [{ label: "With Fries", price: 75 }],
    featured: true,
  },
  {
    id: "shallata",
    name: "Shallata Wrap",
    description: "Soft tortilla wrap loaded with grilled filling and salad.",
    category: "Quick Bites",
    image: chickenWrap,
    variants: [{ label: "Small", price: 45 }, { label: "Big", price: 70 }],
  },
  {
    id: "sausage-chips",
    name: "Sausage & Chips",
    description: "Juicy sausage with seasoned chips.",
    category: "Quick Bites",
    image: sausageFries,
    variants: [{ label: "1 Sausage", price: 45 }, { label: "2 Sausages", price: 90 }],
  },
  {
    id: "plain-fries",
    name: "Plain Fries",
    description: "Golden, crispy fries.",
    category: "Quick Bites",
    image: sausageFries,
    variants: [{ label: "Portion", price: 25 }],
  },

  // DRINKS
  { id: "coke-bottle", name: "Coca-Cola (Bottle)", description: "Chilled glass bottle.", category: "Drinks", variants: [{ label: "Bottle", price: 10 }] },
  { id: "coke-disp", name: "Coca-Cola (Disposable)", description: "Take-away bottle.", category: "Drinks", variants: [{ label: "500ml", price: 15 }] },
  { id: "fanta-bottle", name: "Fanta (Bottle)", description: "Chilled glass bottle.", category: "Drinks", variants: [{ label: "Bottle", price: 10 }] },
  { id: "fanta-disp", name: "Fanta (Disposable)", description: "Take-away bottle.", category: "Drinks", variants: [{ label: "500ml", price: 15 }] },
  { id: "minute-maid", name: "Minute Maid", description: "Refreshing fruit juice.", category: "Drinks", variants: [{ label: "Bottle", price: 20 }] },
  { id: "brothers-apple", name: "Brothers Apple", description: "Crisp apple drink.", category: "Drinks", variants: [{ label: "Bottle", price: 10 }] },
  { id: "fruitican", name: "Fruitican", description: "Tropical fruit blend.", category: "Drinks", variants: [{ label: "Bottle", price: 15 }] },
  { id: "water", name: "Bottled Water", description: "Pure still water.", category: "Drinks", variants: [{ label: "500ml", price: 10 }] },

  // EXTRAS
  { id: "beans-extra", name: "Beans", description: "Side of beans.", category: "Extras", variants: [{ label: "Side", price: 10 }] },
  { id: "coleslaw", name: "Coleslaw", description: "Creamy coleslaw side.", category: "Extras", variants: [{ label: "Side", price: 10 }] },
  { id: "okra", name: "Okra", description: "Steamed okra — on the house.", category: "Extras", variants: [{ label: "Free", price: 0 }] },
  { id: "chinese-veg", name: "Chinese Vegetable", description: "Stir-fried greens — free side.", category: "Extras", variants: [{ label: "Free", price: 0 }] },
  { id: "impwa", name: "Impwa", description: "Traditional bitter eggplant — free side.", category: "Extras", variants: [{ label: "Free", price: 0 }] },
  { id: "mundambi", name: "Mundambi", description: "Wild okra relish — free side.", category: "Extras", variants: [{ label: "Free", price: 0 }] },
];

export const CATEGORIES: Category[] = ["Local Meals", "Quick Bites", "Specials", "Drinks", "Extras"];

export const formatKwacha = (n: number) => `K${n.toFixed(0)}`;
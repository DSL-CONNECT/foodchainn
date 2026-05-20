import beefNshima from "@/assets/food/beef & nshima K40  (2).png";
import chickenNshima from "@/assets/food/chicken and nshima k40.png";
import fishChips from "@/assets/food/fish & chips k300.png";
import friesShallata from "@/assets/food/fries & Shallata wrap k75 (2).png";
import kapenta from "@/assets/food/kapenta k40 (2).png";
import riceChicken from "@/assets/food/rice & chicken k125 .png";
import sausageFries from "@/assets/food/sausage and fries K55 & k110 .png";
import shallataPlatter from "@/assets/food/Shallata platter K55 & k75.png";
import stirFryRice from "@/assets/food/stir fry rice k95.png";
import tBoneFries from "@/assets/food/t bone & fries k250.png";
import veggieCurry from "@/assets/food/veggie curry k80.png";
import villageChicken from "@/assets/food/village chicken & nshima k60.png";
import beans from "@/assets/food/beans k10.png";
import nshimaBeans from "@/assets/food/nshima with beans k25.png";
import nshimaTrotters from "@/assets/food/nshima with trotters k35.png";
import chickenChips from "@/assets/food/chicken & chips k80.png";
import chickenChipsColeslaw from "@/assets/food/chicken & chips with coleslaw k185.png";
import plainFries from "@/assets/food/plain fries k30.jpeg";
import stirFryPasta from "@/assets/food/Stir Fry pasta k145.png";
import bbqPizza from "@/assets/food/BBQ Pizza k330.jpeg";
import chickenMushroomPizza from "@/assets/food/Chicken & Mushroom Pizza k340.jpeg";
import fourCheesePizza from "@/assets/food/Four Cheese Pizza k300.jpeg";
import hawaiianPizza from "@/assets/food/Hawaiian Pizza k325 .jpeg";
import pepperoniPizza from "@/assets/food/pepperoni-pizza k340.jpg";
import vegetarianaPizza from "@/assets/food/Vegetariana pizza k300.jpeg";
import cocaColaBottled from "@/assets/food/Coca-Cola bottled k10.png";
import cocaColaDisp from "@/assets/food/Coca-Cola disposable k15.png";
import fantaBottled from "@/assets/food/Fanta bottled k10.png";
import fantaDisp from "@/assets/food/Fanta disposable k15.png";
import minuteMaid from "@/assets/food/Minute Maid K20.png";
import brothersApple from "@/assets/food/Brothers Apple k10.png";
import fruiticana from "@/assets/food/Fruiticana K15.png";
import aquaclear from "@/assets/food/Aquaclear k10.png";
import coleslaw from "@/assets/food/coleslaw-k20.jpg";
import okra from "@/assets/food/okra free~2.jpg";
import impwa from "@/assets/food/impwa (free).jpeg";
import rapeVeg from "@/assets/food/Rape free.jpeg";
import freshAvocado from "@/assets/food/fresh-avocado-slices-k15.jpg";
import cheese from "@/assets/food/cheese k40.jpg";
import takeawayPacks from "@/assets/food/Takeaway packs k3 each.png";

export type Category = "Local Meals" | "Quick Bites" | "Specials" | "Pizza" | "Drinks" | "Extras";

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
  // LOCAL MEALS
  {
    id: "beef-nshima",
    name: "Beef & Nshima",
    description: "Tender beef stew served with hot nshima.",
    category: "Local Meals",
    image: beefNshima,
    variants: [{ label: "Plate", price: 40 }],
  },
  {
    id: "chicken-nshima",
    name: "Chicken & Nshima",
    description: "Grilled chicken served with nshima.",
    category: "Local Meals",
    image: chickenNshima,
    variants: [{ label: "Small", price: 40 }, { label: "Large", price: 80 }],
    featured: true,
  },
  {
    id: "village-chicken-nshima",
    name: "Village Chicken & Nshima",
    description: "Traditional free-range village chicken with nshima.",
    category: "Local Meals",
    image: villageChicken,
    variants: [{ label: "Plate", price: 60 }],
  },
  {
    id: "kapenta-nshima",
    name: "Kapenta & Nshima",
    description: "Crispy kapenta served with nshima.",
    category: "Local Meals",
    image: kapenta,
    variants: [{ label: "Plate", price: 40 }],
  },
  {
    id: "nshima-beans",
    name: "Nshima with Beans",
    description: "Hot nshima served with a hearty beans relish.",
    category: "Local Meals",
    image: nshimaBeans,
    variants: [{ label: "Plate", price: 25 }],
  },
  {
    id: "nshima-trotters",
    name: "Nshima with Trotters",
    description: "Nshima served with slow-braised trotters.",
    category: "Local Meals",
    image: nshimaTrotters,
    variants: [{ label: "Plate", price: 35 }],
  },

  // QUICK BITES
  {
    id: "sausage-fries",
    name: "Sausage & Fries",
    description: "Juicy sausage with seasoned fries.",
    category: "Quick Bites",
    image: sausageFries,
    variants: [{ label: "1 Sausage", price: 55 }, { label: "2 Sausages", price: 110 }],
  },
  {
    id: "fries-shallata",
    name: "Fries & Shallata Wrap",
    description: "Shawarma-style wrap with fresh salad and crispy fries.",
    category: "Quick Bites",
    image: friesShallata,
    variants: [{ label: "Plate", price: 75 }],
    featured: true,
  },
  {
    id: "shallata-platter",
    name: "Shallata Platter",
    description: "Soft tortilla wrap loaded with grilled filling and salad.",
    category: "Quick Bites",
    image: shallataPlatter,
    variants: [{ label: "Small", price: 55 }, { label: "Large", price: 75 }],
  },
  {
    id: "chicken-chips",
    name: "Chicken & Chips",
    description: "Crispy fried chicken served with golden chips.",
    category: "Quick Bites",
    image: chickenChips,
    variants: [{ label: "Plate", price: 80 }],
  },
  {
    id: "chicken-chips-coleslaw",
    name: "Chicken, Chips & Coleslaw",
    description: "Crispy fried chicken with chips and creamy coleslaw.",
    category: "Quick Bites",
    image: chickenChipsColeslaw,
    variants: [{ label: "Plate", price: 185 }],
  },
  {
    id: "plain-fries",
    name: "Plain Fries",
    description: "Crispy seasoned fries.",
    category: "Quick Bites",
    image: plainFries,
    variants: [{ label: "Plate", price: 30 }],
  },

  // SPECIALS
  {
    id: "tbone-fries",
    name: "T-Bone & Fries",
    description: "Char-grilled T-bone steak with seasoned fries.",
    category: "Specials",
    image: tBoneFries,
    variants: [{ label: "Plate", price: 250 }],
    featured: true,
  },
  {
    id: "fish-chips",
    name: "Fish & Chips",
    description: "Whole grilled fish with golden fries and salad.",
    category: "Specials",
    image: fishChips,
    variants: [{ label: "Plate", price: 300 }],
    featured: true,
  },
  {
    id: "rice-chicken",
    name: "Rice & Chicken",
    description: "Seasoned rice served with tender grilled chicken.",
    category: "Specials",
    image: riceChicken,
    variants: [{ label: "Plate", price: 125 }],
  },
  {
    id: "stir-fry-rice",
    name: "Stir Fry Rice",
    description: "Wok-fried rice with vegetables and seasoning.",
    category: "Specials",
    image: stirFryRice,
    variants: [{ label: "Plate", price: 95 }],
  },
  {
    id: "veggie-curry",
    name: "Veggie Curry",
    description: "Rich vegetable curry served with rice or nshima.",
    category: "Specials",
    image: veggieCurry,
    variants: [{ label: "Plate", price: 80 }],
  },
  {
    id: "stir-fry-pasta",
    name: "Stir Fry Pasta",
    description: "Wok-tossed pasta with vegetables and seasoned sauce.",
    category: "Specials",
    image: stirFryPasta,
    variants: [{ label: "Plate", price: 145 }],
  },

  // PIZZA
  {
    id: "bbq-pizza",
    name: "BBQ Pizza",
    description: "Smoky BBQ base with grilled toppings and melted cheese.",
    category: "Pizza",
    image: bbqPizza,
    variants: [{ label: "Pizza", price: 330 }],
  },
  {
    id: "chicken-mushroom-pizza",
    name: "Chicken & Mushroom Pizza",
    description: "Grilled chicken and mushrooms on a cheesy base.",
    category: "Pizza",
    image: chickenMushroomPizza,
    variants: [{ label: "Pizza", price: 340 }],
    featured: true,
  },
  {
    id: "four-cheese-pizza",
    name: "Four Cheese Pizza",
    description: "Loaded with four melted cheeses on a golden crust.",
    category: "Pizza",
    image: fourCheesePizza,
    variants: [{ label: "Pizza", price: 300 }],
  },
  {
    id: "hawaiian-pizza",
    name: "Hawaiian Pizza",
    description: "Ham and pineapple with mozzarella on a tomato base.",
    category: "Pizza",
    image: hawaiianPizza,
    variants: [{ label: "Pizza", price: 325 }],
  },
  {
    id: "pepperoni-pizza",
    name: "Pepperoni Pizza",
    description: "Classic pepperoni slices on rich tomato sauce and mozzarella.",
    category: "Pizza",
    image: pepperoniPizza,
    variants: [{ label: "Pizza", price: 340 }],
  },
  {
    id: "vegetariana-pizza",
    name: "Vegetariana Pizza",
    description: "Garden-fresh vegetables on a herbed tomato base.",
    category: "Pizza",
    image: vegetarianaPizza,
    variants: [{ label: "Pizza", price: 300 }],
  },

  // DRINKS
  { id: "coke-bottle", name: "Coca-Cola (Bottle)", description: "Chilled glass bottle.", category: "Drinks", image: cocaColaBottled, variants: [{ label: "Bottle", price: 10 }] },
  { id: "coke-disp", name: "Coca-Cola (Disposable)", description: "Take-away bottle.", category: "Drinks", image: cocaColaDisp, variants: [{ label: "500ml", price: 15 }] },
  { id: "fanta-bottle", name: "Fanta (Bottle)", description: "Chilled glass bottle.", category: "Drinks", image: fantaBottled, variants: [{ label: "Bottle", price: 10 }] },
  { id: "fanta-disp", name: "Fanta (Disposable)", description: "Take-away bottle.", category: "Drinks", image: fantaDisp, variants: [{ label: "500ml", price: 15 }] },
  { id: "minute-maid", name: "Minute Maid", description: "Refreshing fruit juice.", category: "Drinks", image: minuteMaid, variants: [{ label: "Bottle", price: 20 }] },
  { id: "brothers-apple", name: "Brothers Apple", description: "Crisp apple drink.", category: "Drinks", image: brothersApple, variants: [{ label: "Bottle", price: 10 }] },
  { id: "fruiticana", name: "Fruiticana", description: "Tropical fruit blend.", category: "Drinks", image: fruiticana, variants: [{ label: "Bottle", price: 15 }] },
  { id: "water", name: "Aquaclear Water", description: "Pure still water.", category: "Drinks", image: aquaclear, variants: [{ label: "500ml", price: 10 }] },

  // EXTRAS
  { id: "beans", name: "Beans", description: "Side of beans.", category: "Extras", image: beans, variants: [{ label: "Side", price: 10 }] },
  { id: "coleslaw", name: "Coleslaw", description: "Creamy coleslaw side.", category: "Extras", image: coleslaw, variants: [{ label: "Side", price: 20 }] },
  { id: "cheese", name: "Cheese", description: "Cheese portion side.", category: "Extras", image: cheese, variants: [{ label: "Side", price: 40 }] },
  { id: "fresh-avocado", name: "Fresh Avocado", description: "Sliced fresh avocado.", category: "Extras", image: freshAvocado, variants: [{ label: "Side", price: 15 }] },
  { id: "takeaway-pack", name: "Takeaway Pack", description: "Disposable takeaway packaging.", category: "Extras", image: takeawayPacks, variants: [{ label: "Each", price: 3 }] },
  { id: "okra", name: "Okra", description: "Steamed okra — on the house.", category: "Extras", image: okra, variants: [{ label: "Free", price: 0 }] },
  { id: "impwa", name: "Impwa", description: "Traditional bitter eggplant — free side.", category: "Extras", image: impwa, variants: [{ label: "Free", price: 0 }] },
  { id: "rape-veg", name: "Rape", description: "Fresh rape leaves — free side.", category: "Extras", image: rapeVeg, variants: [{ label: "Free", price: 0 }] },
  { id: "chinese-veg", name: "Chinese Vegetable", description: "Stir-fried greens — free side.", category: "Extras", image: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?w=800&q=80&fit=crop&auto=format", variants: [{ label: "Free", price: 0 }] },
  { id: "mundambi", name: "Mundambi", description: "Wild okra relish — free side.", category: "Extras", image: "https://images.unsplash.com/photo-1425543103986-22abb7d7e8d2?w=800&q=80&fit=crop&auto=format", variants: [{ label: "Free", price: 0 }] },
];

export const CATEGORIES: Category[] = ["Local Meals", "Quick Bites", "Specials", "Pizza", "Drinks", "Extras"];

export const formatKwacha = (n: number) => `K${n.toFixed(0)}`;

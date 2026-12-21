import {
  CarFront,
  Clock3,
  Disc3,
  Droplets,
  Hand,
  Leaf,
  ShieldCheck,
  Sparkles,
  SprayCan,
  Wind,
} from "lucide-react";

export const washingServices = [
  {
    id: "exterior",
    title: "Exterior Washing",
    icon: CarFront,
    shortDescription: "Removes dust, dirt and road grime for a fresh, clean look.",
    description:
      "We thoroughly clean your car's exterior to remove dust, dirt, mud and road grime. Our team uses safe washing techniques and quality products to maintain your car's paint and finish.",
    image: "/wash/exterior.webp",
    included: [
      "Pressure Wash",
      "Foam Wash",
      "Hand Washing",
      "Wheel & Tyre Cleaning",
      "Exterior Drying",
      "Glass Cleaning",
    ],
  },
  {
    id: "interior",
    title: "Interior Cleaning",
    icon: SprayCan,
    shortDescription: "Deep cleaning for a fresh, hygienic and comfortable cabin.",
    description:
      "Give your car's cabin a fresh feel with detailed interior cleaning. We clean the dashboard, seats, floor, mats and other accessible interior areas.",
    image: "/wash/interior.webp",
    included: [
      "Vacuum Cleaning",
      "Dashboard Cleaning",
      "Seat Cleaning",
      "Floor & Mat Cleaning",
      "Door Panel Cleaning",
      "Interior Dust Removal",
    ],
  },
  {
    id: "foam",
    title: "Foam Wash",
    icon: Droplets,
    shortDescription: "Gentle yet effective foam cleaning for a spotless finish.",
    description:
      "Our foam wash helps loosen dirt and grime before the main cleaning process, reducing the need for harsh rubbing on the vehicle surface.",
    image: "/wash/foam.webp",
    included: [
      "Pre-Rinse",
      "Premium Foam Application",
      "Hand Cleaning",
      "Body Rinse",
      "Wheel Cleaning",
      "Final Drying",
    ],
  },
  {
    id: "pressure",
    title: "Pressure Wash",
    icon: Wind,
    shortDescription: "High-pressure wash for a deeper clean, even in hard-to-reach areas.",
    description:
      "Pressure washing helps remove accumulated dirt from exterior surfaces, wheel areas and other difficult-to-reach parts of the vehicle.",
    image: "/wash/pressure.webp",
    included: [
      "High Pressure Cleaning",
      "Wheel Area Cleaning",
      "Mud Removal",
      "Lower Body Cleaning",
      "Exterior Rinse",
      "Final Drying",
    ],
  },
  {
    id: "underbody",
    title: "Underbody Cleaning",
    icon: CarFront,
    shortDescription: "Removes mud, salt and buildup from underneath the chassis.",
    description:
      "Underbody cleaning removes accumulated mud, dirt and road debris from underneath your vehicle, helping keep hard-to-see areas cleaner.",
    image: "/wash/underbody.webp",
    included: [
      "Underbody Pressure Wash",
      "Mud Removal",
      "Chassis Area Cleaning",
      "Wheel Arch Cleaning",
      "Road Dirt Removal",
      "Final Rinse",
    ],
  },
  {
    id: "wheel",
    title: "Tyre & Wheel Care",
    icon: Disc3,
    shortDescription: "Cleans and shines your tyres and alloy wheels.",
    description:
      "Your wheels collect a lot of road dust and brake residue. Our wheel and tyre cleaning focuses on removing visible dirt while giving the wheels a clean finish.",
    image: "/wash/wheel.webp",
    included: [
      "Wheel Cleaning",
      "Tyre Cleaning",
      "Alloy Wheel Cleaning",
      "Mud Removal",
      "Tyre Dressing",
      "Final Inspection",
    ],
  },
];

export const washingProcess = [
  { number: "01", title: "Pre-Rinse", icon: Droplets },
  { number: "02", title: "Foam Application", icon: SprayCan },
  { number: "03", title: "Hand Cleaning", icon: Hand },
  { number: "04", title: "Wheel Cleaning", icon: Disc3 },
  { number: "05", title: "Final Rinse", icon: Wind },
  { number: "06", title: "Dry & Finish", icon: Sparkles },
];

export const washingPackages = [
  {
    name: "Basic Wash",
    subtitle: "Quick Clean. Great Look.",
    price: "₹499",
    features: ["Exterior Wash", "Pressure Wash", "Tyre Cleaning"],
  },
  {
    name: "Premium Wash",
    subtitle: "Clean Inside. Shine Outside.",
    price: "₹899",
    popular: true,
    features: [
      "Foam Wash",
      "Interior Cleaning",
      "Vacuum Cleaning",
      "Dashboard Cleaning",
    ],
  },
  {
    name: "Complete Wash",
    subtitle: "The Ultimate Clean.",
    price: "₹1,299",
    features: [
      "Everything in Premium",
      "Underbody Cleaning",
      "Tyre & Wheel Cleaning",
      "Detailed Drying",
    ],
  },
];

export const washingWhyUs = [
  {
    id: 1,
    icon: ShieldCheck,
    title: "Expert Team",
    description: "Skilled professionals with years of experience.",
  },
  {
    id: 2,
    icon: Sparkles,
    title: "Quality Products",
    description: "Safe and eco-friendly cleaning products.",
  },
  {
    id: 3,
    icon: Leaf,
    title: "Safe & Gentle",
    description: "We care for your car's paint and finish.",
  },
  {
    id: 4,
    icon: Clock3,
    title: "Quick Service",
    description: "Get back on the road faster.",
  },
];

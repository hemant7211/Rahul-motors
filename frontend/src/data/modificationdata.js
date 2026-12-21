export const modAccessories = [
  {
    id: 1,
    name: "Ambient Lighting Kit",
    category: "Interior",
    price: 2499,
    oldPrice: 3299,
    labour: 500,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=700&q=80",
    description: "64-color app-controlled cabin fiber lighting",
    cars: ["Hatchback", "Sedan", "SUV"],
  },
  {
    id: 2,
    name: "Touchscreen Infotainment",
    category: "Interior",
    price: 8499,
    oldPrice: 9999,
    labour: 1000,
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=700&q=80",
    description: "9-inch HD Android Auto & CarPlay display",
    cars: ["Hatchback", "Sedan", "SUV"],
  },
  {
    id: 3,
    name: "Premium Seat Covers",
    category: "Interior",
    price: 3999,
    oldPrice: 4999,
    labour: 700,
    image:
      "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=700&q=80",
    description: "Custom bucket-fit cushioned leatherette covers",
    cars: ["Hatchback", "Sedan", "SUV", "Luxury"],
  },
  {
    id: 4,
    name: "LED Headlight Upgrade",
    category: "Lighting",
    price: 2999,
    oldPrice: 3999,
    labour: 600,
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=700&q=80",
    description: "6000K high-lumen projector LED bulbs",
    cars: ["Hatchback", "Sedan", "SUV"],
  },
  {
    id: 5,
    name: "Sport Alloy Wheels",
    category: "Exterior",
    price: 18999,
    oldPrice: 22999,
    labour: 1200,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",
    description: "CNC diamond-cut lightweight alloy set",
    cars: ["Hatchback", "Sedan", "SUV", "Luxury"],
  },
  {
    id: 6,
    name: "Rear Spoiler",
    category: "Exterior",
    price: 3499,
    oldPrice: 4499,
    labour: 800,
    image:
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=700&q=80",
    description: "Aerodynamic ABS gloss-finish rear wing",
    cars: ["Hatchback", "Sedan"],
  },
  {
    id: 7,
    name: "Door Visor Set",
    category: "Exterior",
    price: 1199,
    oldPrice: 1599,
    labour: 300,
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=700&q=80",
    description: "Chrome-line smoked rain guards with 3M tape",
    cars: ["Hatchback", "Sedan", "SUV"],
  },
  {
    id: 8,
    name: "Premium Car Horn",
    category: "Utility",
    price: 999,
    oldPrice: 1299,
    labour: 250,
    image:
      "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=700&q=80",
    description: "Dual-tone windtone horn upgrade with relay",
    cars: ["Hatchback", "Sedan", "SUV"],
  },
];

export const modPackages = [
  {
    id: "street",
    number: "01",
    name: "Street Style",
    tagline: "A fresh look for everyday driving.",
    price: 4999,
    labour: 1000,
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=80",
    items: [
      "Door visor set",
      "Exterior styling inspection",
      "Basic fitment",
    ],
    popular: false,
  },
  {
    id: "interior",
    number: "02",
    name: "Interior Luxe",
    tagline: "Refresh your cabin experience.",
    price: 7999,
    labour: 1500,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
    items: [
      "Ambient lighting kit",
      "Interior styling",
      "Installation and testing",
    ],
    popular: true,
  },
  {
    id: "sport",
    number: "03",
    name: "Sport Edition",
    tagline: "Give your car a sportier identity.",
    price: 12999,
    labour: 2200,
    image:
      "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=900&q=80",
    items: [
      "Exterior styling accessories",
      "Sport-inspired upgrades",
      "Installation and inspection",
    ],
    popular: false,
  },
  {
    id: "tech",
    number: "04",
    name: "Tech Upgrade",
    tagline: "Modern convenience for every drive.",
    price: 9999,
    labour: 1500,
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=900&q=80",
    items: [
      "Infotainment upgrade allowance",
      "Fitment and wiring check",
      "System testing",
    ],
    popular: false,
  },
  {
    id: "signature",
    number: "05",
    name: "Signature Build",
    tagline: "A complete, personalized makeover.",
    price: 24999,
    labour: 4000,
    image:
      "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80",
    items: [
      "Selected styling upgrades",
      "Interior or exterior enhancement",
      "Installation and final inspection",
    ],
    popular: false,
  },
];

export const modFaqs = [
  {
    question: "How much does car modification cost?",
    answer:
      "Car modification costs depend on the accessories, car model and installation work. Choose a ready-made package or create your own design. The final estimate will be confirmed by Rahul Motors.",
  },
  {
    question: "Can I customize my car according to my own design?",
    answer:
      "Yes! Select your car type, choose compatible accessories and add them to your custom package. Review the parts and labour estimate, then contact Rahul Motors to discuss your design.",
  },
  {
    question: "Are all modification accessories compatible with my car?",
    answer:
      "No, compatibility varies by vehicle. Our listed accessories include supported car types. Please confirm the exact make, model and variant with Rahul Motors before installation.",
  },
  {
    question: "Do modification package prices include labour charges?",
    answer:
      "The displayed package total includes the listed parts price and labour charges. For a custom package, the parts and installation labour are calculated separately and added together.",
  },
  {
    question: "Can I buy an individual modification accessory?",
    answer:
      "Yes. Use Buy Now on an individual accessory or choose Add to Custom to build your own design.",
  },
  {
    question: "How long does car modification take?",
    answer:
      "Installation time depends on the selected accessories, the vehicle and the work involved. Rahul Motors confirms the expected completion time after reviewing your build.",
  },
];

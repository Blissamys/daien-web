export type ProductVariant = {
  id: string;
  name: string;
  price: string;
  note: string;
};

export const productVariants: ProductVariant[] = [
  {
    id: "standard",
    name: "Daneenon Portable Bed Bath Machine - Standard Set",
    price: "€699",
    note: "Main unit + waterproof hose + gentle spray head"
  }
  // {
  //   id: "care-plus",
  //   name: "Daneenon Portable Bed Bath Machine - Care Plus Set",
  //   price: "€849",
  //   note: "Includes Standard Set + extra battery + comfort towel kit"
  // }
];

export const faqData = [
  {
    q: "Who is this device suitable for?",
    a: "Daneenon is designed for people with reduced mobility, including long-term bedridden elders, post-surgery patients, and those who cannot easily leave their beds."
  },
  {
    q: "Do I need to move the user out of bed to use it?",
    a: "No. The device supports full in-bed bathing, eliminating the need to move or lift the user, reducing caregiver strain and preserving dignity."
  },
  {
    q: "How does the constant-temperature feature work?",
    a: "The system maintains a comfortable water temperature after setup. Always verify the water temperature is safe for the user before each use."
  },
  {
    q: "How do I install and replace the sponge head?",
    a: "Align the sponge head with the shower slot and press firmly until you hear a 'click'. The silicone head uses the same installation method."
  },
  {
    q: "What is the capacity of the water tanks?",
    a: "Both the clean water tank and wastewater tank have a capacity of 4.6L. Do not fill the wastewater tank beyond the marked maximum water level."
  },
  {
    q: "What kind of water should I use for the device?",
    a: "We recommend using tap water or municipal water. Distilled or pure water may cause false water level alerts on the device."
  },
  {
    q: "How do I clean the water tanks and sponge head?",
    a: "Rinse the tanks with mild detergent and clean water. Soak the sponge head in a non-corrosive cleaning solution, gently scrub, and air dry in a cool place."
  },
  {
    q: "What should I do if the shower has no water output?",
    a: "Turn off the power and check the water pipe connections. Reconnect the pipes and restart the machine. If the problem persists, stop use and contact customer service."
  },
  {
    q: "How to use body wash with the machine?",
    a: "Mix the dedicated body wash with water at a ratio of 1:200. Only use our dedicated body wash; do not add other foaming body washes to avoid damaging the device."
  },
  {
    q: "What is the return and exchange policy?",
    a: "For hygiene reasons, opened and used skin-contact products do not support 7-day no-reason returns. For quality issues, contact us with your product and order number for assistance."
  }
];

export const features = [
  {
    title: "Innovative Waterless Suction Bathing",
    desc: "Patented back-suction technology delivers a hygienic, skin-friendly bath while keeping the surrounding area clean and dry."
  },
  {
    title: "Constant-Temperature Bedside Bathing",
    desc: "InstanHot X instant heating provides stable warm water at bedside, for a comfortable bath without leaving the bed."
  },
  {
    title: "SPA-style Hydrotherapy Massage",
    desc: "Circulating warm water with simulated massage action gently cleanses and soothes skin, promoting circulation and comfort."
  },
  {
    title: "Lightweight, All-in-One Portable Design",
    desc: "Compact backpack-style form is easy to carry and operate, practical for both home and care facility use."
  }
];

export const complianceNotes = [
  "This product is intended for hygiene support and home-care assistance.",
  "Not a medical treatment device. No therapeutic claims are made.",
  "Always follow caregiver guidance and local regulatory instructions.",
  "CE/FDA-related compliance details should be validated with final certification documents before sales launch."
];

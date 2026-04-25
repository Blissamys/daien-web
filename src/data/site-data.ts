export type ProductVariant = {
  id: string;
  name: string;
  price: string;
  note: string;
};

export const productVariants: ProductVariant[] = [
  {
    id: "standard",
    name: "Daen Portable Bed Bath Machine - Standard Set",
    price: "€699",
    note: "Main unit + waterproof hose + gentle spray head"
  },
  {
    id: "care-plus",
    name: "Daen Portable Bed Bath Machine - Care Plus Set",
    price: "€849",
    note: "Includes Standard Set + extra battery + comfort towel kit"
  }
];

export const faqData = [
  {
    q: "Can this device treat skin conditions or medical diseases?",
    a: "No. Daen is a hygiene support device for bed bathing and comfort care only. It is not intended to diagnose, treat, cure, or prevent any disease."
  },
  {
    q: "Is it suitable for long-term bedridden elders?",
    a: "Yes. Daen is designed for caregivers and families supporting people with reduced mobility, including long-term bedside care scenarios."
  },
  {
    q: "How does the constant-temperature feature work?",
    a: "The system is engineered to keep water flow in a comfortable range after setup. Caregivers should still verify safe temperature before each use."
  },
  {
    q: "Do I need to move the person out of bed?",
    a: "No. Daen supports in-bed bathing workflows to reduce lifting strain and preserve dignity."
  }
];

export const features = [
  {
    title: "Portable for home and care facility use",
    desc: "Compact body and easy-carry form make daily bed bathing practical in different rooms and settings."
  },
  {
    title: "Stable warm-water experience",
    desc: "Comfort-focused temperature control supports gentle cleaning routines for sensitive users."
  },
  {
    title: "Waterproof build for safe operation",
    desc: "Designed with sealed and splash-resistant structure to support bedside bathing tasks."
  },
  {
    title: "No bed exit required",
    desc: "Allows caregivers to complete hygiene support while the person remains in bed."
  }
];

export const complianceNotes = [
  "This product is intended for hygiene support and home-care assistance.",
  "Not a medical treatment device. No therapeutic claims are made.",
  "Always follow caregiver guidance and local regulatory instructions.",
  "CE/FDA-related compliance details should be validated with final certification documents before sales launch."
];

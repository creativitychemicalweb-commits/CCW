export interface ProductSection {
  title: string;
  content: string; // detailed text
  items?: { title: string; description: string }[];
}

export interface TechSpec {
  parameter: string;
  val1: string;
  val2: string;
  val3?: string;
}

export interface USP {
  title: string;
  description: string;
  icon: string; // Name of Lucide icon
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ProductData {
  id: string;
  shortTitle: string; // Add this field for the Menu/Card titles
  slug: string;
  hero: {
    title: string;
    subtitle: string;
    description: string;
    image: string;
    primaryCta: string;
    secondaryCta: string;
  };
  tabs: {
    title: string;
    content: Array<{
      heading: string;
      subheading: string;
      description: string;
      features: string[]; // Bullet points
    }>;
  }[];
  applications: {
    title: string;
    items: { title: string; challenge: string; solution: string }[];
  };
  techSpecs: {
    columns: string[];
    rows: string[][];
  };
  usps: USP[];
  faqs: FAQ[];
}
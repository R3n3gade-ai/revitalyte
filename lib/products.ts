export interface Product {
  id: string
  name: string
  slug: string
  price: number
  description: string
  longDescription: string
  image: string
  category: string
  inStock: boolean
  featured: boolean
  benefits: string[]
  dosage: string
  purity: string
}

export const products: Product[] = [
  {
    id: "1",
    name: "BPC-157 10mg",
    slug: "bpc-157-10mg",
    price: 50,
    description: "Body Protection Compound for tissue repair and recovery",
    longDescription:
      "BPC-157 is a synthetic peptide derived from a protective protein found in the stomach. Research suggests it may support tissue repair, reduce inflammation, and promote healing of muscles, tendons, and ligaments.",
    image: "/bpc-157-peptide-vial.png",
    category: "Recovery",
    inStock: true,
    featured: true,
    benefits: [
      "Supports tissue repair and regeneration",
      "May reduce inflammation",
      "Promotes healing of tendons and ligaments",
      "Supports gut health",
    ],
    dosage: "250-500mcg daily",
    purity: "99.2%",
  },
  {
    id: "2",
    name: "TB-500 10mg",
    slug: "tb-500-10mg",
    price: 50,
    description: "Thymosin Beta-4 fragment for enhanced recovery",
    longDescription:
      "TB-500 is a synthetic version of Thymosin Beta-4, a naturally occurring peptide. It has been studied for its potential to promote healing, reduce inflammation, and support tissue regeneration.",
    image: "/tb-500-peptide-vial.png",
    category: "Recovery",
    inStock: true,
    featured: true,
    benefits: [
      "Accelerates wound healing",
      "Reduces acute and chronic inflammation",
      "Promotes new blood vessel formation",
      "Supports muscle fiber repair",
    ],
    dosage: "2-2.5mg twice weekly",
    purity: "98.8%",
  },
  {
    id: "3",
    name: "GHK-Cu 50mg",
    slug: "ghk-cu-50mg",
    price: 55,
    description: "Copper peptide for skin rejuvenation and anti-aging",
    longDescription:
      "GHK-Cu is a naturally occurring copper complex that has been extensively studied for its regenerative and anti-aging properties. It supports collagen production, skin elasticity, and overall tissue health.",
    image: "/ghk-cu-peptide-vial.png",
    category: "Anti-Aging",
    inStock: true,
    featured: true,
    benefits: [
      "Stimulates collagen and elastin production",
      "Improves skin firmness and elasticity",
      "Supports wound healing",
      "Antioxidant properties",
    ],
    dosage: "1-2mg daily",
    purity: "99.5%",
  },
  {
    id: "4",
    name: "Epithalon 10mg",
    slug: "epithalon-10mg",
    price: 55,
    description: "Telomerase activator for longevity support",
    longDescription:
      "Epithalon is a synthetic peptide that has been researched for its potential to activate telomerase, an enzyme that may help maintain telomere length and support cellular longevity.",
    image: "/epithalon-peptide-vial-on-dark-blue-background.jpg",
    category: "Longevity",
    inStock: true,
    featured: true,
    benefits: [
      "May support telomere length",
      "Promotes healthy aging",
      "Supports circadian rhythm regulation",
      "Antioxidant effects",
    ],
    dosage: "5-10mg per cycle",
    purity: "98.9%",
  },
  {
    id: "5",
    name: "Selank 5mg",
    slug: "selank-5mg",
    price: 69,
    description: "Nootropic peptide for cognitive enhancement",
    longDescription:
      "Selank is a synthetic peptide with anxiolytic and nootropic properties. Research suggests it may support cognitive function, reduce anxiety, and enhance mental clarity.",
    image: "/selank-peptide-vial-on-dark-blue-background.jpg",
    category: "Cognitive",
    inStock: true,
    featured: false,
    benefits: [
      "Supports cognitive function",
      "May reduce anxiety",
      "Enhances mental clarity",
      "Neuroprotective properties",
    ],
    dosage: "250-500mcg daily",
    purity: "99.1%",
  },
  {
    id: "6",
    name: "Semax 5mg",
    slug: "semax-5mg",
    price: 72,
    description: "Cognitive enhancer for focus and memory",
    longDescription:
      "Semax is a synthetic peptide developed for its nootropic effects. Studies suggest it may enhance cognitive performance, improve focus, and support neuroprotection.",
    image: "/semax-peptide-vial-on-dark-blue-background.jpg",
    category: "Cognitive",
    inStock: true,
    featured: false,
    benefits: [
      "Enhances cognitive performance",
      "Improves focus and concentration",
      "Supports memory formation",
      "Neuroprotective effects",
    ],
    dosage: "300-600mcg daily",
    purity: "98.7%",
  },
  {
    id: "7",
    name: "MOTS-c 10mg",
    slug: "mots-c-10mg",
    price: 98,
    description: "Mitochondrial peptide for metabolic health",
    longDescription:
      "MOTS-c is a mitochondrial-derived peptide that has been studied for its potential to support metabolic health, enhance exercise performance, and promote longevity.",
    image: "/mots-c-peptide-vial-on-dark-blue-background.jpg",
    category: "Performance",
    inStock: true,
    featured: false,
    benefits: [
      "Supports metabolic function",
      "May enhance exercise performance",
      "Promotes insulin sensitivity",
      "Supports mitochondrial health",
    ],
    dosage: "5-10mg 2-3x weekly",
    purity: "99.3%",
  },
  {
    id: "8",
    name: "NAD+ 500mg",
    slug: "nad-plus-500mg",
    price: 60,
    description: "Essential coenzyme for cellular energy and longevity",
    longDescription:
      "NAD+ (Nicotinamide Adenine Dinucleotide) is a crucial coenzyme involved in cellular energy production and DNA repair. Supplementation may support healthy aging and metabolic function.",
    image: "/nad-plus-peptide-vial.png",
    category: "Longevity",
    inStock: true,
    featured: true,
    benefits: [
      "Supports cellular energy production",
      "Promotes DNA repair",
      "May enhance cognitive function",
      "Supports healthy aging",
    ],
    dosage: "50-100mg 2-3x weekly",
    purity: "99.7%",
  },
  {
    id: "9",
    name: "Tirzepatide 15mg",
    slug: "tirzepatide-15mg",
    price: 75,
    description: "GLP-1/GIP dual agonist for metabolic health",
    longDescription:
      "Tirzepatide is a dual GLP-1 and GIP receptor agonist that has been studied for its potential effects on metabolic health, glucose regulation, and weight management in research settings.",
    image: "/tirzepatide-15mg-peptide-vial.png",
    category: "Metabolic",
    inStock: true,
    featured: true,
    benefits: [
      "Supports metabolic function",
      "May improve glucose regulation",
      "Promotes healthy weight management",
      "Dual receptor activation",
    ],
    dosage: "As directed for research",
    purity: "99.1%",
  },
  {
    id: "10",
    name: "Tirzepatide 30mg",
    slug: "tirzepatide-30mg",
    price: 99,
    description: "GLP-1/GIP dual agonist for metabolic health",
    longDescription:
      "Tirzepatide is a dual GLP-1 and GIP receptor agonist that has been studied for its potential effects on metabolic health, glucose regulation, and weight management in research settings.",
    image: "/tirzepatide-30mg-peptide-vial.png",
    category: "Metabolic",
    inStock: true,
    featured: true,
    benefits: [
      "Supports metabolic function",
      "May improve glucose regulation",
      "Promotes healthy weight management",
      "Dual receptor activation",
    ],
    dosage: "As directed for research",
    purity: "99.1%",
  },
  {
    id: "11",
    name: "Tirzepatide 15mg (Box of 10)",
    slug: "tirzepatide-15mg-box",
    price: 200,
    description: "GLP-1/GIP dual agonist - 10 vial box",
    longDescription:
      "Tirzepatide is a dual GLP-1 and GIP receptor agonist that has been studied for its potential effects on metabolic health, glucose regulation, and weight management in research settings. This box contains 10 vials of 15mg each.",
    image: "/tirzepatide-15mg-peptide-vial.png",
    category: "Metabolic",
    inStock: true,
    featured: false,
    benefits: [
      "Supports metabolic function",
      "May improve glucose regulation",
      "Promotes healthy weight management",
      "Dual receptor activation",
    ],
    dosage: "As directed for research",
    purity: "99.1%",
  },
  {
    id: "12",
    name: "Retatrutide 15mg",
    slug: "retatrutide-15mg",
    price: 85,
    description: "Triple agonist peptide for advanced metabolic research",
    longDescription:
      "Retatrutide is a novel triple agonist (GLP-1/GIP/Glucagon) peptide being researched for its potential effects on metabolic health, energy expenditure, and body composition in laboratory settings.",
    image: "/retatrutide-15mg-peptide-vial.png",
    category: "Metabolic",
    inStock: true,
    featured: true,
    benefits: [
      "Triple receptor activation",
      "Supports metabolic research",
      "May enhance energy expenditure",
      "Advanced peptide technology",
    ],
    dosage: "As directed for research",
    purity: "98.9%",
  },
  {
    id: "13",
    name: "Retatrutide 30mg",
    slug: "retatrutide-30mg",
    price: 105,
    description: "Triple agonist peptide for advanced metabolic research",
    longDescription:
      "Retatrutide is a novel triple agonist (GLP-1/GIP/Glucagon) peptide being researched for its potential effects on metabolic health, energy expenditure, and body composition in laboratory settings.",
    image: "/retatrutide-30mg-peptide-vial.png",
    category: "Metabolic",
    inStock: true,
    featured: true,
    benefits: [
      "Triple receptor activation",
      "Supports metabolic research",
      "May enhance energy expenditure",
      "Advanced peptide technology",
    ],
    dosage: "As directed for research",
    purity: "98.9%",
  },
  {
    id: "14",
    name: "Retatrutide 15mg (Box of 10)",
    slug: "retatrutide-15mg-box",
    price: 250,
    description: "Triple agonist peptide - 10 vial box",
    longDescription:
      "Retatrutide is a novel triple agonist (GLP-1/GIP/Glucagon) peptide being researched for its potential effects on metabolic health, energy expenditure, and body composition in laboratory settings. This box contains 10 vials of 15mg each.",
    image: "/retatrutide-15mg-peptide-vial.png",
    category: "Metabolic",
    inStock: true,
    featured: false,
    benefits: [
      "Triple receptor activation",
      "Supports metabolic research",
      "May enhance energy expenditure",
      "Advanced peptide technology",
    ],
    dosage: "As directed for research",
    purity: "98.9%",
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.featured)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((product) => product.category === category)
}

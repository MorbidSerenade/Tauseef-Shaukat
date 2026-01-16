
import { Category, BlogPost } from './types';

export const CATEGORIES: Category[] = [
  {
    id: 1,
    name: 'Canines',
    slug: 'canines',
    quote: "Loyalty is the silent language of the soul.",
    image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=2000',
    description: "In the gentle gaze of our canine companions, we find the purest form of devotion. At Dottie’s, our canines roam in structured harmony, bridging the gap between wild instinct and domestic grace.",
    subCategories: ['Guardians', 'Seekers', 'Companions'],
    safetyLevel: 'Beginner',
    effectType: 'Breeze',
    alternativeSlug: 'farm-animals',
    encyclopedia: {
      regulation: "Governed by local leash laws and AKC breed standards. Service animal certifications follow ADA guidelines.",
      husbandry: "Requires consistent social interaction, daily exercise, and professional grooming every 4-6 weeks. Behavioral reinforcement is mandatory for sanctuary preservation.",
      metrics: { careDifficulty: 3, nutrition: 4, emotionalSupport: 10, timeCommitment: 15, spaceRequirement: 2 },
      harmonyMatch: 95,
      discordSnippet: "High-energy breeds in confined spaces lead to shared distress. Without the freedom to move, loyalty turns to anxiety.",
      vaccinations: {
        core: ["Rabies (1yr/3yr)", "DHPP (Distemper, Hepatitis, Parainfluenza, Parvovirus)"],
        nonCore: ["Leptospirosis", "Bordetella", "Lyme Disease", "Canine Influenza"]
      },
      licensing: "Annual municipal registration required in 98% of US states.",
      stateSpecificLegal: [
        { state: "Florida", permitRequired: false, notes: "Standard leash laws; no special exotic permit required for domestic dogs." },
        { state: "Texas", permitRequired: false, notes: "Counties may have specific dangerous dog ordinances based on bite history." },
        { state: "California", permitRequired: false, notes: "Mandatory rabies vaccination for licensing in all counties." },
        { state: "New York", permitRequired: false, notes: "NYC requires licensing; strict 'dangerous dog' liability laws." }
      ],
      faqs: [
        { question: "Is this animal safe for kids?", answer: "Most breeds are excellent with children, but supervised socialization is key to establishing mutual respect." },
        { question: "What is the monthly food cost?", answer: "Expect $80 - $150 depending on weight and high-performance nutritional needs." },
        { question: "What is the daily care time?", answer: "Plan for 2 hours minimum for exercise, training, and emotional bonding." }
      ]
    },
    resources: [
      { name: "American Kennel Club (AKC)", url: "https://www.akc.org", description: "The definitive registry and resource for canine standards." }
    ]
  },
  {
    id: 2,
    name: 'Felines',
    slug: 'felines',
    quote: "A feline's silence is the rhythm of the wild.",
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=2000',
    description: "Elegance defined by mystery. Our felines sanctuary provides a vertical playground where agility and peace coexist.",
    subCategories: ['Apex Sovereigns', 'Garden Dwellers', 'Mystic Shadows'],
    safetyLevel: 'Intermediate',
    effectType: 'Breeze',
    alternativeSlug: 'canines',
    encyclopedia: {
      regulation: "Mainly localized ordinances. Exotic hybrids require USDA Class C permits.",
      husbandry: "High emphasis on vertical space, territorial enrichment, and high-protein diets.",
      metrics: { careDifficulty: 5, nutrition: 6, emotionalSupport: 7, timeCommitment: 10, spaceRequirement: 1 },
      harmonyMatch: 82,
      discordSnippet: "Felines seek a sanctuary of verticality and quietude. Shared environments without these parameters lead to territorial withdrawal.",
      vaccinations: {
        core: ["Rabies", "FVRCP (Rhinotracheitis, Calicivirus, Panleukopenia)"],
        nonCore: ["FeLV (Feline Leukemia)", "Bordetella", "Chlamydia"]
      },
      licensing: "USDA Exhibition permits required for public displays of hybrids.",
      stateSpecificLegal: [
        { state: "Florida", permitRequired: true, notes: "Class III permit required for exotic hybrids (e.g., Servals)." },
        { state: "Texas", permitRequired: false, notes: "Generally minimal restrictions on domestic felines." },
        { state: "California", permitRequired: true, notes: "F1-F4 Savannah cats are restricted; F5+ are generally legal." }
      ],
      faqs: [
        { question: "Can I travel with this animal?", answer: "Domestic cats travel well with acclimation; exotics require USDA transit papers and specialized crates." },
        { question: "What is the monthly food cost?", answer: "$60 - $120 for premium wet/dry rotation or raw diet equivalents." }
      ]
    },
    resources: [
      { name: "The International Cat Association (TICA)", url: "https://www.tica.org", description: "World's largest genetic registry of pedigreed cats." }
    ]
  },
  {
    id: 4,
    name: 'Equestrian',
    slug: 'equestrian',
    quote: "To ride a horse is to borrow freedom for a moment.",
    image: 'https://images.unsplash.com/photo-1537225228614-51735516387d?auto=format&fit=crop&q=80&w=2000',
    description: "The thundering heartbeat of the sanctuary. Our meadows offer sprawling horizons for these majestic creatures.",
    subCategories: ['Draft Giants', 'Spirit Runners', 'Meadow Walkers'],
    weatherEffect: 'mist',
    safetyLevel: 'Advanced',
    effectType: 'Rain',
    alternativeSlug: 'canines',
    encyclopedia: {
      regulation: "Acreage compliance per head required. USDA Coggins tests are mandatory for transport.",
      husbandry: "Stall minimums of 12x12 required. Continuous forage access is the baseline.",
      metrics: { careDifficulty: 8, nutrition: 9, emotionalSupport: 9, timeCommitment: 25, spaceRequirement: 9 },
      harmonyMatch: 74,
      discordSnippet: "A spirit of this magnitude needs a horizon, not a hallway. Let’s look at species that thrive in your current space.",
      vaccinations: {
        core: ["EEE/WEE (Encephalomyelitis)", "Tetanus", "West Nile Virus", "Rabies"],
        nonCore: ["Strangles", "Equine Influenza", "Potomac Horse Fever"]
      },
      licensing: "Coggins certification must be updated annually.",
      stateSpecificLegal: [
        { state: "Florida", permitRequired: false, notes: "Strong agricultural protections; property must be zoned for livestock." },
        { state: "Kentucky", permitRequired: false, notes: "Global epicenter of horse husbandry with highly advanced vet networks." }
      ],
      faqs: [
        { question: "What is the monthly food cost?", answer: "Expect $300 - $600 for hay, grain, and nutritional supplements." },
        { question: "Daily care time?", answer: "Horses are social; plan for 3-4 hours daily for turnout, grooming, and stall maintenance." }
      ]
    },
    resources: [
      { name: "USDA Animal Health", url: "https://www.aphis.usda.gov", description: "Federal guidelines for equine health." }
    ]
  },
  {
    id: 5,
    name: 'Reptiles',
    slug: 'reptiles',
    quote: "Stillness is the highest form of power.",
    image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=2000',
    description: "Ancient guardians of the earth. From emerald lizards to powerful coils, we recreate their primordial origins.",
    subCategories: ['Snakes', 'Lizards', 'Gators'],
    weatherEffect: 'mist',
    safetyLevel: 'Hazardous',
    effectType: 'Ripples',
    alternativeSlug: 'canines',
    encyclopedia: {
      regulation: "Regulated by CITES Appendix I/II. Class I Wildlife Possession permits often required.",
      husbandry: "Precise thermoregulation through gradient lighting and digital humidity sensors.",
      metrics: { careDifficulty: 9, nutrition: 7, emotionalSupport: 2, timeCommitment: 8, spaceRequirement: 5 },
      harmonyMatch: 45,
      discordSnippet: "Apex predators don't negotiate. Without Class II containment and expert handling, this isn't a hobby—it's a hazard.",
      vaccinations: {
        core: ["N/A - Parasitic management only"],
        nonCore: ["Bi-annual blood screening for viral pathogens"]
      },
      licensing: "Federal and state permits mandatory for crocodilians and venomous species.",
      stateSpecificLegal: [
        { state: "Florida", permitRequired: true, notes: "VHC (Venomous/Hazardous Class) permit required with 1000+ documented hours." },
        { state: "Texas", permitRequired: true, notes: "Dangerous Wild Animal (DWA) permit required for large constrictors." },
        { state: "California", permitRequired: true, notes: "Strict prohibitions on most native and many exotic venomous species." }
      ],
      faqs: [
        { question: "Is this animal safe for kids?", answer: "Absolutely not for Category 5 (Reptiles). They are observation-only species with high risk profiles." },
        { question: "What is the monthly food cost?", answer: "$40 - $100 depending on specialized feeder insects or frozen/thawed rodents." },
        { question: "What is the lifespan?", answer: "Expect a 15-40 year commitment depending on the specific genus." }
      ]
    },
    resources: [
      { name: "US Association of Reptile Keepers", url: "https://usark.org", description: "The leading advocate for reptile enthusiasts." }
    ]
  },
  {
    id: 6,
    name: 'Farm Animals',
    slug: 'farm-animals',
    quote: "The heartbeat of the land.",
    image: 'https://images.unsplash.com/photo-1484557985045-edf25e08da73?auto=format&fit=crop&q=80&w=2000',
    description: "The heart of the homestead. Pasture grazers and barnyard friends living in rural bliss.",
    subCategories: ['Pasture Grazers', 'Barnyard Friends', 'Homestead Helpers'],
    safetyLevel: 'Beginner',
    effectType: 'Breeze',
    alternativeSlug: 'canines',
    encyclopedia: {
      regulation: "Agricultural zoning laws apply. Premises ID (PIN) required for movement.",
      husbandry: "Predator-proof fencing and multi-species rotational grazing.",
      metrics: { careDifficulty: 4, nutrition: 5, emotionalSupport: 8, timeCommitment: 20, spaceRequirement: 7 },
      harmonyMatch: 88,
      discordSnippet: "Social herd animals require a community. A solitary life in a suburban yard is a silent distress.",
      vaccinations: {
        core: ["CD&T (Clostridium & Tetanus)", "Rabies"],
        nonCore: ["Soremouth", "Caseous Lymphadenitis (CL)"]
      },
      licensing: "Sanctuary status requires non-profit agricultural filing.",
      stateSpecificLegal: [
        { state: "Florida", permitRequired: false, notes: "Zoning is the primary barrier; check county rural vs urban codes." },
        { state: "Ohio", permitRequired: false, notes: "Robust agricultural heritage with friendly livestock ordinances." }
      ],
      faqs: [
        { question: "Can I travel with this animal?", answer: "Interstate movement requires CVI (Certificate of Veterinary Inspection) and Scrapie tags." },
        { question: "Daily care time?", answer: "Plan for 2-3 hours for mucking, feeding, and water health checks." }
      ]
    },
    resources: [
      { name: "The Livestock Conservancy", url: "https://livestockconservancy.org", description: "Focusing on rare breed preservation." }
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: 'The Weight of the Wild: The Psychological Reality of Hazardous Animals.',
    excerpt: 'Exploring the cognitive demands and emotional toll of stewarding apex predators in a domestic context.',
    author: 'Dottie Darling',
    date: 'OCTOBER 14, 2024',
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&q=80&w=1200',
    content: `Owning a hazardous animal is not a hobby; it is a profound commitment to biological truth. Every predator we house at the sanctuary carries a legacy of instinct that cannot be trained away. Stewards must understand that their role is not one of a master, but of a vigilant host. The psychological demand is constant, requiring a level of situational awareness that borders on the professional.`
  },
  {
    id: '2',
    title: 'Beyond the Leash: Certifications Every Sanctuary Owner Needs.',
    excerpt: 'A comprehensive guide to professional training, behavioral therapy, and necessary legal documentation.',
    author: 'Sanctuary Staff',
    date: 'SEPTEMBER 28, 2024',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&q=80&w=1200',
    content: `From canine behavioral therapy to equestrian biomechanics, the path to stewardship is paved with certification. At Dottie’s, we recommend all prospective owners pursue local wildlife handling courses and basic veterinary emergency response training. Knowing the difference between a minor behavioral tic and a major safety breach is the cornerstone of harmony.`
  },
  {
    id: '3',
    title: 'Federal vs State: Navigating Licensing for Exotic Reptiles.',
    excerpt: 'Demystifying the complex web of USDA, CITES, and state-level wildlife regulations for exotic keepers.',
    author: 'Legal Counsel',
    date: 'AUGUST 12, 2024',
    image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=1200',
    content: `The legal landscape for exotic ownership is shifting. Federal CITES Appendix listings often conflict with state-level Class II wildlife permits. Our legal team breaks down the necessary steps to remain in compliance, ensuring that your sanctuary is protected from both ethical and legal perspectives.`
  }
];

export const DOTTIE_PHILOSOPHY = [
  "True sanctuary is not a place, but a relationship based on respect.",
  "Nature doesn't need to be tamed; it needs to be understood.",
  "Every animal carries the wisdom of a thousand generations.",
  "Our hands provide the care, but their hearts provide the lesson."
];

export const APP_THEME = {
  colors: {
    obsidian: '#020202',
    cream: '#F5F5DC',
    gold: '#D4AF37',
    hazard: '#DC2626',
    soul: '#F5F5DC',
    growth: '#10B981',
    compromise: '#F59E0B',
    discord: '#991B1B'
  }
};


export type SafetyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Hazardous';
export type EffectType = 'Ripples' | 'Breeze' | 'Rain';
export type ExperienceLevel = 'Beginner' | 'Competent' | 'Professional' | 'Master';
export type SpaceAvailability = 'Apartment' | 'Small Yard' | 'Acreage' | 'Ranch';

export interface Metrics {
  careDifficulty: number;
  nutrition: number;
  emotionalSupport: number;
  timeCommitment: number;
  spaceRequirement: number;
}

export interface Resource {
  name: string;
  url: string;
  description: string;
}

export interface StateRegulation {
  state: string;
  permitRequired: boolean;
  notes: string;
}

export interface FAQEntry {
  question: string;
  answer: string;
}

export interface EncyclopediaEntry {
  regulation: string;
  husbandry: string;
  metrics: Metrics;
  harmonyMatch: number;
  vaccinations?: {
    core: string[];
    nonCore: string[];
  };
  licensing?: string;
  stateSpecificLegal?: StateRegulation[];
  faqs?: FAQEntry[];
  discordSnippet?: string;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
  quote: string;
  image: string;
  description: string;
  subCategories?: string[];
  weatherEffect?: 'mist' | 'none';
  safetyLevel?: SafetyLevel;
  effectType?: EffectType;
  encyclopedia?: EncyclopediaEntry;
  resources?: Resource[];
  alternativeSlug?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
}

export interface UserProfile {
  experience: ExperienceLevel;
  space: SpaceAvailability;
  time: number; // Hours per week
}

export interface MatchResult {
  score: number;
  tier: 'Soul' | 'Growth' | 'Compromise' | 'Discord';
  label: string;
  description: string;
  color: string;
  advice?: string;
}

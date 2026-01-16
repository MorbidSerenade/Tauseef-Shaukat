
import { useMemo } from 'react';
import { UserProfile, Category, ExperienceLevel, SpaceAvailability, MatchResult } from './types';

export const useMatchEngine = (profile: UserProfile, category: Category): MatchResult => {
  return useMemo(() => {
    if (!category.encyclopedia) {
      return {
        score: 0,
        tier: 'Discord',
        label: 'No Data',
        description: 'Encyclopedia data missing.',
        color: '#991B1B'
      };
    }

    const metrics = category.encyclopedia.metrics;

    // Numerical Mapping for Weights
    const expValue: Record<ExperienceLevel, number> = { 'Beginner': 2, 'Competent': 5, 'Professional': 8, 'Master': 10 };
    const spaceValue: Record<SpaceAvailability, number> = { 'Apartment': 1, 'Small Yard': 3, 'Acreage': 7, 'Ranch': 10 };

    // 1. Experience Score (50%)
    let expScore = 100;
    const diffGapExp = metrics.careDifficulty - expValue[profile.experience];
    if (diffGapExp > 0) {
      expScore = Math.max(0, 100 - (diffGapExp * 25));
    }

    // 2. Space Score (30%)
    let spaceScore = 100;
    const diffGapSpace = metrics.spaceRequirement - spaceValue[profile.space];
    if (diffGapSpace > 0) {
      spaceScore = Math.max(0, 100 - (diffGapSpace * 15));
    }

    // 3. Time Score (20%)
    let timeScore = 100;
    const diffGapTime = metrics.timeCommitment - profile.time;
    if (diffGapTime > 0) {
      timeScore = Math.max(0, 100 - (diffGapTime * 10));
    }

    // Final Weighted Score
    let finalScore = Math.round((expScore * 0.5) + (spaceScore * 0.3) + (timeScore * 0.2));

    // Hard Safety Filter for Hazardous animals
    if (category.safetyLevel === 'Hazardous' && profile.experience === 'Beginner') {
      finalScore = Math.min(finalScore, 15);
    }

    // Tier Logic
    if (finalScore >= 85) {
      return {
        score: finalScore,
        tier: 'Soul',
        label: 'The Soul Match',
        description: 'A rare and beautiful alignment. Your lifestyle and experience provide the perfect sanctuary for this spirit to thrive.',
        color: '#D4AF37'
      };
    } else if (finalScore >= 60) {
      return {
        score: finalScore,
        tier: 'Growth',
        label: 'The Growth Match',
        description: 'A strong foundation exists, but adjustments are needed. Are you prepared to evolve your daily rhythm for their needs?',
        color: '#10B981'
      };
    } else if (finalScore >= 40) {
      return {
        score: finalScore,
        tier: 'Compromise',
        label: 'The Compromise',
        description: 'Proceed with caution. There is a significant gap between your current lifestyle and this animal\'s requirements. Expert guidance is mandatory.',
        color: '#F59E0B'
      };
    } else {
      return {
        score: finalScore,
        tier: 'Discord',
        label: 'The Discord',
        description: 'Nature is telling us "not yet." For the safety of your home and the peace of the animal, Dottie recommends a lower-tier category.',
        color: '#991B1B',
        advice: category.encyclopedia.discordSnippet
      };
    }
  }, [profile, category]);
};

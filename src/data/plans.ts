import type { GardenPlan } from '../types';
import { PLANTS } from './plants';

const getPlants = (...ids: string[]) =>
  ids.map((id) => PLANTS.find((p) => p.id === id)!).filter(Boolean);

export const GARDEN_PLANS: GardenPlan[] = [
  {
    id: 'starter-raised-bed',
    title: 'Classic Raised Bed Starter',
    description: 'Two 4×8 ft raised beds packed with the most beginner-friendly vegetables.',
    whyItFits:
      'Raised beds are the easiest way to start because you control the soil, weeds are minimal, and bending is reduced. This plan gives you variety without overwhelm.',
    plants: getPlants('tomato', 'basil', 'lettuce', 'pepper'),
    bedCount: 2,
    bedSizeFt: '4 × 8 ft',
    estimatedCost: 220,
    maintenanceLevel: 'low',
    tags: ['vegetables', 'raised-bed', 'beginner', 'full-sun'],
  },
  {
    id: 'container-herb-patio',
    title: 'Sunny Patio Herb Garden',
    description: 'Five containers on your patio or balcony with fresh herbs all season.',
    whyItFits:
      'Perfect for small spaces with no yard. Containers are easy to move, need minimal soil, and herbs are forgiving. You\'ll have fresh flavor at arm\'s reach.',
    plants: getPlants('basil', 'mint', 'lavender', 'lettuce'),
    bedCount: 5,
    bedSizeFt: '12–16 inch pots',
    estimatedCost: 95,
    maintenanceLevel: 'low',
    tags: ['herbs', 'container', 'patio', 'part-sun'],
  },
  {
    id: 'low-bending-elevated',
    title: 'Low-Bending Elevated Garden',
    description: 'Tall raised beds at waist height so you never need to kneel or bend.',
    whyItFits:
      'Designed for comfort. Elevated beds mean no bending, no kneeling, and easy reach from a chair or standing. Everything is at the right height for you.',
    plants: getPlants('tomato', 'lettuce', 'carrot', 'basil'),
    bedCount: 1,
    bedSizeFt: '2 × 6 ft elevated (waist height)',
    estimatedCost: 310,
    maintenanceLevel: 'low',
    tags: ['accessibility', 'low-bending', 'elevated', 'vegetables'],
  },
  {
    id: 'summer-abundance',
    title: 'Summer Abundance Garden',
    description: 'A full backyard patch with summer favorites that produce heavily all season.',
    whyItFits:
      'Great if you have space and want a rewarding, productive garden. These plants thrive together and will give you something to harvest every week.',
    plants: getPlants('tomato', 'zucchini', 'pepper', 'basil', 'carrot'),
    bedCount: 1,
    bedSizeFt: '8 × 12 ft patch',
    estimatedCost: 160,
    maintenanceLevel: 'medium',
    tags: ['vegetables', 'backyard', 'full-sun', 'abundant'],
  },
  {
    id: 'low-maintenance-beauty',
    title: 'Low-Maintenance & Beautiful',
    description: 'Mostly self-sufficient plants that look great and need minimal attention.',
    whyItFits:
      'If you want a garden that mostly takes care of itself, this is it. Lavender and zucchini are nearly fool-proof, and you\'ll still get herbs for cooking.',
    plants: getPlants('lavender', 'mint', 'zucchini', 'basil'),
    bedCount: 3,
    bedSizeFt: 'Mixed: 2 containers + 1 small bed',
    estimatedCost: 130,
    maintenanceLevel: 'low',
    tags: ['low-maintenance', 'mixed', 'beginner', 'flowers'],
  },
];

export const getRecommendedPlan = (
  goal: string | null,
  gardenType: string | null,
  mobilityNeeds: string[]
): GardenPlan => {
  if (mobilityNeeds.includes('low-bending') || mobilityNeeds.includes('easy-reach')) {
    return GARDEN_PLANS.find((p) => p.id === 'low-bending-elevated')!;
  }
  if (gardenType === 'container') {
    return GARDEN_PLANS.find((p) => p.id === 'container-herb-patio')!;
  }
  if (goal === 'low-maintenance') {
    return GARDEN_PLANS.find((p) => p.id === 'low-maintenance-beauty')!;
  }
  if (goal === 'herbs') {
    return GARDEN_PLANS.find((p) => p.id === 'container-herb-patio')!;
  }
  return GARDEN_PLANS.find((p) => p.id === 'starter-raised-bed')!;
};

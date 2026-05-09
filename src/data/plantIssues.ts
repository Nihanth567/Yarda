import type { PlantIssue } from '../types';

export const PLANT_ISSUES: PlantIssue[] = [
  {
    id: 'aphids',
    name: 'Aphids',
    plainExplanation:
      'These are tiny soft-bodied insects — often green, black, or white — that cluster on stems and under leaves. They suck sap from your plant and can spread quickly.',
    confidence: 87,
    urgency: 'medium',
    nextSteps: [
      'Spray leaves with a strong stream of water to knock them off',
      'Mix 1 teaspoon dish soap with 1 quart of water and spray on affected areas',
      'Check back in 3 days — repeat if you still see them',
      'Avoid pesticides unless the problem persists, as they can harm helpful insects',
    ],
    suggestedProductIds: ['neem-oil'],
  },
  {
    id: 'yellow-leaves',
    name: 'Yellow Leaves',
    plainExplanation:
      'Yellow leaves usually mean the plant is getting too much water, not enough nutrients, or too little sun. It\'s rarely an emergency, but worth addressing.',
    confidence: 74,
    urgency: 'low',
    nextSteps: [
      'Check if the soil is soggy — if so, let it dry out before watering again',
      'Make sure the plant is getting at least 6 hours of sunlight',
      'If the soil is dry, water more consistently',
      'Remove the yellowed leaves so the plant doesn\'t spend energy on them',
    ],
  },
  {
    id: 'powdery-mildew',
    name: 'Powdery Mildew',
    plainExplanation:
      'This white powdery coating on leaves is a fungal issue. It looks alarming but is usually manageable. It thrives in humid conditions with poor airflow.',
    confidence: 91,
    urgency: 'medium',
    nextSteps: [
      'Remove and dispose of heavily infected leaves (don\'t compost them)',
      'Spray with a mix of 1 tablespoon baking soda + 1 quart water + a few drops of dish soap',
      'Water at the base of the plant, not on the leaves',
      'Make sure there\'s good spacing between plants for airflow',
    ],
    suggestedProductIds: ['neem-oil'],
  },
  {
    id: 'blossom-end-rot',
    name: 'Blossom End Rot',
    plainExplanation:
      'You\'ll see a dark, sunken spot on the bottom of tomatoes or peppers. This is caused by inconsistent watering and calcium uptake issues — not a disease, so it won\'t spread.',
    confidence: 93,
    urgency: 'low',
    nextSteps: [
      'Water consistently — aim for the same amount at the same time each day',
      'Add mulch around the base to keep soil moisture even',
      'Remove affected fruit so the plant can focus on healthy ones',
      'Avoid over-fertilizing with nitrogen, which can block calcium',
    ],
  },
  {
    id: 'wilting',
    name: 'Wilting or Drooping',
    plainExplanation:
      'Your plant looks sad and droopy. This is most commonly caused by heat, under-watering, or (less often) over-watering. Check the soil first before watering.',
    confidence: 78,
    urgency: 'medium',
    nextSteps: [
      'Check soil moisture — stick your finger 2 inches in. Dry? Water now. Wet? Don\'t water.',
      'If it\'s a very hot day, wait until evening — plants sometimes droop from heat alone',
      'Water deeply at the base, not just a splash on top',
      'If the plant doesn\'t recover after watering, check the roots for rot (they\'ll be brown and mushy)',
    ],
  },
];

export const getMockDiagnosis = (): PlantIssue =>
  PLANT_ISSUES[Math.floor(Math.random() * PLANT_ISSUES.length)];

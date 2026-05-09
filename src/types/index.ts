export type GardenType = 'raised-bed' | 'container' | 'backyard-patch';
export type SunLevel = 'full-sun' | 'part-sun' | 'shade';
export type GardeningGoal = 'vegetables' | 'herbs' | 'flowers' | 'low-maintenance';
export type MobilityNeed = 'easy-reach' | 'low-bending' | 'low-effort' | 'simple-upkeep';
export type BudgetRange = 'under-100' | '100-250' | '250-500' | '500-plus';
export type ShoppingPreference = 'online' | 'in-store' | 'both';
export type TextSize = 'normal' | 'large' | 'xlarge';

export interface OnboardingAnswers {
  gardenType: GardenType | null;
  spaceSize: string;
  sunLevel: SunLevel | null;
  goal: GardeningGoal | null;
  mobilityNeeds: MobilityNeed[];
  location: string;
  budget: BudgetRange | null;
  shoppingPreference: ShoppingPreference | null;
}

export interface Plant {
  id: string;
  name: string;
  emoji: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  wateringFrequency: string;
  sunNeeds: string;
  harvestTime: string;
  companionsWith: string[];
  spacingInches: number;
  color: string; // for grid visualization
  tips: string[];
}

export interface GardenPlan {
  id: string;
  title: string;
  description: string;
  whyItFits: string;
  plants: Plant[];
  bedCount: number;
  bedSizeFt: string;
  estimatedCost: number;
  maintenanceLevel: 'low' | 'medium' | 'high';
  tags: string[];
}

export interface MaterialItem {
  id: string;
  name: string;
  category: 'beds-containers' | 'soil' | 'compost' | 'plants-seeds' | 'tools' | 'supports' | 'fertilizer' | 'mulch' | 'accessibility';
  quantity: number;
  unit: string;
  estimatedPrice: number;
  whyNeeded: string;
  beginnerNote: string;
  isBestValue?: boolean;
  affiliateReady?: boolean;
  retailers: {
    name: 'Home Depot' | "Lowe's" | 'Amazon' | 'Local Nursery';
    url: string; // placeholder affiliate-ready URL
    inStock: boolean;
  }[];
  included: boolean; // user can uncheck to remove
}

export interface WeeklyTask {
  id: string;
  title: string;
  description: string;
  plantId?: string;
  completed: boolean;
  category: 'water' | 'feed' | 'prune' | 'harvest' | 'plant' | 'inspect' | 'support';
  urgency: 'today' | 'this-week' | 'optional';
  skipConsequence: string;
}

export interface PlantIssue {
  id: string;
  name: string;
  plainExplanation: string;
  confidence: number;
  urgency: 'low' | 'medium' | 'high';
  nextSteps: string[];
  suggestedProductIds?: string[];
}

export interface GridCell {
  id: string;
  row: number;
  col: number;
  plantId: string | null;
  bedId: string | null;
  label?: string;
}

export interface AccessibilitySettings {
  textSize: TextSize;
  highContrast: boolean;
  simplifiedMode: boolean;
  readAloud: boolean;
  reduceMotion: boolean;
  largeButtons: boolean;
}

export interface AppState {
  currentScreen: Screen;
  onboarding: OnboardingAnswers;
  gardenPlan: GardenPlan | null;
  materials: MaterialItem[];
  weeklyTasks: WeeklyTask[];
  gridCells: GridCell[];
  accessibilitySettings: AccessibilitySettings;
  onboardingComplete: boolean;
}

export type Screen =
  | 'welcome'
  | 'dashboard'
  | 'garden-plan'
  | 'visualize'
  | 'materials'
  | 'weekly-care'
  | 'plant-help'
  | 'accessibility';

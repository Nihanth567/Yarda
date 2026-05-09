import React, { createContext, useContext, useReducer } from 'react';
import type { AppState, Screen, OnboardingAnswers, MaterialItem, GridCell, AccessibilitySettings, GardenPlan } from '../types';
import { BASE_MATERIALS } from '../data/materials';
import { WEEKLY_TASKS } from '../data/tasks';

const DEFAULT_GRID_CELLS: GridCell[] = Array.from({ length: 64 }, (_, i) => ({
  id: `cell-${i}`,
  row: Math.floor(i / 8),
  col: i % 8,
  plantId: null,
  bedId: null,
}));

const initialState: AppState = {
  currentScreen: 'welcome',
  onboarding: {
    gardenType: null,
    spaceSize: '',
    sunLevel: null,
    goal: null,
    mobilityNeeds: [],
    location: '',
    budget: null,
    shoppingPreference: null,
  },
  gardenPlan: null,
  materials: BASE_MATERIALS,
  weeklyTasks: WEEKLY_TASKS,
  gridCells: DEFAULT_GRID_CELLS,
  accessibilitySettings: {
    textSize: 'normal',
    highContrast: false,
    simplifiedMode: false,
    readAloud: false,
    reduceMotion: false,
    largeButtons: false,
  },
  onboardingComplete: false,
};

type Action =
  | { type: 'NAVIGATE'; screen: Screen }
  | { type: 'SET_ONBOARDING'; answers: Partial<OnboardingAnswers> }
  | { type: 'SET_PLAN'; plan: GardenPlan }
  | { type: 'COMPLETE_ONBOARDING' }
  | { type: 'TOGGLE_MATERIAL'; id: string }
  | { type: 'SET_MATERIALS'; materials: MaterialItem[] }
  | { type: 'TOGGLE_TASK'; id: string }
  | { type: 'PLACE_PLANT'; cellId: string; plantId: string | null }
  | { type: 'UPDATE_ACCESSIBILITY'; settings: Partial<AccessibilitySettings> };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'NAVIGATE':
      return { ...state, currentScreen: action.screen };
    case 'SET_ONBOARDING':
      return { ...state, onboarding: { ...state.onboarding, ...action.answers } };
    case 'SET_PLAN':
      return { ...state, gardenPlan: action.plan };
    case 'COMPLETE_ONBOARDING':
      return { ...state, onboardingComplete: true, currentScreen: 'dashboard' };
    case 'TOGGLE_MATERIAL':
      return {
        ...state,
        materials: state.materials.map((m) =>
          m.id === action.id ? { ...m, included: !m.included } : m
        ),
      };
    case 'SET_MATERIALS':
      return { ...state, materials: action.materials };
    case 'TOGGLE_TASK':
      return {
        ...state,
        weeklyTasks: state.weeklyTasks.map((t) =>
          t.id === action.id ? { ...t, completed: !t.completed } : t
        ),
      };
    case 'PLACE_PLANT':
      return {
        ...state,
        gridCells: state.gridCells.map((c) =>
          c.id === action.cellId ? { ...c, plantId: action.plantId } : c
        ),
      };
    case 'UPDATE_ACCESSIBILITY':
      return {
        ...state,
        accessibilitySettings: { ...state.accessibilitySettings, ...action.settings },
      };
    default:
      return state;
  }
}

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export function useNav() {
  const { dispatch } = useApp();
  return (screen: Screen) => dispatch({ type: 'NAVIGATE', screen });
}

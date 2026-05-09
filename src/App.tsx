import { useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Welcome } from './components/screens/Welcome';
import { Dashboard } from './components/screens/Dashboard';
import { GardenPlan } from './components/screens/GardenPlan';
import { Visualize } from './components/screens/Visualize';
import { Materials } from './components/screens/Materials';
import { WeeklyCare } from './components/screens/WeeklyCare';
import { PlantHelp } from './components/screens/PlantHelp';
import { Accessibility } from './components/screens/Accessibility';
import { BottomNav } from './components/common/BottomNav';

function AppShell() {
  const { state } = useApp();
  const { currentScreen, onboardingComplete, accessibilitySettings: a11y } = state;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('high-contrast', a11y.highContrast);
    root.classList.toggle('reduce-motion', a11y.reduceMotion);
    root.classList.remove('text-size-large', 'text-size-xlarge');
    if (a11y.textSize === 'large') root.classList.add('text-size-large');
    if (a11y.textSize === 'xlarge') root.classList.add('text-size-xlarge');
  }, [a11y.highContrast, a11y.reduceMotion, a11y.textSize]);

  const renderScreen = () => {
    if (!onboardingComplete) return <Welcome />;
    switch (currentScreen) {
      case 'dashboard':    return <Dashboard />;
      case 'garden-plan':  return <GardenPlan />;
      case 'visualize':    return <Visualize />;
      case 'materials':    return <Materials />;
      case 'weekly-care':  return <WeeklyCare />;
      case 'plant-help':   return <PlantHelp />;
      case 'accessibility':return <Accessibility />;
      default:             return <Dashboard />;
    }
  };

  return (
    <div className="max-w-lg mx-auto min-h-dvh relative bg-[#faf6ef] shadow-[0_0_60px_rgba(0,0,0,0.08)]">
      <main>{renderScreen()}</main>
      <BottomNav />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

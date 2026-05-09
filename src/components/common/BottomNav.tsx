import { Home, Leaf, Grid3X3, ShoppingCart, Calendar, Camera, Settings } from 'lucide-react';
import { useApp, useNav } from '../../context/AppContext';
import type { Screen } from '../../types';

const NAV_ITEMS: { screen: Screen; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }[] = [
  { screen: 'dashboard', label: 'Home', icon: Home },
  { screen: 'garden-plan', label: 'Plan', icon: Leaf },
  { screen: 'visualize', label: 'Layout', icon: Grid3X3 },
  { screen: 'materials', label: 'Shop', icon: ShoppingCart },
  { screen: 'weekly-care', label: 'Care', icon: Calendar },
  { screen: 'plant-help', label: 'Help', icon: Camera },
  { screen: 'accessibility', label: 'Settings', icon: Settings },
];

export function BottomNav() {
  const { state } = useApp();
  const navigate = useNav();

  if (!state.onboardingComplete) return null;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#e5e0d6] safe-bottom"
      aria-label="Main navigation"
    >
      <div className="flex items-stretch max-w-lg mx-auto">
        {NAV_ITEMS.map(({ screen, label, icon: Icon }) => {
          const isActive = state.currentScreen === screen;
          return (
            <button
              key={screen}
              onClick={() => navigate(screen)}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
              className={[
                'flex-1 flex flex-col items-center justify-center py-2 gap-0.5 min-h-[56px] transition-colors duration-150 focus-visible:bg-[#f0ebe0] focus-visible:outline-none',
                isActive
                  ? 'text-[#4d7a52]'
                  : 'text-[#9ca3af] hover:text-[#4d7a52]',
              ].join(' ')}
            >
              <Icon size={22} className={isActive ? 'stroke-[2.5]' : 'stroke-[1.8]'} />
              <span className={['text-[10px] font-medium leading-none', isActive ? 'font-bold' : ''].join(' ')}>
                {label}
              </span>
              {isActive && (
                <span className="absolute top-0 left-0 right-0 h-0.5 bg-[#4d7a52] rounded-b-full" />
              )}
            </button>
          );
        })}
      </div>
      {/* iOS safe area spacer */}
      <div className="h-safe-bottom bg-white" />
    </nav>
  );
}

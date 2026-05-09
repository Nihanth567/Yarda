import { useState } from 'react';
import { ChevronRight, ChevronLeft, Check, Sprout } from 'lucide-react';
import { Button } from '../common/Button';
import { Card } from '../common/Card';
import { useApp } from '../../context/AppContext';
import { getRecommendedPlan } from '../../data/plans';
import type { GardenType, SunLevel, GardeningGoal, MobilityNeed, BudgetRange, ShoppingPreference } from '../../types';

const TOTAL_STEPS = 5;

function OptionButton({
  selected,
  onClick,
  emoji,
  label,
  description,
}: {
  selected: boolean;
  onClick: () => void;
  emoji?: string;
  label: string;
  description?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        'w-full text-left p-4 rounded-2xl border-2 transition-all duration-150 flex items-start gap-3 min-h-[64px]',
        selected
          ? 'border-[#4d7a52] bg-[#edf5ee] shadow-sm'
          : 'border-[#e5e0d6] bg-white hover:border-[#7a9e7e] hover:bg-[#f5f5f5]',
      ].join(' ')}
    >
      {emoji && <span className="text-2xl shrink-0 mt-0.5">{emoji}</span>}
      <div className="flex-1">
        <div className="font-semibold text-[#1a1a1a] text-base">{label}</div>
        {description && <div className="text-sm text-[#6b7280] mt-0.5">{description}</div>}
      </div>
      <div
        className={[
          'w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 mt-0.5 transition-colors',
          selected ? 'border-[#4d7a52] bg-[#4d7a52]' : 'border-[#d1d5db] bg-white',
        ].join(' ')}
      >
        {selected && <Check size={14} color="white" strokeWidth={3} />}
      </div>
    </button>
  );
}

function MultiOptionButton({
  selected,
  onClick,
  emoji,
  label,
  description,
}: {
  selected: boolean;
  onClick: () => void;
  emoji?: string;
  label: string;
  description?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        'w-full text-left p-4 rounded-2xl border-2 transition-all duration-150 flex items-start gap-3',
        selected
          ? 'border-[#4d7a52] bg-[#edf5ee]'
          : 'border-[#e5e0d6] bg-white hover:border-[#7a9e7e]',
      ].join(' ')}
    >
      {emoji && <span className="text-2xl shrink-0">{emoji}</span>}
      <div className="flex-1">
        <div className="font-semibold text-[#1a1a1a]">{label}</div>
        {description && <div className="text-sm text-[#6b7280] mt-0.5">{description}</div>}
      </div>
      <div
        className={[
          'w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 transition-colors',
          selected ? 'border-[#4d7a52] bg-[#4d7a52]' : 'border-[#d1d5db] bg-white',
        ].join(' ')}
      >
        {selected && <Check size={13} color="white" strokeWidth={3} />}
      </div>
    </button>
  );
}

export function Welcome() {
  const { state, dispatch } = useApp();
  const [step, setStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const { onboarding } = state;

  const canProceed = () => {
    switch (step) {
      case 0: return true; // intro
      case 1: return onboarding.gardenType !== null && onboarding.sunLevel !== null;
      case 2: return onboarding.goal !== null;
      case 3: return onboarding.budget !== null;
      case 4: return onboarding.location.trim().length > 0;
      default: return true;
    }
  };

  const handleNext = async () => {
    if (step < TOTAL_STEPS - 1) {
      setStep((s) => s + 1);
    } else {
      // Generate plan and complete onboarding
      setIsGenerating(true);
      // Simulate async plan generation (future: API call here)
      await new Promise((r) => setTimeout(r, 1200));
      const plan = getRecommendedPlan(
        onboarding.goal,
        onboarding.gardenType,
        onboarding.mobilityNeeds
      );
      dispatch({ type: 'SET_PLAN', plan });
      dispatch({ type: 'COMPLETE_ONBOARDING' });
    }
  };

  const handleBack = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const toggleMobility = (need: MobilityNeed) => {
    const current = onboarding.mobilityNeeds;
    const updated = current.includes(need)
      ? current.filter((n) => n !== need)
      : [...current, need];
    dispatch({ type: 'SET_ONBOARDING', answers: { mobilityNeeds: updated } });
  };

  return (
    <div className="min-h-dvh bg-[#faf6ef] flex flex-col">
      {/* Header */}
      <div className="px-5 pt-10 pb-4">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-10 h-10 bg-[#4d7a52] rounded-xl flex items-center justify-center">
            <Sprout size={22} color="white" />
          </div>
          <span className="text-2xl font-bold text-[#1a1a1a] tracking-tight">Yarda</span>
        </div>

        {/* Progress */}
        {step > 0 && (
          <div className="mb-2">
            <div className="flex gap-1.5">
              {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
                <div
                  key={i}
                  className={[
                    'flex-1 h-1.5 rounded-full transition-all duration-300',
                    i < step ? 'bg-[#4d7a52]' : i === step - 1 ? 'bg-[#7a9e7e]' : 'bg-[#e5e0d6]',
                  ].join(' ')}
                />
              ))}
            </div>
            <p className="text-xs text-[#9ca3af] mt-1.5">Step {step} of {TOTAL_STEPS}</p>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 px-5 pb-6 overflow-y-auto animate-fade-in">
        {/* Step 0: Intro */}
        {step === 0 && (
          <div className="max-w-sm">
            <div className="text-6xl mb-5">🌱</div>
            <h2 className="text-3xl font-bold text-[#1a1a1a] leading-tight mb-3">
              Your garden starts here.
            </h2>
            <p className="text-lg text-[#4a4a4a] leading-relaxed mb-4">
              Yarda helps you go from "I want a garden" to knowing exactly what to plant, where to put it, and what to buy.
            </p>
            <p className="text-base text-[#6b7280] leading-relaxed mb-8">
              It only takes 2 minutes. We'll ask a few simple questions and create a starter plan just for you — no gardening experience needed.
            </p>

            <Card variant="accent" padding="md" className="mb-6">
              <div className="flex items-start gap-3">
                <span className="text-2xl">✅</span>
                <div>
                  <div className="font-semibold text-[#1a1a1a] mb-1">What you'll get</div>
                  <ul className="space-y-1 text-sm text-[#4a4a4a]">
                    <li>• A personalized garden plan</li>
                    <li>• A full shopping list with prices</li>
                    <li>• Step-by-step weekly care tasks</li>
                    <li>• Help when something looks wrong</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Step 1: Garden type + sun */}
        {step === 1 && (
          <div>
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-1">What kind of garden?</h2>
            <p className="text-[#6b7280] mb-5">No wrong answers — we'll work with whatever you have.</p>

            <div className="space-y-3 mb-6">
              {[
                { value: 'raised-bed' as GardenType, emoji: '🪵', label: 'Raised bed', description: 'A box filled with good soil — easiest for beginners' },
                { value: 'container' as GardenType, emoji: '🪴', label: 'Containers / pots', description: 'Great for patios, balconies, or small spaces' },
                { value: 'backyard-patch' as GardenType, emoji: '🌿', label: 'Backyard patch', description: 'A section of your yard or lawn' },
              ].map((opt) => (
                <OptionButton
                  key={opt.value}
                  selected={onboarding.gardenType === opt.value}
                  onClick={() => dispatch({ type: 'SET_ONBOARDING', answers: { gardenType: opt.value } })}
                  emoji={opt.emoji}
                  label={opt.label}
                  description={opt.description}
                />
              ))}
            </div>

            <h3 className="text-lg font-semibold text-[#1a1a1a] mb-3">How much sun does your spot get?</h3>
            <div className="space-y-3 mb-6">
              {[
                { value: 'full-sun' as SunLevel, emoji: '☀️', label: 'Full sun', description: 'More than 6 hours of direct sun daily' },
                { value: 'part-sun' as SunLevel, emoji: '⛅', label: 'Part sun / shade', description: '3–6 hours of sun daily' },
                { value: 'shade' as SunLevel, emoji: '🌥️', label: 'Mostly shade', description: 'Less than 3 hours of direct sun' },
              ].map((opt) => (
                <OptionButton
                  key={opt.value}
                  selected={onboarding.sunLevel === opt.value}
                  onClick={() => dispatch({ type: 'SET_ONBOARDING', answers: { sunLevel: opt.value } })}
                  emoji={opt.emoji}
                  label={opt.label}
                  description={opt.description}
                />
              ))}
            </div>

            <h3 className="text-lg font-semibold text-[#1a1a1a] mb-3">Any comfort or mobility preferences? <span className="text-sm font-normal text-[#9ca3af]">(Optional, pick any)</span></h3>
            <div className="space-y-3">
              {[
                { value: 'easy-reach' as MobilityNeed, emoji: '🦾', label: 'Easy reach', description: 'I prefer not to stretch or reach far' },
                { value: 'low-bending' as MobilityNeed, emoji: '🪑', label: 'Low bending', description: 'Kneeling or bending is difficult for me' },
                { value: 'low-effort' as MobilityNeed, emoji: '😌', label: 'Low effort', description: 'I want a simple, relaxed routine' },
                { value: 'simple-upkeep' as MobilityNeed, emoji: '🕐', label: 'Simple upkeep', description: 'I\'d like to spend 15–30 min/week max' },
              ].map((opt) => (
                <MultiOptionButton
                  key={opt.value}
                  selected={onboarding.mobilityNeeds.includes(opt.value)}
                  onClick={() => toggleMobility(opt.value)}
                  emoji={opt.emoji}
                  label={opt.label}
                  description={opt.description}
                />
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Goal */}
        {step === 2 && (
          <div>
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-1">What do you most want to grow?</h2>
            <p className="text-[#6b7280] mb-5">This helps us pick plants that match your goals.</p>

            <div className="space-y-3">
              {[
                { value: 'vegetables' as GardeningGoal, emoji: '🥕', label: 'Vegetables', description: 'Tomatoes, peppers, lettuce, zucchini, and more' },
                { value: 'herbs' as GardeningGoal, emoji: '🌿', label: 'Fresh herbs', description: 'Basil, mint, lavender, and herbs for cooking' },
                { value: 'flowers' as GardeningGoal, emoji: '🌸', label: 'Flowers & beauty', description: 'Pretty plants that attract butterflies and bees' },
                { value: 'low-maintenance' as GardeningGoal, emoji: '😊', label: 'Low-maintenance mix', description: 'Plants that mostly take care of themselves' },
              ].map((opt) => (
                <OptionButton
                  key={opt.value}
                  selected={onboarding.goal === opt.value}
                  onClick={() => dispatch({ type: 'SET_ONBOARDING', answers: { goal: opt.value } })}
                  emoji={opt.emoji}
                  label={opt.label}
                  description={opt.description}
                />
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Budget + Shopping */}
        {step === 3 && (
          <div>
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-1">What's your starter budget?</h2>
            <p className="text-[#6b7280] mb-5">We'll keep your shopping list within range. You can always adjust later.</p>

            <div className="space-y-3 mb-7">
              {[
                { value: 'under-100' as BudgetRange, emoji: '💚', label: 'Under $100', description: 'Container garden or simple herb setup' },
                { value: '100-250' as BudgetRange, emoji: '💛', label: '$100–$250', description: 'A nice raised bed with soil and starter plants' },
                { value: '250-500' as BudgetRange, emoji: '🧡', label: '$250–$500', description: 'Two raised beds fully set up, ready to grow' },
                { value: '500-plus' as BudgetRange, emoji: '🌟', label: '$500+', description: 'Premium setup with elevated beds and accessories' },
              ].map((opt) => (
                <OptionButton
                  key={opt.value}
                  selected={onboarding.budget === opt.value}
                  onClick={() => dispatch({ type: 'SET_ONBOARDING', answers: { budget: opt.value } })}
                  emoji={opt.emoji}
                  label={opt.label}
                  description={opt.description}
                />
              ))}
            </div>

            <h3 className="text-lg font-semibold text-[#1a1a1a] mb-3">How would you like to shop?</h3>
            <div className="space-y-3">
              {[
                { value: 'online' as ShoppingPreference, emoji: '📦', label: 'Order online', description: 'Delivered to my door from Amazon, Home Depot, etc.' },
                { value: 'in-store' as ShoppingPreference, emoji: '🛒', label: 'Visit a store', description: 'I\'ll go to Home Depot, Lowe\'s, or a local nursery' },
                { value: 'both' as ShoppingPreference, emoji: '🤝', label: 'Mix of both', description: 'Some online, some in-person — whatever works' },
              ].map((opt) => (
                <OptionButton
                  key={opt.value}
                  selected={onboarding.shoppingPreference === opt.value}
                  onClick={() => dispatch({ type: 'SET_ONBOARDING', answers: { shoppingPreference: opt.value } })}
                  emoji={opt.emoji}
                  label={opt.label}
                  description={opt.description}
                />
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Location */}
        {step === 4 && (
          <div>
            <h2 className="text-2xl font-bold text-[#1a1a1a] mb-1">Where are you gardening?</h2>
            <p className="text-[#6b7280] mb-5">We'll use your location to suggest the best planting times and local weather tips.</p>

            <div className="mb-5">
              <label htmlFor="location" className="block text-sm font-semibold text-[#4a4a4a] mb-2">
                City or ZIP code
              </label>
              <input
                id="location"
                type="text"
                inputMode="text"
                placeholder="e.g. Austin, TX or 78701"
                value={onboarding.location}
                onChange={(e) =>
                  dispatch({ type: 'SET_ONBOARDING', answers: { location: e.target.value } })
                }
                className="w-full text-lg border-2 border-[#e5e0d6] rounded-xl px-4 py-4 bg-white text-[#1a1a1a] placeholder:text-[#d1d5db] focus:outline-none focus:border-[#4d7a52] transition-colors"
              />
              <p className="text-sm text-[#9ca3af] mt-2">
                {/* Future: connect to weather API for real-time seasonal tips */}
                Used only to give you the right planting schedule.
              </p>
            </div>

            <Card variant="accent" padding="md">
              <div className="flex items-start gap-3">
                <span className="text-xl">📅</span>
                <div>
                  <div className="font-semibold text-[#166534] text-sm mb-1">Your plan is almost ready</div>
                  <div className="text-sm text-[#4a4a4a]">
                    Based on your answers, we're picking the perfect starter plants and creating your personalized garden plan.
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="px-5 pb-8 pt-3 bg-[#faf6ef] border-t border-[#e5e0d6]">
        <div className="max-w-sm mx-auto space-y-3">
          <Button
            size="xl"
            fullWidth
            onClick={handleNext}
            disabled={!canProceed()}
            loading={isGenerating}
            icon={isGenerating ? undefined : step < TOTAL_STEPS - 1 ? <ChevronRight size={22} /> : <Sprout size={22} />}
            iconPosition="right"
          >
            {isGenerating
              ? 'Creating your plan…'
              : step === 0
              ? 'Get started — it\'s free'
              : step === TOTAL_STEPS - 1
              ? 'Create my garden plan'
              : 'Continue'}
          </Button>

          {step > 0 && (
            <Button variant="ghost" size="md" fullWidth onClick={handleBack}>
              <ChevronLeft size={18} />
              Back
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { RefreshCw, ChevronDown, ChevronUp, ArrowLeftRight, Info } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { PageHeader } from '../common/PageHeader';
import { useApp, useNav } from '../../context/AppContext';
import { GARDEN_PLANS } from '../../data/plans';
import type { Plant } from '../../types';

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const PLANT_TIMELINES: Record<string, { plant: number[]; harvest: number[] }> = {
  tomato: { plant: [3, 4], harvest: [7, 8, 9] },
  basil: { plant: [4, 5], harvest: [6, 7, 8, 9] },
  lettuce: { plant: [3, 4, 8, 9], harvest: [5, 6, 10, 11] },
  pepper: { plant: [4, 5], harvest: [8, 9, 10] },
  carrot: { plant: [3, 4, 8], harvest: [6, 7, 11] },
  mint: { plant: [4, 5], harvest: [5, 6, 7, 8, 9] },
  zucchini: { plant: [4, 5], harvest: [7, 8, 9] },
  lavender: { plant: [4, 5], harvest: [6, 7, 8] },
};

function DifficultyDots({ level }: { level: 'easy' | 'medium' | 'hard' }) {
  const filled = level === 'easy' ? 1 : level === 'medium' ? 2 : 3;
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3].map((i) => (
        <div
          key={i}
          className={['w-2.5 h-2.5 rounded-full', i <= filled ? 'bg-[#4d7a52]' : 'bg-[#e5e0d6]'].join(' ')}
        />
      ))}
      <span className="text-xs text-[#6b7280] ml-1 capitalize">{level}</span>
    </div>
  );
}

function PlantCard({ plant }: { plant: Plant }) {
  const [expanded, setExpanded] = useState(false);
  const timeline = PLANT_TIMELINES[plant.id];

  return (
    <Card variant="default" padding="none">
      <button
        className="w-full text-left p-4 flex items-start gap-3"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
      >
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shrink-0"
          style={{ backgroundColor: plant.color + '20' }}
        >
          {plant.emoji}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-bold text-[#1a1a1a] text-base">{plant.name}</h3>
            {expanded ? <ChevronUp size={18} className="text-[#9ca3af] shrink-0" /> : <ChevronDown size={18} className="text-[#9ca3af] shrink-0" />}
          </div>
          <p className="text-sm text-[#6b7280] mt-0.5 line-clamp-2">{plant.description}</p>
          <div className="mt-2">
            <DifficultyDots level={plant.difficulty} />
          </div>
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 border-t border-[#f5f0e8] pt-3 space-y-3 animate-fade-in">
          {/* Stats grid */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Watering', value: plant.wateringFrequency },
              { label: 'Sun', value: plant.sunNeeds },
              { label: 'Harvest', value: plant.harvestTime },
            ].map(({ label, value }) => (
              <div key={label} className="bg-[#f5f0e8] rounded-xl p-2.5 text-center">
                <div className="text-xs text-[#6b7280] mb-0.5">{label}</div>
                <div className="text-xs font-semibold text-[#1a1a1a] leading-tight">{value}</div>
              </div>
            ))}
          </div>

          {/* Companion planting */}
          {plant.companionsWith.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs text-[#6b7280]">Grows well with:</span>
              {plant.companionsWith.map((id) => (
                <Badge key={id} label={id.charAt(0).toUpperCase() + id.slice(1)} variant="green" />
              ))}
            </div>
          )}

          {/* Season timeline */}
          {timeline && (
            <div>
              <div className="text-xs font-semibold text-[#4a4a4a] mb-2">Seasonal timeline</div>
              <div className="flex gap-0.5">
                {MONTH_NAMES.map((month, idx) => {
                  const isPlant = timeline.plant.includes(idx + 1);
                  const isHarvest = timeline.harvest.includes(idx + 1);
                  return (
                    <div key={month} className="flex-1 flex flex-col items-center gap-0.5">
                      <div
                        className={[
                          'w-full h-4 rounded-sm',
                          isHarvest ? 'bg-[#f59e0b]' : isPlant ? 'bg-[#4d7a52]' : 'bg-[#e5e0d6]',
                        ].join(' ')}
                        title={isHarvest ? 'Harvest' : isPlant ? 'Plant' : ''}
                      />
                      <div className="text-[8px] text-[#9ca3af]">{month[0]}</div>
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded-sm bg-[#4d7a52]" />
                  <span className="text-[10px] text-[#6b7280]">Plant</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2.5 h-2.5 rounded-sm bg-[#f59e0b]" />
                  <span className="text-[10px] text-[#6b7280]">Harvest</span>
                </div>
              </div>
            </div>
          )}

          {/* Tips */}
          {plant.tips && (
            <div className="bg-[#edf5ee] rounded-xl p-3">
              <div className="text-xs font-semibold text-[#4d7a52] mb-2 flex items-center gap-1">
                <Info size={12} />
                Beginner tips
              </div>
              <ul className="space-y-1">
                {plant.tips.map((tip, i) => (
                  <li key={i} className="text-xs text-[#4a4a4a] flex items-start gap-1.5">
                    <span className="text-[#4d7a52] shrink-0">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

export function GardenPlan() {
  const { state, dispatch } = useApp();
  const navigate = useNav();
  const { gardenPlan } = state;
  const [showSwitchModal, setShowSwitchModal] = useState(false);

  if (!gardenPlan) {
    return (
      <div className="flex items-center justify-center min-h-dvh">
        <div className="text-center p-6">
          <div className="text-4xl mb-3">🌱</div>
          <p className="text-[#6b7280]">No plan yet. Complete onboarding first.</p>
        </div>
      </div>
    );
  }

  const maintenanceColor = gardenPlan.maintenanceLevel === 'low' ? 'green' : gardenPlan.maintenanceLevel === 'medium' ? 'yellow' : 'red';

  const handleRegenerate = () => {
    // Future: call AI plan generation API here
    const plans = GARDEN_PLANS.filter((p) => p.id !== gardenPlan.id);
    const newPlan = plans[Math.floor(Math.random() * plans.length)];
    dispatch({ type: 'SET_PLAN', plan: newPlan });
  };

  const handleSwitchToEasier = () => {
    const easierPlan = GARDEN_PLANS.find((p) => p.id === 'low-maintenance-beauty') ?? GARDEN_PLANS[0];
    dispatch({ type: 'SET_PLAN', plan: easierPlan });
    setShowSwitchModal(false);
  };

  return (
    <div className="min-h-dvh bg-[#faf6ef] pb-24">
      <PageHeader
        title="Garden Plan"
        subtitle={gardenPlan.title}
        action={
          <Button
            variant="ghost"
            size="sm"
            onClick={handleRegenerate}
            icon={<RefreshCw size={16} />}
          >
            Regenerate
          </Button>
        }
      />

      <div className="px-4 pt-4 max-w-lg mx-auto space-y-4">
        {/* Plan hero */}
        <Card variant="elevated" padding="lg">
          <div className="flex items-start gap-3 mb-4">
            <div className="text-4xl">🌿</div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-[#1a1a1a]">{gardenPlan.title}</h2>
              <p className="text-sm text-[#6b7280] mt-1">{gardenPlan.description}</p>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            <div className="bg-[#f5f0e8] rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-[#4d7a52]">{gardenPlan.plants.length}</div>
              <div className="text-xs text-[#6b7280]">plants</div>
            </div>
            <div className="bg-[#f5f0e8] rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-[#4d7a52]">{gardenPlan.bedCount}</div>
              <div className="text-xs text-[#6b7280]">{gardenPlan.bedCount === 1 ? 'bed/area' : 'beds/areas'}</div>
            </div>
            <div className="bg-[#f5f0e8] rounded-xl p-3 text-center">
              <div className="text-xl font-bold text-[#4d7a52]">${gardenPlan.estimatedCost}</div>
              <div className="text-xs text-[#6b7280]">est. cost</div>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            <Badge label={`Maintenance: ${gardenPlan.maintenanceLevel}`} variant={maintenanceColor as 'green' | 'yellow' | 'red'} />
            <Badge label={gardenPlan.bedSizeFt} variant="gray" />
            {gardenPlan.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} label={tag} variant="gray" />
            ))}
          </div>

          {/* Why it fits */}
          <div className="bg-[#edf5ee] rounded-xl p-4">
            <div className="text-xs font-bold text-[#4d7a52] uppercase tracking-wide mb-1.5">Why this plan fits you</div>
            <p className="text-sm text-[#4a4a4a] leading-relaxed">{gardenPlan.whyItFits}</p>
          </div>
        </Card>

        {/* Switch to easier */}
        {gardenPlan.maintenanceLevel !== 'low' && (
          <button
            onClick={() => setShowSwitchModal(true)}
            className="w-full flex items-center justify-center gap-2 py-3 text-sm font-medium text-[#4d7a52] hover:text-[#3d6642] border-2 border-dashed border-[#b8d9ba] rounded-2xl hover:bg-[#edf5ee] transition-colors"
          >
            <ArrowLeftRight size={16} />
            Switch to an easier plan
          </button>
        )}

        {/* Plants */}
        <div>
          <h2 className="text-lg font-bold text-[#1a1a1a] mb-3">Your plants</h2>
          <p className="text-sm text-[#6b7280] mb-3">Tap any plant for tips and the best time to harvest.</p>
          <div className="space-y-3 stagger-children">
            {gardenPlan.plants.map((plant) => (
              <div key={plant.id} className="animate-slide-up">
                <PlantCard plant={plant} />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={() => navigate('materials')}
        >
          See materials list & prices
        </Button>
        <Button
          variant="secondary"
          size="md"
          fullWidth
          onClick={() => navigate('visualize')}
        >
          Visualize my layout
        </Button>
      </div>

      {/* Switch modal */}
      {showSwitchModal && (
        <div
          className="fixed inset-0 bg-black/40 z-50 flex items-end"
          onClick={() => setShowSwitchModal(false)}
        >
          <div
            className="bg-white rounded-t-3xl w-full max-w-lg mx-auto p-6 pb-10 animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-10 h-1 bg-[#e5e0d6] rounded-full mx-auto mb-5" />
            <h3 className="text-xl font-bold text-[#1a1a1a] mb-2">Switch to an easier plan?</h3>
            <p className="text-[#6b7280] mb-5">
              We'll replace your current plan with our "Low-Maintenance & Beautiful" option — mostly self-sufficient plants that need very little attention.
            </p>
            <Button variant="primary" size="lg" fullWidth onClick={handleSwitchToEasier}>
              Yes, switch to easier plan
            </Button>
            <Button variant="ghost" size="md" fullWidth onClick={() => setShowSwitchModal(false)} className="mt-2">
              Keep my current plan
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState, useRef } from 'react';
import { Trash2, ZoomIn, ZoomOut, RotateCcw, Camera } from 'lucide-react';
import { Card } from '../common/Card';
import { PageHeader } from '../common/PageHeader';
import { useApp } from '../../context/AppContext';
import { PLANTS } from '../../data/plants';
import type { Plant } from '../../types';

type LayoutMode = 'free' | 'easy-reach' | 'maximize-harvest' | 'low-maintenance';

const LAYOUT_MODES: { value: LayoutMode; label: string; emoji: string; description: string }[] = [
  { value: 'free', label: 'My layout', emoji: '✏️', description: 'Arrange it yourself' },
  { value: 'easy-reach', label: 'Easy reach', emoji: '🦾', description: 'All plants within arm\'s reach' },
  { value: 'maximize-harvest', label: 'Max harvest', emoji: '🥕', description: 'Best planting density' },
  { value: 'low-maintenance', label: 'Low effort', emoji: '😌', description: 'Spread out for easy care' },
];

// Predefined layouts for each mode
const PRESET_LAYOUTS: Record<LayoutMode, (row: number, col: number, plants: Plant[]) => string | null> = {
  free: () => null,
  'easy-reach': (row, col, plants) => {
    const pattern = [
      [0, 1, 1, 0, 0, 1, 1, 0],
      [2, 1, 0, 0, 0, 0, 1, 2],
      [2, 0, 3, 0, 0, 3, 0, 2],
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 3, 0, 0, 3, 0, 0],
      [2, 0, 0, 0, 0, 0, 0, 2],
      [0, 1, 0, 0, 0, 0, 1, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
    ];
    const idx = pattern[row]?.[col];
    if (idx === 0 || idx === undefined) return null;
    return plants[idx - 1]?.id ?? null;
  },
  'maximize-harvest': (row, col, plants) => {
    if (row === 0 || row === 7 || col === 0 || col === 7) return null;
    const idx = (row * 6 + col) % plants.length;
    return plants[idx]?.id ?? null;
  },
  'low-maintenance': (row, col, plants) => {
    if ((row + col) % 3 === 0 && plants[(row + col) % plants.length]) {
      return plants[(row + col) % plants.length].id;
    }
    return null;
  },
};

export function Visualize() {
  const { state, dispatch } = useApp();
  const { gardenPlan, gridCells } = state;
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('free');
  const [zoom, setZoom] = useState(1);
  const gridRef = useRef<HTMLDivElement>(null);

  const plants = gardenPlan?.plants ?? PLANTS.slice(0, 4);

  const getEffectivePlantId = (row: number, col: number): string | null => {
    if (layoutMode !== 'free') {
      return PRESET_LAYOUTS[layoutMode](row, col, plants);
    }
    return gridCells.find((c) => c.row === row && c.col === col)?.plantId ?? null;
  };

  const handleCellTap = (row: number, col: number) => {
    if (layoutMode !== 'free') return;
    const cellId = `cell-${row * 8 + col}`;
    const current = gridCells.find((c) => c.id === cellId)?.plantId;
    if (selectedPlant) {
      // Place or remove selected plant
      dispatch({
        type: 'PLACE_PLANT',
        cellId,
        plantId: current === selectedPlant.id ? null : selectedPlant.id,
      });
    } else if (current) {
      // Tap occupied cell to clear it
      dispatch({ type: 'PLACE_PLANT', cellId, plantId: null });
    }
  };

  const handleClearAll = () => {
    gridCells.forEach((cell) => {
      if (cell.plantId) dispatch({ type: 'PLACE_PLANT', cellId: cell.id, plantId: null });
    });
  };

  const getPlantForId = (id: string | null) =>
    id ? (plants.find((p) => p.id === id) ?? PLANTS.find((p) => p.id === id)) : null;

  const cellSize = Math.round(42 * zoom);

  return (
    <div className="min-h-dvh bg-[#faf6ef] pb-24">
      <PageHeader title="Garden Layout" subtitle="Tap a plant, then tap the grid to place it" />

      <div className="px-4 pt-4 max-w-lg mx-auto space-y-4">
        {/* Layout mode selector */}
        <div>
          <h2 className="text-sm font-semibold text-[#6b7280] uppercase tracking-wide mb-2">Layout mode</h2>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {LAYOUT_MODES.map((mode) => (
              <button
                key={mode.value}
                onClick={() => setLayoutMode(mode.value)}
                className={[
                  'shrink-0 flex flex-col items-center gap-1 px-4 py-3 rounded-2xl border-2 transition-all duration-150 min-w-[80px]',
                  layoutMode === mode.value
                    ? 'border-[#4d7a52] bg-[#edf5ee]'
                    : 'border-[#e5e0d6] bg-white hover:border-[#7a9e7e]',
                ].join(' ')}
              >
                <span className="text-xl">{mode.emoji}</span>
                <span className="text-xs font-semibold text-[#1a1a1a] text-center">{mode.label}</span>
              </button>
            ))}
          </div>
          {layoutMode !== 'free' && (
            <p className="text-sm text-[#6b7280] mt-2">
              {LAYOUT_MODES.find((m) => m.value === layoutMode)?.description} — switch to "My layout" to customize.
            </p>
          )}
        </div>

        {/* Plant palette */}
        {layoutMode === 'free' && (
          <div>
            <h2 className="text-sm font-semibold text-[#6b7280] uppercase tracking-wide mb-2">
              Select a plant to place
            </h2>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {plants.map((plant) => (
                <button
                  key={plant.id}
                  onClick={() => setSelectedPlant(selectedPlant?.id === plant.id ? null : plant)}
                  className={[
                    'shrink-0 flex flex-col items-center gap-1 px-3 py-2.5 rounded-2xl border-2 transition-all duration-150 min-w-[70px]',
                    selectedPlant?.id === plant.id
                      ? 'border-[#4d7a52] shadow-sm scale-105'
                      : 'border-[#e5e0d6] bg-white hover:border-[#7a9e7e]',
                  ].join(' ')}
                  style={selectedPlant?.id === plant.id ? { backgroundColor: plant.color + '20' } : {}}
                >
                  <span className="text-2xl">{plant.emoji}</span>
                  <span className="text-[11px] font-medium text-[#4a4a4a] text-center leading-tight">{plant.name.split(' ')[0]}</span>
                </button>
              ))}
              <button
                onClick={() => setSelectedPlant(null)}
                className={[
                  'shrink-0 flex flex-col items-center gap-1 px-3 py-2.5 rounded-2xl border-2 transition-all min-w-[60px]',
                  !selectedPlant ? 'border-[#dc2626] bg-[#fee2e2]' : 'border-[#e5e0d6] bg-white',
                ].join(' ')}
              >
                <Trash2 size={22} className="text-[#dc2626]" />
                <span className="text-[11px] font-medium text-[#dc2626]">Erase</span>
              </button>
            </div>
            {selectedPlant && (
              <p className="text-sm text-[#4d7a52] font-medium mt-2">
                Placing: {selectedPlant.emoji} {selectedPlant.name} — tap cells to plant
              </p>
            )}
          </div>
        )}

        {/* Zoom controls */}
        <div className="flex items-center gap-2 justify-end">
          <span className="text-xs text-[#9ca3af] mr-auto">8×8 ft garden grid (each cell = 1 sq ft)</span>
          <button
            onClick={() => setZoom((z) => Math.max(0.7, z - 0.15))}
            className="p-2 rounded-xl bg-white border border-[#e5e0d6] hover:bg-[#f5f0e8] transition-colors"
          >
            <ZoomOut size={16} className="text-[#6b7280]" />
          </button>
          <button
            onClick={() => setZoom((z) => Math.min(1.5, z + 0.15))}
            className="p-2 rounded-xl bg-white border border-[#e5e0d6] hover:bg-[#f5f0e8] transition-colors"
          >
            <ZoomIn size={16} className="text-[#6b7280]" />
          </button>
          {layoutMode === 'free' && (
            <button
              onClick={handleClearAll}
              className="p-2 rounded-xl bg-white border border-[#e5e0d6] hover:bg-[#fee2e2] transition-colors"
            >
              <RotateCcw size={16} className="text-[#6b7280]" />
            </button>
          )}
        </div>

        {/* Garden grid */}
        <Card variant="default" padding="sm">
          {/* Compass / north indicator */}
          <div className="flex justify-between items-center px-1 mb-2">
            <span className="text-xs text-[#9ca3af]">West</span>
            <div className="text-center">
              <div className="text-sm font-bold text-[#1a1a1a]">☀️ South (sun side)</div>
            </div>
            <span className="text-xs text-[#9ca3af]">East</span>
          </div>

          <div
            ref={gridRef}
            className="overflow-auto"
          >
            <div
              className="grid gap-0.5 mx-auto"
              style={{
                gridTemplateColumns: `repeat(8, ${cellSize}px)`,
                width: `${cellSize * 8 + 3.5}px`,
              }}
            >
              {Array.from({ length: 64 }, (_, i) => {
                const row = Math.floor(i / 8);
                const col = i % 8;
                const plantId = getEffectivePlantId(row, col);
                const plant = getPlantForId(plantId);
                const isBed = row < 4 && col >= 1 && col <= 6; // raised bed visual guide

                return (
                  <button
                    key={i}
                    onClick={() => handleCellTap(row, col)}
                    style={{
                      width: cellSize,
                      height: cellSize,
                      backgroundColor: plant
                        ? plant.color + '35'
                        : isBed
                        ? '#e8f0e8'
                        : '#f0ebe0',
                      border: plant
                        ? `2px solid ${plant.color}`
                        : isBed
                        ? '1.5px solid #c5d9c7'
                        : '1.5px solid #e5e0d6',
                    }}
                    className="garden-grid-cell rounded-md flex items-center justify-center text-sm font-medium relative"
                    aria-label={plant ? `${plant.name} at row ${row + 1}, column ${col + 1}` : `Empty cell at row ${row + 1}, column ${col + 1}`}
                    title={plant?.name}
                  >
                    {plant && (
                      <span style={{ fontSize: cellSize * 0.45 }}>{plant.emoji}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Legend */}
          {gardenPlan && (
            <div className="mt-3 pt-3 border-t border-[#f5f0e8]">
              <div className="text-xs text-[#6b7280] mb-2">Legend</div>
              <div className="flex flex-wrap gap-2">
                {plants.map((plant) => (
                  <div key={plant.id} className="flex items-center gap-1">
                    <div
                      className="w-4 h-4 rounded-sm"
                      style={{ backgroundColor: plant.color + '50', border: `1.5px solid ${plant.color}` }}
                    />
                    <span className="text-xs text-[#4a4a4a]">{plant.emoji} {plant.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>

        {/* Spacing guide */}
        <Card variant="flat" padding="md">
          <h3 className="text-sm font-semibold text-[#1a1a1a] mb-2">Spacing guide</h3>
          <div className="space-y-1.5">
            {plants.slice(0, 4).map((plant) => (
              <div key={plant.id} className="flex items-center gap-2 text-sm">
                <span>{plant.emoji}</span>
                <span className="text-[#4a4a4a]">{plant.name}</span>
                <span className="text-[#9ca3af] ml-auto">{plant.spacingInches}" apart</span>
              </div>
            ))}
          </div>
        </Card>

        {/* AR preview placeholder */}
        <Card variant="default" padding="md">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-[#ede9fe] rounded-xl flex items-center justify-center shrink-0">
              <Camera size={20} className="text-[#7c3aed]" />
            </div>
            <div>
              <div className="font-semibold text-[#1a1a1a]">Preview in your yard</div>
              <div className="text-sm text-[#6b7280] mt-1">
                Coming soon — use your phone camera to see how your garden would look in your actual space.
                {/* Future: AR overlay using device camera + ARKit/ARCore or a simple camera permission + overlay */}
              </div>
              <div className="mt-2">
                <span className="text-xs bg-[#ede9fe] text-[#7c3aed] px-2 py-0.5 rounded-full font-medium">Coming soon</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { ShoppingCart, ExternalLink, Star, MapPin, Package, Check } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { PageHeader } from '../common/PageHeader';
import { useApp } from '../../context/AppContext';
import { getCategoryLabel, getCategoryEmoji } from '../../data/materials';
import type { MaterialItem } from '../../types';

const RETAILER_COLORS: Record<string, { bg: string; text: string }> = {
  'Home Depot': { bg: '#ff6600', text: 'white' },
  "Lowe's": { bg: '#004990', text: 'white' },
  Amazon: { bg: '#ff9900', text: '#111' },
  'Local Nursery': { bg: '#4d7a52', text: 'white' },
};

type ViewMode = 'list' | 'by-category';

function MaterialCard({
  item,
  onToggle,
}: {
  item: MaterialItem;
  onToggle: (id: string) => void;
}) {
  const [selectedRetailer, setSelectedRetailer] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const categoryEmoji = getCategoryEmoji(item.category);

  return (
    <Card variant={item.included ? 'default' : 'flat'} padding="none" className={item.included ? '' : 'opacity-60'}>
      <div className="p-4">
        <div className="flex items-start gap-3">
          {/* Checkbox */}
          <button
            onClick={() => onToggle(item.id)}
            aria-label={item.included ? 'Remove from list' : 'Add to list'}
            className="mt-0.5 shrink-0"
          >
            <div
              className={[
                'w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all',
                item.included
                  ? 'bg-[#4d7a52] border-[#4d7a52]'
                  : 'bg-white border-[#d1d5db] hover:border-[#7a9e7e]',
              ].join(' ')}
            >
              {item.included && <Check size={14} color="white" strokeWidth={3} />}
            </div>
          </button>

          {/* Icon + content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start gap-2">
              <span className="text-xl shrink-0">{categoryEmoji}</span>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-[#1a1a1a] text-sm leading-snug">{item.name}</h3>
                  <div className="text-right shrink-0">
                    <div className="font-bold text-[#1a1a1a] text-base">
                      ${(item.estimatedPrice * item.quantity).toFixed(2)}
                    </div>
                    <div className="text-xs text-[#9ca3af]">
                      ${item.estimatedPrice} × {item.quantity} {item.unit}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mt-1">
                  {item.isBestValue && (
                    <span className="inline-flex items-center gap-0.5 text-xs bg-[#fef9c3] text-[#854d0e] px-1.5 py-0.5 rounded-md font-semibold">
                      <Star size={10} className="fill-current" /> Best value
                    </span>
                  )}
                  <Badge label={getCategoryLabel(item.category)} variant="gray" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Why needed */}
        <div className="ml-9 mt-2">
          <p className="text-sm text-[#6b7280]">{item.whyNeeded}</p>

          {/* Beginner note */}
          <button
            onClick={() => setExpanded((e) => !e)}
            className="text-xs text-[#4d7a52] font-medium mt-1 hover:underline flex items-center gap-0.5"
          >
            {expanded ? '▲ Less detail' : '▼ Beginner tip'}
          </button>
          {expanded && (
            <div className="bg-[#edf5ee] rounded-xl p-3 mt-2 animate-fade-in">
              <p className="text-sm text-[#4a4a4a]">{item.beginnerNote}</p>
            </div>
          )}
        </div>
      </div>

      {/* Retailers */}
      {item.included && (
        <div className="border-t border-[#f5f0e8] px-4 py-3">
          <p className="text-xs text-[#9ca3af] mb-2">Buy from:</p>
          <div className="flex flex-wrap gap-2">
            {item.retailers.map((retailer) => {
              const colors = RETAILER_COLORS[retailer.name];
              const isSelected = selectedRetailer === retailer.name;
              return (
                <button
                  key={retailer.name}
                  onClick={() => setSelectedRetailer(isSelected ? null : retailer.name)}
                  disabled={!retailer.inStock}
                  className={[
                    'flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border-2',
                    retailer.inStock
                      ? isSelected
                        ? 'scale-95'
                        : 'hover:scale-105 hover:shadow-sm'
                      : 'opacity-40 cursor-not-allowed',
                  ].join(' ')}
                  style={
                    retailer.inStock
                      ? {
                          backgroundColor: isSelected ? colors.bg : colors.bg + '20',
                          color: isSelected ? colors.text : colors.bg,
                          borderColor: colors.bg,
                        }
                      : { backgroundColor: '#f3f4f6', color: '#9ca3af', borderColor: '#e5e7eb' }
                  }
                >
                  {retailer.name === 'Local Nursery' ? (
                    <MapPin size={11} />
                  ) : (
                    <Package size={11} />
                  )}
                  {retailer.name}
                  {!retailer.inStock && ' (out)'}
                  {isSelected && <ExternalLink size={10} />}
                </button>
              );
            })}
          </div>
          {selectedRetailer && (
            <div className="mt-2 animate-fade-in">
              <Button
                variant="primary"
                size="sm"
                icon={<ExternalLink size={14} />}
                iconPosition="right"
                onClick={() => {
                  /* Future: open affiliate link */
                  alert(`Opening ${selectedRetailer} — affiliate link would go here`);
                }}
              >
                Shop at {selectedRetailer}
              </Button>
            </div>
          )}
        </div>
      )}
    </Card>
  );
}

export function Materials() {
  const { state, dispatch } = useApp();
  const { materials } = state;
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [savedForStore, setSavedForStore] = useState(false);

  const includedItems = materials.filter((m) => m.included);
  const totalCost = includedItems.reduce((sum, m) => sum + m.estimatedPrice * m.quantity, 0);

  const toggleItem = (id: string) => dispatch({ type: 'TOGGLE_MATERIAL', id });

  // Group by category for category view
  const categorized = materials.reduce<Record<string, MaterialItem[]>>((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <div className="min-h-dvh bg-[#faf6ef] pb-28">
      <PageHeader
        title="Materials & Shopping"
        subtitle={`${includedItems.length} items · $${totalCost.toFixed(2)} estimated`}
      />

      <div className="px-4 pt-4 max-w-lg mx-auto space-y-4">
        {/* Cart summary */}
        <Card variant="elevated" padding="md">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 bg-[#4d7a52] rounded-xl flex items-center justify-center shrink-0">
              <ShoppingCart size={20} color="white" />
            </div>
            <div className="flex-1">
              <div className="flex items-baseline justify-between gap-2">
                <div>
                  <div className="font-bold text-[#1a1a1a] text-lg">${totalCost.toFixed(2)}</div>
                  <div className="text-xs text-[#6b7280]">estimated total setup cost</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-[#4d7a52]">{includedItems.length}</div>
                  <div className="text-xs text-[#9ca3af]">items</div>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  fullWidth
                  icon={<ShoppingCart size={15} />}
                  onClick={() => {
                    /* Future: launch multi-retailer checkout flow */
                    alert('Order flow — connect to retailer APIs here');
                  }}
                >
                  Order online
                </Button>
                <Button
                  variant={savedForStore ? 'secondary' : 'outline'}
                  size="sm"
                  fullWidth
                  icon={savedForStore ? <Check size={15} /> : <MapPin size={15} />}
                  onClick={() => setSavedForStore(true)}
                >
                  {savedForStore ? 'Saved!' : 'Save for store'}
                </Button>
              </div>
            </div>
          </div>
        </Card>

        {/* Tip */}
        <Card variant="flat" padding="md">
          <p className="text-sm text-[#4a4a4a]">
            💡 <strong>Tip:</strong> Your materials list updates automatically when your garden plan changes. Uncheck any items you already own to see your real cost.
          </p>
        </Card>

        {/* View toggle */}
        <div className="flex gap-1 bg-[#f5f0e8] rounded-xl p-1">
          {([['list', 'All items'], ['by-category', 'By category']] as const).map(([mode, label]) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={[
                'flex-1 py-2 rounded-lg text-sm font-semibold transition-all',
                viewMode === mode
                  ? 'bg-white text-[#4d7a52] shadow-sm'
                  : 'text-[#6b7280] hover:text-[#4a4a4a]',
              ].join(' ')}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Items */}
        {viewMode === 'list' ? (
          <div className="space-y-3">
            {materials.map((item) => (
              <MaterialCard key={item.id} item={item} onToggle={toggleItem} />
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(categorized).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-base font-bold text-[#1a1a1a] mb-3 flex items-center gap-2">
                  <span>{getCategoryEmoji(category as MaterialItem['category'])}</span>
                  {getCategoryLabel(category as MaterialItem['category'])}
                  <span className="text-sm font-normal text-[#9ca3af]">
                    (${items.filter((i) => i.included).reduce((s, i) => s + i.estimatedPrice * i.quantity, 0).toFixed(2)})
                  </span>
                </h3>
                <div className="space-y-3">
                  {items.map((item) => (
                    <MaterialCard key={item.id} item={item} onToggle={toggleItem} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Optional items reminder */}
        {materials.some((m) => !m.included) && (
          <div className="text-center py-2">
            <p className="text-sm text-[#9ca3af]">
              {materials.filter((m) => !m.included).length} items unchecked ·{' '}
              <button
                className="text-[#4d7a52] font-medium hover:underline"
                onClick={() => materials.filter((m) => !m.included).forEach((m) => dispatch({ type: 'TOGGLE_MATERIAL', id: m.id }))}
              >
                Add all back
              </button>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

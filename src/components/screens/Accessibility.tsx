import { Type, Contrast, Zap, Volume2, Wind, Maximize2, ChevronRight, Check } from 'lucide-react';
import { Card } from '../common/Card';
import { PageHeader } from '../common/PageHeader';
import { useApp } from '../../context/AppContext';
import type { TextSize } from '../../types';

interface ToggleRowProps {
  icon: React.ReactNode;
  label: string;
  description: string;
  value: boolean;
  onChange: (val: boolean) => void;
  comingSoon?: boolean;
}

function ToggleRow({ icon, label, description, value, onChange, comingSoon }: ToggleRowProps) {
  return (
    <div className="flex items-center gap-3 py-4 border-b border-[#f5f0e8] last:border-0">
      <div className="w-10 h-10 bg-[#f5f0e8] rounded-xl flex items-center justify-center shrink-0">
        {icon}
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[#1a1a1a] text-base">{label}</span>
          {comingSoon && (
            <span className="text-xs bg-[#ede9fe] text-[#7c3aed] px-2 py-0.5 rounded-full font-medium">
              Coming soon
            </span>
          )}
        </div>
        <div className="text-sm text-[#6b7280]">{description}</div>
      </div>
      <button
        role="switch"
        aria-checked={value}
        aria-label={label}
        onClick={() => !comingSoon && onChange(!value)}
        disabled={comingSoon}
        className={[
          'relative w-14 h-7 rounded-full transition-colors duration-200 shrink-0',
          value ? 'bg-[#4d7a52]' : 'bg-[#d1d5db]',
          comingSoon ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        ].join(' ')}
      >
        <span
          className={[
            'absolute top-0.5 w-6 h-6 bg-white rounded-full shadow-sm transition-transform duration-200',
            value ? 'translate-x-7' : 'translate-x-0.5',
          ].join(' ')}
        />
      </button>
    </div>
  );
}

const TEXT_SIZE_OPTIONS: { value: TextSize; label: string; description: string }[] = [
  { value: 'normal', label: 'Normal', description: 'Default text size' },
  { value: 'large', label: 'Large', description: '12% larger — easier to read' },
  { value: 'xlarge', label: 'Extra large', description: '28% larger — for low-vision use' },
];

export function Accessibility() {
  const { state, dispatch } = useApp();
  const { accessibilitySettings: settings } = state;

  const update = (changes: Partial<typeof settings>) =>
    dispatch({ type: 'UPDATE_ACCESSIBILITY', settings: changes });

  return (
    <div className="min-h-dvh bg-[#faf6ef] pb-24">
      <PageHeader title="Settings" subtitle="Personalize your Yarda experience" />

      <div className="px-4 pt-4 max-w-lg mx-auto space-y-4">
        {/* Text size */}
        <Card variant="default" padding="md">
          <div className="flex items-center gap-2 mb-4">
            <Type size={20} className="text-[#4d7a52]" />
            <h2 className="text-base font-bold text-[#1a1a1a]">Text size</h2>
          </div>

          <div className="space-y-2">
            {TEXT_SIZE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => update({ textSize: opt.value })}
                className={[
                  'w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left',
                  settings.textSize === opt.value
                    ? 'border-[#4d7a52] bg-[#edf5ee]'
                    : 'border-[#e5e0d6] bg-white hover:border-[#7a9e7e]',
                ].join(' ')}
              >
                <div
                  className={[
                    'w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0',
                    settings.textSize === opt.value
                      ? 'border-[#4d7a52] bg-[#4d7a52]'
                      : 'border-[#d1d5db]',
                  ].join(' ')}
                >
                  {settings.textSize === opt.value && <Check size={13} color="white" strokeWidth={3} />}
                </div>
                <div>
                  <div className="font-semibold text-[#1a1a1a]" style={{ fontSize: opt.value === 'xlarge' ? '1.1em' : opt.value === 'large' ? '1.05em' : '1em' }}>
                    {opt.label}
                  </div>
                  <div className="text-xs text-[#6b7280]">{opt.description}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="mt-4 p-3 bg-[#f5f0e8] rounded-xl">
            <p className="text-sm text-[#4a4a4a]" style={{ fontSize: settings.textSize === 'xlarge' ? '1.1em' : settings.textSize === 'large' ? '1.05em' : '1em' }}>
              Preview: "Water your tomatoes at the base of the plant every 2–3 days."
            </p>
          </div>
        </Card>

        {/* Display options */}
        <Card variant="default" padding="md">
          <h2 className="text-base font-bold text-[#1a1a1a] mb-1">Display</h2>

          <ToggleRow
            icon={<Contrast size={20} className="text-[#1a1a1a]" />}
            label="High contrast"
            description="Stronger colors and darker text for easier reading"
            value={settings.highContrast}
            onChange={(val) => update({ highContrast: val })}
          />
          <ToggleRow
            icon={<Zap size={20} className="text-[#f59e0b]" />}
            label="Simplified mode"
            description="Show only the most important info on each screen"
            value={settings.simplifiedMode}
            onChange={(val) => update({ simplifiedMode: val })}
          />
          <ToggleRow
            icon={<Wind size={20} className="text-[#60a5fa]" />}
            label="Reduce animations"
            description="Turn off sliding and fading animations"
            value={settings.reduceMotion}
            onChange={(val) => update({ reduceMotion: val })}
          />
          <ToggleRow
            icon={<Maximize2 size={20} className="text-[#4d7a52]" />}
            label="Larger buttons"
            description="Make all tap targets even bigger for easier tapping"
            value={settings.largeButtons}
            onChange={(val) => update({ largeButtons: val })}
          />
        </Card>

        {/* Audio */}
        <Card variant="default" padding="md">
          <h2 className="text-base font-bold text-[#1a1a1a] mb-1">Audio</h2>
          <ToggleRow
            icon={<Volume2 size={20} className="text-[#7c3aed]" />}
            label="Read aloud"
            description="Have Yarda read tasks and tips out loud"
            value={settings.readAloud}
            onChange={(val) => update({ readAloud: val })}
            comingSoon
          />
        </Card>

        {/* About */}
        <Card variant="flat" padding="md">
          <div className="text-center mb-4">
            <div className="text-4xl mb-2">🌱</div>
            <div className="font-bold text-[#1a1a1a] text-lg">Yarda</div>
            <div className="text-sm text-[#9ca3af]">Version 1.0 · Built for beginners</div>
          </div>
          <div className="space-y-1">
            {[
              { label: 'Privacy policy', href: '#' },
              { label: 'Terms of use', href: '#' },
              { label: 'Send feedback', href: '#' },
              { label: 'Help & FAQ', href: '#' },
            ].map(({ label }) => (
              <button
                key={label}
                className="w-full flex items-center justify-between py-3 border-b border-[#e5e0d6] last:border-0 text-sm text-[#4a4a4a] hover:text-[#4d7a52] transition-colors"
              >
                <span>{label}</span>
                <ChevronRight size={16} className="text-[#9ca3af]" />
              </button>
            ))}
          </div>
        </Card>

        {/* Accessibility note */}
        <Card variant="accent" padding="md">
          <p className="text-sm text-[#4a4a4a] leading-relaxed">
            💚 Yarda is built with accessibility in mind. If something is hard to use, please send us feedback — your input directly shapes how we improve the app.
          </p>
        </Card>
      </div>
    </div>
  );
}

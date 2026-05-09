interface ProgressBarProps {
  value: number; // 0–100
  label?: string;
  color?: string;
  height?: 'sm' | 'md' | 'lg';
  showValue?: boolean;
}

export function ProgressBar({
  value,
  label,
  color = '#4d7a52',
  height = 'md',
  showValue = false,
}: ProgressBarProps) {
  const heights = { sm: 'h-1.5', md: 'h-2.5', lg: 'h-4' };
  const clamped = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full">
      {(label || showValue) && (
        <div className="flex justify-between items-center mb-1">
          {label && <span className="text-sm text-[#4a4a4a]">{label}</span>}
          {showValue && (
            <span className="text-sm font-semibold text-[#4d7a52]">{clamped}%</span>
          )}
        </div>
      )}
      <div className={['w-full bg-[#e5e0d6] rounded-full overflow-hidden', heights[height]].join(' ')}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${clamped}%`, backgroundColor: color }}
          role="progressbar"
          aria-valuenow={clamped}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      </div>
    </div>
  );
}

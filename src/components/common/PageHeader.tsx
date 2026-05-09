import { ChevronLeft } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  action?: React.ReactNode;
}

export function PageHeader({ title, subtitle, onBack, action }: PageHeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#faf6ef]/95 backdrop-blur-sm border-b border-[#e5e0d6] px-4 py-3">
      <div className="flex items-center gap-3 max-w-lg mx-auto">
        {onBack && (
          <button
            onClick={onBack}
            aria-label="Go back"
            className="p-2 -ml-2 rounded-xl hover:bg-[#f0ebe0] transition-colors text-[#4d7a52]"
          >
            <ChevronLeft size={24} />
          </button>
        )}
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold text-[#1a1a1a] leading-tight truncate">{title}</h1>
          {subtitle && (
            <p className="text-sm text-[#6b7280] mt-0.5">{subtitle}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  );
}

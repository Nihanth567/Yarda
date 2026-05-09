import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'flat' | 'accent';
  padding?: 'sm' | 'md' | 'lg' | 'none';
  onClick?: () => void;
  role?: string;
  'aria-label'?: string;
}

export function Card({
  children,
  className = '',
  variant = 'default',
  padding = 'md',
  onClick,
  ...rest
}: CardProps) {
  const base = 'rounded-2xl transition-all duration-150';

  const variants = {
    default: 'bg-white border border-[#e5e0d6] shadow-sm',
    elevated: 'bg-white border border-[#e5e0d6] shadow-md',
    flat: 'bg-[#f5f0e8]',
    accent: 'bg-[#edf5ee] border border-[#b8d9ba]',
  };

  const paddings = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
  };

  const interactive = onClick
    ? 'cursor-pointer hover:shadow-md active:scale-[0.99] hover:-translate-y-0.5'
    : '';

  return (
    <div
      className={[base, variants[variant], paddings[padding], interactive, className]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      {...rest}
    >
      {children}
    </div>
  );
}

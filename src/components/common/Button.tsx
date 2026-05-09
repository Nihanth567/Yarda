import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  iconPosition = 'left',
  loading = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-150 select-none active:scale-95 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-offset-2';

  const variants = {
    primary:
      'bg-[#4d7a52] text-white hover:bg-[#3d6642] focus-visible:ring-[#4d7a52] shadow-sm hover:shadow-md',
    secondary:
      'bg-[#f0ebe0] text-[#3d6642] hover:bg-[#e5ddd0] focus-visible:ring-[#7a9e7e]',
    ghost:
      'bg-transparent text-[#4d7a52] hover:bg-[#f0ebe0] focus-visible:ring-[#7a9e7e]',
    outline:
      'bg-white border-2 border-[#7a9e7e] text-[#4d7a52] hover:bg-[#f0ebe0] focus-visible:ring-[#7a9e7e]',
    danger:
      'bg-[#dc2626] text-white hover:bg-[#b91c1c] focus-visible:ring-[#dc2626]',
  };

  const sizes = {
    sm: 'text-sm px-3 py-2 gap-1.5 min-h-[36px]',
    md: 'text-base px-5 py-3 gap-2 min-h-[48px]',
    lg: 'text-lg px-6 py-4 gap-2.5 min-h-[56px]',
    xl: 'text-xl px-8 py-5 gap-3 min-h-[64px]',
  };

  const isDisabled = disabled || loading;

  return (
    <button
      className={[
        base,
        variants[variant],
        sizes[size],
        fullWidth ? 'w-full' : '',
        isDisabled ? 'opacity-50 cursor-not-allowed active:scale-100' : 'cursor-pointer',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : (
        <>
          {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
          {children}
          {icon && iconPosition === 'right' && <span className="shrink-0">{icon}</span>}
        </>
      )}
    </button>
  );
}

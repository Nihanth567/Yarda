interface BadgeProps {
  label: string;
  variant?: 'green' | 'yellow' | 'red' | 'blue' | 'gray' | 'earth';
  size?: 'sm' | 'md';
}

export function Badge({ label, variant = 'green', size = 'sm' }: BadgeProps) {
  const variants = {
    green: 'bg-[#dcfce7] text-[#166534]',
    yellow: 'bg-[#fef9c3] text-[#854d0e]',
    red: 'bg-[#fee2e2] text-[#991b1b]',
    blue: 'bg-[#dbeafe] text-[#1e40af]',
    gray: 'bg-[#f3f4f6] text-[#374151]',
    earth: 'bg-[#fef3c7] text-[#92400e]',
  };

  const sizes = {
    sm: 'text-xs px-2 py-0.5 rounded-md',
    md: 'text-sm px-3 py-1 rounded-lg',
  };

  return (
    <span className={['font-semibold inline-block', variants[variant], sizes[size]].join(' ')}>
      {label}
    </span>
  );
}

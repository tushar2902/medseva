const tones = {
  red: 'bg-primary-50 text-primary-600',
  green: 'bg-success-50 text-success-600',
  amber: 'bg-amber-50 text-amber-600',
  navy: 'bg-navy-100 text-navy-900',
  slate: 'bg-slate-100 text-subtle',
  outline: 'border border-hairline bg-white text-body',
};

const sizes = { sm: 'px-2 py-0.5 text-[11px]', md: 'px-2.5 py-1 text-xs' };

export default function Badge({ tone = 'slate', size = 'md', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-semibold ${tones[tone]} ${sizes[size]} ${className}`}
    >
      {children}
    </span>
  );
}

import {
  Pill, Baby, Flower2, Dumbbell, Sparkles, Citrus, Cross, Scissors, Droplets, Stethoscope,
  Activity, Wind, Leaf, SprayCan,
} from 'lucide-react';

const ICONS = {
  Pill, Baby, Flower2, Dumbbell, Sparkles, Citrus, Cross, Scissors, Droplets, Stethoscope,
  Activity, Wind, Leaf, SprayCan,
};

const DEFAULT = { icon: 'Pill', color: '#16A34A', bg: '#F0FDF4' };

export default function CategoryIcon({ category, size = 'md' }) {
  const meta = category ? { ...DEFAULT, ...category } : DEFAULT;
  const Icon = ICONS[meta.icon] || Pill;
  const dims = size === 'lg' ? 'h-14 w-14 rounded-2xl' : size === 'sm' ? 'h-9 w-9 rounded-xl' : 'h-12 w-12 rounded-2xl';
  const iconSize = size === 'lg' ? 'h-6 w-6' : size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  return (
    <span className={`flex shrink-0 items-center justify-center ${dims}`} style={{ backgroundColor: meta.bg, color: meta.color }}>
      <Icon className={iconSize} />
    </span>
  );
}

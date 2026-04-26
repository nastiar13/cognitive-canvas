import clsx from 'clsx';

const colorMap = {
  synced:   'bg-emerald-100 text-emerald-700',
  pending:  'bg-amber-100 text-amber-700',
  outdated: 'bg-orange-100 text-orange-700',
  failed:   'bg-red-100 text-red-600',
  active:   'bg-emerald-100 text-emerald-700',
  inactive: 'bg-[#e0e3e5] text-[#464554]',
  banned:   'bg-red-100 text-red-600',
  admin:    'bg-[#bdbefe] text-[#494b83]',
  user:     'bg-[#f2f4f6] text-[#464554]',
};

const dotMap = {
  synced:   'bg-emerald-500',
  pending:  'bg-amber-500',
  outdated: 'bg-orange-500',
  failed:   'bg-red-500',
  active:   'bg-emerald-500',
  inactive: 'bg-[#9ea5b0]',
  banned:   'bg-red-500',
  admin:    'bg-[#4648d4]',
  user:     'bg-[#9ea5b0]',
};

export default function Badge({ label, variant = 'active', dot = true, className }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium capitalize',
        colorMap[variant] ?? 'bg-gray-100 text-gray-600',
        className
      )}
    >
      {dot && (
        <span className={clsx('h-1.5 w-1.5 rounded-full', dotMap[variant] ?? 'bg-gray-400')} />
      )}
      {label ?? variant}
    </span>
  );
}

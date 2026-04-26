import clsx from 'clsx';

export default function Input({ label, error, className, ...props }) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-xs font-medium text-[#464554] uppercase tracking-wide">
          {label}
        </label>
      )}
      <input
        className={clsx(
          'w-full rounded-2xl bg-white px-4 py-2.5 text-sm text-[#191c1e] placeholder:text-[#9ea5b0]',
          'focus:outline-none focus:ring-2 focus:ring-[#4648d4]/20',
          'transition-shadow duration-200',
          error && 'ring-2 ring-red-400/50',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

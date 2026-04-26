import clsx from 'clsx';

const sizes = {
  sm: 'h-4 w-4 border-2',
  md: 'h-6 w-6 border-2',
  lg: 'h-9 w-9 border-[3px]',
};

export default function Spinner({ size = 'md', className }) {
  return (
    <div
      className={clsx(
        'animate-spin rounded-full border-[#4648d4]/20 border-t-[#4648d4]',
        sizes[size],
        className
      )}
    />
  );
}

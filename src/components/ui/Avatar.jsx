import clsx from 'clsx';

export default function Avatar({ name, src, size = 'md', className }) {
  const initials = name
    ? name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase()
    : '?';

  const sizeMap = { sm: 'h-7 w-7 text-xs', md: 'h-9 w-9 text-sm', lg: 'h-12 w-12 text-base' };

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={clsx('rounded-full object-cover ring-2 ring-white', sizeMap[size], className)}
      />
    );
  }

  return (
    <div
      className={clsx(
        'flex items-center justify-center rounded-full font-semibold',
        'bg-gradient-to-br from-[#4648d4] to-[#6063ee] text-white',
        sizeMap[size],
        className
      )}
    >
      {initials}
    </div>
  );
}

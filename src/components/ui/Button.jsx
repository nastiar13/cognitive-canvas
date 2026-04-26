import clsx from 'clsx';

const base = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed';

const variants = {
  primary:   'bg-gradient-to-br from-[#4648d4] to-[#6063ee] text-white shadow-sm hover:scale-[1.02] hover:shadow-md',
  secondary: 'bg-[#f2f4f6] text-[#191c1e] hover:bg-[#e0e3e5]',
  ghost:     'text-[#4648d4] hover:bg-[#4648d4]/8',
  danger:    'bg-red-500/10 text-red-600 hover:bg-red-500/20',
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-7 py-3 text-base gap-2',
};

export default function Button({ variant = 'primary', size = 'md', className, children, ...props }) {
  return (
    <button className={clsx(base, variants[variant], sizes[size], className)} {...props}>
      {children}
    </button>
  );
}

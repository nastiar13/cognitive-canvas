import clsx from 'clsx';
import { motion } from 'framer-motion';

export default function Switch({ checked, onChange, disabled }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={clsx(
        'relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-[#4648d4]/30 focus:ring-offset-2',
        checked ? 'bg-[#4648d4]' : 'bg-[#c9ccd0]',
        disabled && 'opacity-50 cursor-not-allowed'
      )}
    >
      <motion.span
        initial={false}
        animate={{ x: checked ? 22 : 2 }}
        className="pointer-events-none mt-[2px] inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
      />
    </button>
  );
}

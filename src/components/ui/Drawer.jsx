import { motion, AnimatePresence } from 'framer-motion';
import clsx from 'clsx';

export default function Drawer({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-40 flex justify-end">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-[#191c1e]/20 backdrop-blur-[2px]"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          {/* Drawer panel */}
          <motion.div
            className={clsx(
              'relative z-50 flex h-full w-full max-w-md flex-col',
              'bg-[#f7f9fb] shadow-[-24px_0_48px_rgba(25,28,30,0.06)]'
            )}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 350, damping: 35 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5">
              {title && <h2 className="text-base font-semibold text-[#191c1e]">{title}</h2>}
              <button
                onClick={onClose}
                className="ml-auto flex h-8 w-8 items-center justify-center rounded-full text-[#464554] hover:bg-[#e0e3e5] transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Scrollable content */}
            <div className="flex-1 overflow-y-auto px-6 pb-6">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

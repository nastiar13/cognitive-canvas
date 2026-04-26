import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import clsx from 'clsx';
import {
  MessageSquare, LayoutGrid, Users, ChevronLeft, ChevronRight, LogOut, Sparkles,
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES, ROLES } from '@/config/constants';
import Avatar from '@/components/ui/Avatar';

const NAV_ITEMS = [
  { label: 'Chat', icon: MessageSquare, href: ROUTES.CHAT, roles: [ROLES.ADMIN, ROLES.USER] },
  { label: 'Catalog', icon: LayoutGrid, href: ROUTES.CATALOG, roles: [ROLES.ADMIN] },
  { label: 'Users', icon: Users, href: ROUTES.USERS, roles: [ROLES.ADMIN] },
];

export default function SideNavBar() {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);

  const visibleItems = NAV_ITEMS.filter((item) => item.roles.includes(role));

  const handleLogout = async () => {
    await logout();
    navigate(ROUTES.SIGN_IN, { replace: true });
  };

  return (
    <div className="relative flex-shrink-0">
      <motion.aside
        animate={{ width: collapsed ? 68 : 220 }}
        transition={{ type: 'spring', stiffness: 350, damping: 32 }}
        className="flex h-screen flex-col bg-[#f2f4f6] overflow-hidden"
      >
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 py-5">
          <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#4648d4] to-[#6063ee]">
            <Sparkles size={15} className="text-white" />
          </div>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-sm font-bold text-[#191c1e] tracking-tight whitespace-nowrap"
            >
              Cognitive Canvas
            </motion.span>
          )}
        </div>

        {/* Nav items */}
        <nav className="flex flex-1 flex-col gap-1 px-2 pt-2">
          {visibleItems.map(({ label, icon: Icon, href }) => (
            <NavLink
              key={href}
              to={href}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150',
                  isActive
                    ? 'bg-white text-[#4648d4] shadow-[0_2px_8px_rgba(70,72,212,0.1)]'
                    : 'text-[#464554] hover:bg-[#e0e3e5]'
                )
              }
            >
              <Icon size={18} className="flex-shrink-0" />
              {!collapsed && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  {label}
                </motion.span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* User profile + logout */}
        <div className="border-t border-[#e0e3e5]/60 px-2 py-3">
          <div className="flex items-center gap-2.5 rounded-xl px-2 py-2">
            <Avatar name={user?.name} src={user?.avatar} size="sm" className="flex-shrink-0" />
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="min-w-0 flex-1"
              >
                <p className="truncate text-xs font-semibold text-[#191c1e]">{user?.name}</p>
                <p className="truncate text-[10px] text-[#9ea5b0] capitalize">{user?.role}</p>
              </motion.div>
            )}
            {!collapsed && (
              <button
                onClick={handleLogout}
                title="Sign out"
                className="flex-shrink-0 rounded-lg p-1.5 text-[#9ea5b0] hover:text-red-500 hover:bg-red-50 transition-colors"
              >
                <LogOut size={15} />
              </button>
            )}
          </div>
        </div>

      </motion.aside>

      {/* Collapse toggle — rendered outside overflow-hidden aside */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className={clsx(
          'absolute -right-3 top-6 z-20 flex h-6 w-6 items-center justify-center rounded-full',
          'bg-white shadow-[0_2px_8px_rgba(25,28,30,0.12)] text-[#464554]',
          'hover:text-[#4648d4] transition-colors'
        )}
      >
        {collapsed ? <ChevronRight size={13} /> : <ChevronLeft size={13} />}
      </button>
    </div>
  );
}

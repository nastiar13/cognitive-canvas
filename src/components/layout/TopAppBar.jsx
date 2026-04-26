import { useLocation } from 'react-router-dom';
import { Search, Bell } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import Avatar from '@/components/ui/Avatar';

const PAGE_TITLES = {
  '/chat': 'AI Chat',
  '/catalog': 'Product Catalog',
  '/users': 'User Management',
};

export default function TopAppBar() {
  const { user } = useAuth();
  const { pathname } = useLocation();
  const title = PAGE_TITLES[pathname] ?? 'Cognitive Canvas';

  return (
    <header className="flex h-14 flex-shrink-0 items-center justify-between border-b border-[#f2f4f6] bg-[#f7f9fb] px-6">
      <h1 className="text-sm font-semibold text-[#191c1e]">{title}</h1>

      <div className="flex items-center gap-2">
        {/* Search */}
        {/* <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-none ring-1 ring-[#e0e3e5] focus-within:ring-[#4648d4]/30 transition-shadow w-48">
          <Search size={14} className="flex-shrink-0 text-[#9ea5b0]" />
          <input
            placeholder="Search…"
            className="w-full bg-transparent text-xs text-[#191c1e] placeholder:text-[#9ea5b0] outline-none"
          />
        </div> */}

        {/* Notifications */}
        <button className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-[#f2f4f6] text-[#464554] transition-colors">
          <Bell size={16} />
        </button>

        {/* <Avatar name={user?.name} src={user?.avatar} size="sm" /> */}
      </div>
    </header>
  );
}

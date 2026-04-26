import { Outlet } from 'react-router-dom';
import SideNavBar from './SideNavBar';
import TopAppBar from './TopAppBar';

export function AppLayout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#f7f9fb]">
      <SideNavBar />
      <div className="flex flex-1 flex-col min-w-0">
        <TopAppBar />
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

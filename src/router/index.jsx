import { createBrowserRouter, RouterProvider, Navigate } from 'react-router-dom';
import { AppLayout } from '@/components/layout/AppLayout';
import { ProtectedRoute } from './ProtectedRoute';
import { AdminRoute } from './AdminRoute';
import { ROUTES } from '@/config/constants';

// Lazy-loaded pages
import { lazy, Suspense } from 'react';
import Spinner from '@/components/ui/Spinner';

const SignIn            = lazy(() => import('@/pages/auth/SignIn'));
const SignUp            = lazy(() => import('@/pages/auth/SignUp'));
const ChatPage         = lazy(() => import('@/pages/chat/ChatPage'));
const ProductCatalog   = lazy(() => import('@/pages/catalog/ProductCatalogPage'));
const UserManagement   = lazy(() => import('@/pages/users/UserManagementPage'));
const NotFound         = lazy(() => import('@/pages/NotFound'));

function SuspenseWrapper({ children }) {
  return (
    <Suspense fallback={
      <div className="flex h-screen w-screen items-center justify-center bg-surface">
        <Spinner size="lg" />
      </div>
    }>
      {children}
    </Suspense>
  );
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to={ROUTES.CHAT} replace />,
  },
  {
    path: ROUTES.SIGN_IN,
    element: <SuspenseWrapper><SignIn /></SuspenseWrapper>,
  },
  {
    path: ROUTES.SIGN_UP,
    element: <SuspenseWrapper><SignUp /></SuspenseWrapper>,
  },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        path: ROUTES.CHAT,
        element: <SuspenseWrapper><ChatPage /></SuspenseWrapper>,
      },
      {
        path: ROUTES.CATALOG,
        element: (
          <AdminRoute>
            <SuspenseWrapper><ProductCatalog /></SuspenseWrapper>
          </AdminRoute>
        ),
      },
      {
        path: ROUTES.USERS,
        element: (
          <AdminRoute>
            <SuspenseWrapper><UserManagement /></SuspenseWrapper>
          </AdminRoute>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <SuspenseWrapper><NotFound /></SuspenseWrapper>,
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}

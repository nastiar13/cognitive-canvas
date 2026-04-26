import { Navigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { ROLES, ROUTES } from '@/config/constants';

export function AdminRoute({ children }) {
  const { isAuthenticated, role } = useAuth();

  if (!isAuthenticated) return <Navigate to={ROUTES.SIGN_IN} replace />;
  if (role !== ROLES.ADMIN)  return <Navigate to={ROUTES.CHAT}    replace />;
  return children;
}

import { Link } from 'react-router-dom';
import { ROUTES } from '@/config/constants';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f9fb]">
      <div className="text-center">
        <p className="text-8xl font-bold text-[#e0e3e5]">404</p>
        <h1 className="mt-4 text-xl font-bold text-[#191c1e]">Page not found</h1>
        <p className="mt-2 text-sm text-[#9ea5b0]">We couldn't find what you were looking for.</p>
        <Link to={ROUTES.CHAT} className="mt-6 inline-block">
          <Button variant="primary">Back to Chat</Button>
        </Link>
      </div>
    </div>
  );
}

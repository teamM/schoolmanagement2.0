import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';

export function DashboardPage() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      const redirectPath =
        user.role === 'ADMIN'
          ? '/admin'
          : user.role === 'TEACHER'
          ? '/teacher'
          : user.role === 'STUDENT'
          ? '/student'
          : '/login';

      navigate(redirectPath, { replace: true });
    }
  }, [user, navigate]);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p>Redirecting...</p>
    </div>
  );
}

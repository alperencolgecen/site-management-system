import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './useAuth';

export const SkeletonPage = () => (
    <div className="p-8 space-y-4 animate-pulse h-screen flex flex-col justify-center">
        <div className="h-8 bg-gray-800 rounded w-1/4 mx-auto"></div>
        <div className="h-32 bg-gray-800 rounded w-full max-w-md mx-auto"></div>
    </div>
);

interface AuthGuardProps {
    children: React.ReactNode;
}

export function AuthGuard({ children }: AuthGuardProps) {
    const { user, isLoading } = useAuth();
    const location = useLocation();

    if (isLoading) {
        return <SkeletonPage />;
    }

    if (!user) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return <>{children}</>;
}

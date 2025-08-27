import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { isAuthenticated } from '@/utils/auth';
import { LoginForm } from '@/components/LoginForm';

export const LoginPage: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation() as any;
    const from = location.state?.from?.pathname || '/';

    useEffect(() => {
        if (isAuthenticated()) {
            navigate('/', { replace: true });
        }
    }, [navigate]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 dark:from-zinc-900 dark:to-zinc-800 p-4">
            <div className="w-full max-w-md">
                <LoginForm
                    onSuccess={() => {
                        navigate(from, { replace: true });
                    }}
                />
            </div>
        </div>
    );
};
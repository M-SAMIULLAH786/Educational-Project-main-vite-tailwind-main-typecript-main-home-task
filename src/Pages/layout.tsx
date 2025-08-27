import React from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAppDispatch } from '@/hooks/reduxHooks';
import { logoutThunk } from '@/store/authSlice';
import { getAuthUser } from '@/utils/auth';

const DashboardLayout: React.FC = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const user = getAuthUser();

    const handleLogout = async () => {
        await dispatch(logoutThunk());
        navigate('/login', { replace: true });
    };

    return (
        <div className="min-h-screen flex flex-col">
            <nav className="bg-white dark:bg-zinc-900 border-b flex items-center justify-between px-6 py-3">
                <div className="flex items-center gap-4">
                    <Link to="/" className="font-semibold">
                        Home
                    </Link>
                    <Link to="/degrees">Degrees</Link>
                    <Link to="/colleges">Colleges</Link>
                    <Link to="/super-admin">Super Admin</Link>
                </div>
                <div className="flex items-center gap-3">
                    {user && (
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                            {user.name} ({user.email})
                        </span>
                    )}
                    <button
                        onClick={handleLogout}
                        className="text-sm bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded"
                    >
                        Logout
                    </button>
                </div>
            </nav>
            <main className="flex-1 p-6 bg-gray-50 dark:bg-zinc-950">
                <Outlet />
            </main>
        </div>
    );
};

export default DashboardLayout;
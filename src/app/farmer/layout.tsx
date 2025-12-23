'use client';

import Sidebar from '@/components/Sidebar';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function FarmerLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, isAdmin, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && (!user || !isAdmin)) {
            router.push('/login');
        }
    }, [user, isAdmin, loading, router]);

    if (loading || !user || !isAdmin) {
        return <div className="h-screen w-screen flex items-center justify-center">Loading Admin Panel...</div>;
    }

    return (
        <div className="flex h-screen overflow-hidden">
            <Sidebar />
            <div className="flex-grow overflow-auto bg-gray-50">
                <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8 sticky top-0 z-10">
                    <h2 className="text-xl font-semibold text-gray-800">FreshFarm Dashboard</h2>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-500">Welcome, <span className="font-bold text-gray-900">{user.name}</span></span>
                    </div>
                </header>
                {children}
            </div>
        </div>
    );
}

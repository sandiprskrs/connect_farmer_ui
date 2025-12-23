'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export const useAuth = () => {
    const [user, setUser] = useState<{ name: string; role: string } | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const token = localStorage.getItem('token');

        if (storedUser && token) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (userData: { name: string; role: string; token: string }) => {
        localStorage.setItem('token', userData.token);
        localStorage.setItem('user', JSON.stringify({ name: userData.name, role: userData.role }));
        setUser({ name: userData.name, role: userData.role });

        if (userData.role === 'Admin') {
            router.push('/farmer/dashboard');
        } else {
            router.push('/customer/market');
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        router.push('/login');
    };

    return { user, loading, login, logout, isAdmin: user?.role === 'Admin' };
};

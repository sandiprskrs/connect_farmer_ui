'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

export default function Sidebar() {
    const pathname = usePathname();
    const { logout } = useAuth();

    const menuItems = [
        { name: 'Dashboard', href: '/farmer/dashboard', icon: '📊' },
        { name: 'Orders', href: '/farmer/orders', icon: '📦' },
    ];

    return (
        <div className="w-64 bg-gray-900 text-white h-full flex flex-col shadow-xl">
            <div className="p-6 border-b border-gray-800">
                <h2 className="text-xl font-bold text-green-500">Farmer Panel</h2>
                <p className="text-xs text-gray-400 mt-1">Direct connect management</p>
            </div>

            <nav className="flex-grow p-4 space-y-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${pathname === item.href
                                ? 'bg-green-600 text-white'
                                : 'hover:bg-gray-800 text-gray-300'
                            }`}
                    >
                        <span className="text-xl">{item.icon}</span>
                        <span className="font-medium">{item.name}</span>
                    </Link>
                ))}
            </nav>

            <div className="p-4 border-t border-gray-800">
                <button
                    onClick={logout}
                    className="w-full flex items-center justify-center space-x-2 p-3 bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white rounded-lg transition-all"
                >
                    <span>🚪</span>
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
}

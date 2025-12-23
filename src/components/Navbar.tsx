import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { usePathname } from 'next/navigation';
import { confirm } from '@/lib/swal';

export default function Navbar() {
    const { user, logout, isAdmin } = useAuth();
    const pathname = usePathname();

    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleLogout = async () => {
        const isConfirmed = await confirm('Logout?', 'Are you sure you want to log out?');
        if (isConfirmed) {
            setIsMenuOpen(false);
            logout();
        }
    };

    const NavLinks = () => (
        <>
            {!isAdmin && (
                <>
                    <Link
                        href="/customer/market"
                        onClick={() => setIsMenuOpen(false)}
                        className={`px-4 py-2 rounded-xl font-bold transition-all ${pathname === '/customer/market' ? 'bg-green-600 text-white shadow-lg' : 'text-gray-500 hover:text-green-600'}`}
                    >
                        Market
                    </Link>
                    <Link
                        href="/customer/orders"
                        onClick={() => setIsMenuOpen(false)}
                        className={`px-4 py-2 rounded-xl font-bold transition-all ${pathname === '/customer/orders' ? 'bg-green-600 text-white shadow-lg' : 'text-gray-500 hover:text-green-600'}`}
                    >
                        Orders
                    </Link>
                </>
            )}
        </>
    );

    return (
        <nav className="sticky top-0 z-50 glass border-b border-gray-100 py-4">
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-2 group">
                    <span className="text-3xl animate-bounce">🥦</span>
                    <h1 className="text-2xl font-black text-gray-900 tracking-tighter uppercase group-hover:text-green-700 transition-colors">
                        Fresh<span className="text-green-600">Farm</span>
                    </h1>
                </Link>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-2xl p-2"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? '✕' : '☰'}
                </button>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    {user ? (
                        <>
                            <div className="flex items-center space-x-1">
                                <NavLinks />
                            </div>

                            <div className="flex items-center space-x-4 pl-6 border-l border-gray-200">
                                <div className="text-right">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none">Logged as</p>
                                    <div className="flex items-center gap-2">
                                        <p className="font-black text-gray-900 line-clamp-1 max-w-[100px]">{user.name}</p>
                                        <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded font-black uppercase">{user.role}</span>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <Link
                                        href="/profile"
                                        className="h-10 w-10 flex items-center justify-center bg-gray-50 border border-gray-100 rounded-xl hover:bg-white hover:shadow-md transition-all text-sm group"
                                        title="My Profile"
                                    >
                                        <span className="group-hover:scale-110 transition-transform">👤</span>
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="bg-red-50 text-red-600 h-10 w-10 flex items-center justify-center rounded-xl hover:bg-red-600 hover:text-white transition-all active:scale-90 shadow-sm"
                                        title="Logout"
                                    >
                                        🚪
                                    </button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <Link href="/login" className="btn-premium">
                            Farmer Portal
                        </Link>
                    )}
                </div>
            </div>

            {/* Mobile Sidebar/Menu */}
            {isMenuOpen && (
                <div className="md:hidden glass border-t border-gray-100 p-6 absolute top-full left-0 right-0 animate-fade-in-down shadow-2xl">
                    <div className="flex flex-col space-y-4">
                        {user ? (
                            <>
                                <div className="pb-4 border-b border-gray-100">
                                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-1">Authenticated as</p>
                                    <div className="flex items-center justify-between">
                                        <p className="text-xl font-black text-gray-900">{user.name}</p>
                                        <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-lg font-black uppercase">{user.role}</span>
                                    </div>
                                </div>
                                <NavLinks />
                                <Link
                                    href="/profile"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-2xl font-bold text-gray-700"
                                >
                                    👤 Manage Profile
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 px-4 py-3 bg-red-50 text-red-600 rounded-2xl font-bold w-full text-left"
                                >
                                    🚪 Logout Session
                                </button>
                            </>
                        ) : (
                            <Link
                                href="/login"
                                onClick={() => setIsMenuOpen(false)}
                                className="btn-premium text-center"
                            >
                                Farmer Portal
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}

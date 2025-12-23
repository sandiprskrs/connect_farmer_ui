'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { authApi } from '@/services/api';
import Link from 'next/link';
import { toast } from '@/lib/swal';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await authApi.login({ email, password });
            toast.success(`Welcome back, ${response.name}! 👨‍🌾`);
            login(response);
        } catch (err: any) {
            setError(err.message || 'Login failed. Please check your credentials.');
            toast.error('Access Denied. Check your seeds.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex relative overflow-hidden bg-slate-50">
            {/* Decorative Background Sidebar (Hidden on mobile) */}
            <div className="absolute top-0 right-0 w-1/2 h-full z-0 hidden lg:block overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1974&auto=format&fit=crop"
                    className="w-full h-full object-cover animate-slow-zoom"
                    alt="Harvest"
                />
                <div className="absolute inset-0 bg-green-900/60 backdrop-blur-sm"></div>
                <div className="absolute inset-x-0 bottom-20 px-20 text-white">
                    <h2 className="text-6xl font-black leading-tight uppercase tracking-tighter shadow-sm">
                        Grow your <br />
                        <span className="text-yellow-400">Connection</span>
                    </h2>
                    <p className="text-green-50 text-xl font-medium mt-6 opacity-80 decoration-green-400 underline underline-offset-8">
                        The farmer-to-customer bridge.
                    </p>
                </div>
            </div>

            <div className="flex-grow flex items-center justify-center lg:justify-start lg:pl-32 p-8 z-10 relative">
                <div className="w-full max-w-lg">
                    <Link href="/" className="inline-flex items-center space-x-2 mb-12 group">
                        <span className="text-4xl">🥦</span>
                        <span className="text-2xl font-black uppercase tracking-tighter text-gray-900 group-hover:text-green-700 transition-colors">FreshFarm</span>
                    </Link>

                    <div className="glass p-10 md:p-16 rounded-[3rem] shadow-2xl border-white/50 backdrop-blur-xl">
                        <h1 className="text-5xl font-black text-gray-900 mb-2 tracking-tighter leading-none">Hello Again</h1>
                        <p className="text-gray-500 font-bold mb-10 text-lg">Sign in to your farm-gate account</p>

                        {error && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-sm font-black mb-8 border border-red-100 flex items-center gap-3 animate-shake">
                                <span>⚠️</span> {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest px-1">Harvest ID (Email)</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-slate-100/50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold text-gray-900 placeholder:text-gray-300 shadow-inner"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="name@farm.com"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="block text-xs font-black text-gray-400 uppercase tracking-widest px-1">Pass-Seed (Password)</label>
                                <input
                                    type="password"
                                    required
                                    className="w-full bg-slate-100/50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold text-gray-900 placeholder:text-gray-300 shadow-inner"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                />
                            </div>
                            <button
                                disabled={loading}
                                type="submit"
                                className="btn-premium w-full !py-5 !text-2xl shadow-2xl shadow-green-600/30 font-black tracking-tighter uppercase"
                            >
                                {loading ? 'Opening Gates...' : 'SIGN IN'}
                            </button>
                        </form>

                        <div className="mt-12 pt-10 border-t border-gray-100">
                            <p className="text-xs font-black text-gray-400 uppercase tracking-widest mb-6 px-1">Quick Grow Demo</p>
                            <div className="grid grid-cols-2 gap-4">
                                <button
                                    type="button"
                                    onClick={() => { setEmail('farmer@freshfarm.test'); setPassword('Admin@123'); }}
                                    className="text-left bg-white/50 p-5 rounded-3xl border border-gray-100 hover:border-green-600 hover:bg-white transition group shadow-sm"
                                >
                                    <p className="text-[10px] font-black group-hover:text-green-600 transition uppercase tracking-widest leading-none mb-2">Farmer</p>
                                    <p className="text-sm font-black text-gray-900">Admin Login</p>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setEmail('customer@test.com'); setPassword('Customer@123'); }}
                                    className="text-left bg-white/50 p-5 rounded-3xl border border-gray-100 hover:border-green-600 hover:bg-white transition group shadow-sm"
                                >
                                    <p className="text-[10px] font-black group-hover:text-green-600 transition uppercase tracking-widest leading-none mb-2">Customer</p>
                                    <p className="text-sm font-black text-gray-900">Buyer Login</p>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

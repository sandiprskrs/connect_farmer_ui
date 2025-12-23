'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { vegetableApi, analyticsApi } from '@/services/api';
import { useRouter } from 'next/navigation';
import { toast, confirm } from '@/lib/swal';

export default function FarmerDashboard() {
    const { user, isAdmin, loading: authLoading } = useAuth();
    const [vegetables, setVegetables] = useState<any[]>([]);
    const [summary, setSummary] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [currentVeg, setCurrentVeg] = useState<any>({ name: '', category: 'Other', description: '', pricePerKg: 0, availableKg: 0, imageUrl: '', dateAvailable: new Date().toISOString() });
    const router = useRouter();

    useEffect(() => {
        if (!authLoading && (!user || !isAdmin)) {
            router.push('/login');
        } else if (user) {
            loadData();
        }
    }, [user, isAdmin, authLoading, router]);

    const loadData = async () => {
        try {
            const [vegData, analyticsData] = await Promise.all([
                vegetableApi.getToday(),
                analyticsApi.getFarmerSummary()
            ]);
            setVegetables(vegData);
            setSummary(analyticsData);
        } catch (err) {
            console.error(err);
            toast.error('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (currentVeg.id) {
                await vegetableApi.update(currentVeg.id, currentVeg);
                toast.success('Vegetable updated successfully!');
            } else {
                await vegetableApi.create(currentVeg);
                toast.success('New vegetable added to your store!');
            }
            setShowModal(false);
            loadData();
        } catch (err) {
            toast.error('Error saving vegetable details');
        }
    };

    const handleDelete = async (id: number) => {
        const isConfirmed = await confirm('Delete Vegetable?', 'This item will be removed from your store today.');
        if (isConfirmed) {
            try {
                await vegetableApi.delete(id);
                toast.success('Item removed successfully.');
                loadData();
            } catch (err) {
                toast.error('Failed to delete item.');
            }
        }
    };

    if (authLoading || loading) return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="animate-bounce text-4xl">🚜</div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
                    <div>
                        <span className="text-xs font-black text-green-600 uppercase tracking-[0.3em] mb-2 block">Stock Management</span>
                        <h1 className="text-5xl font-black text-gray-900 tracking-tighter">Your <span className="text-green-600">Inventory</span></h1>
                        <p className="text-gray-500 font-medium mt-2">Manage today&apos;s fresh harvest and track performance.</p>
                    </div>
                    <button
                        onClick={() => { setCurrentVeg({ name: '', category: 'Other', description: '', pricePerKg: 0, availableKg: 0, imageUrl: '', dateAvailable: new Date().toISOString() }); setShowModal(true); }}
                        className="btn-premium !py-4 !px-8 !text-lg shadow-xl shadow-green-600/20"
                    >
                        ✨ Add Harvest
                    </button>
                </div>

                {/* Analytics Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                    <div className="glass p-8 rounded-[2rem] border-white/50">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2">Today&apos;s Revenue</p>
                        <p className="text-3xl font-black text-green-700">${summary?.totalRevenue?.toFixed(2) || '0.00'}</p>
                    </div>
                    <div className="glass p-8 rounded-[2rem] border-white/50">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2">Active Orders</p>
                        <p className="text-3xl font-black text-gray-900">{summary?.totalOrders || 0}</p>
                    </div>
                    <div className="glass p-8 rounded-[2rem] border-white/50">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2">Low Stock</p>
                        <p className="text-3xl font-black text-red-600">{summary?.lowStockCount || 0}</p>
                    </div>
                    <div className="glass p-8 rounded-[2rem] border-white/50 overflow-hidden relative">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2">Top Performer</p>
                        <p className="text-xl font-black text-gray-900 truncate">{summary?.topVegetables?.[0]?.name || 'N/A'}</p>
                        <p className="text-[10px] font-bold text-gray-400 uppercase">{summary?.topVegetables?.[0]?.totalSoldKg || 0} KG sold</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {vegetables.map((veg) => (
                        <div key={veg.id} className="glass rounded-[2.5rem] p-6 card-hover relative group overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-bl-[100%] z-0"></div>

                            <div className="relative z-10">
                                <div className="flex items-center gap-6 mb-8">
                                    <div className="h-24 w-24 rounded-3xl overflow-hidden shadow-lg border-2 border-white">
                                        <img className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" src={veg.imageUrl || 'https://images.unsplash.com/photo-1566385101042-1a0aa0c12e8c?q=80&w=2030&auto=format&fit=crop'} alt={veg.name} />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tight">{veg.name}</h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-green-700 font-black text-lg">${veg.pricePerKg.toFixed(2)}</span>
                                            <span className="text-gray-400 font-bold text-xs">/ KG</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4 mb-8">
                                    <div className="bg-white/50 rounded-2xl p-4 border border-white/50">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Available Stock</span>
                                            <span className="text-sm font-black text-gray-900">{veg.availableKg} KG</span>
                                        </div>
                                        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                                            <div
                                                className="bg-green-600 h-full rounded-full transition-all duration-1000"
                                                style={{ width: `${Math.min((veg.availableKg / 100) * 100, 100)}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                    <p className="text-gray-500 text-sm font-medium line-clamp-2 italic px-2">{veg.description}</p>
                                </div>

                                <div className="flex gap-4 pt-4 border-t border-gray-100">
                                    <button
                                        onClick={() => { setCurrentVeg(veg); setShowModal(true); }}
                                        className="flex-grow bg-white border border-gray-100 py-3 rounded-xl font-black text-xs uppercase tracking-widest text-gray-600 hover:bg-green-600 hover:text-white transition-all shadow-sm"
                                    >
                                        Edit Details
                                    </button>
                                    <button
                                        onClick={() => handleDelete(veg.id)}
                                        className="bg-red-50 text-red-600 px-6 py-3 rounded-xl hover:bg-red-600 hover:text-white transition-all active:scale-95"
                                    >
                                        🗑️
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 bg-green-950/40 backdrop-blur-xl flex items-center justify-center p-4 z-[100]">
                    <div className="bg-white rounded-[3rem] p-10 max-w-lg w-full shadow-2xl animate-fade-in-up border border-white/50">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase">{currentVeg.id ? 'Refine' : 'Plant'} Harvest</h2>
                            <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-900 transition-colors text-2xl">✕</button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 gap-6">
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Vegetable Name</label>
                                    <input required className="w-full bg-slate-50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold" value={currentVeg.name} onChange={e => setCurrentVeg({ ...currentVeg, name: e.target.value })} placeholder="e.g. Organic Tomatoes" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Category</label>
                                    <select className="w-full bg-slate-50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold" value={currentVeg.category || 'Other'} onChange={e => setCurrentVeg({ ...currentVeg, category: e.target.value })}>
                                        <option value="Root">Root Vegetable</option>
                                        <option value="Leafy">Leafy Green</option>
                                        <option value="Fruit">Fruit Vegetable</option>
                                        <option value="Legume">Legume</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Price / KG</label>
                                        <div className="relative">
                                            <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-gray-400">$</span>
                                            <input type="number" step="0.01" required className="w-full bg-slate-50 border border-gray-100 rounded-2xl pl-10 pr-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold" value={currentVeg.pricePerKg} onChange={e => setCurrentVeg({ ...currentVeg, pricePerKg: parseFloat(e.target.value) })} />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Initial Stock</label>
                                        <div className="relative">
                                            <input type="number" step="0.1" required className="w-full bg-slate-50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold" value={currentVeg.availableKg} onChange={e => setCurrentVeg({ ...currentVeg, availableKg: parseFloat(e.target.value) })} />
                                            <span className="absolute right-6 top-1/2 -translate-y-1/2 font-black text-gray-400 uppercase text-[8px] tracking-widest">KG</span>
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Image Harvest URL</label>
                                    <input className="w-full bg-slate-50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold" value={currentVeg.imageUrl || ''} onChange={e => setCurrentVeg({ ...currentVeg, imageUrl: e.target.value })} placeholder="Unsplash or Image link" />
                                </div>
                                <div>
                                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Story / Description</label>
                                    <textarea className="w-full bg-slate-50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold resize-none h-24" value={currentVeg.description || ''} onChange={e => setCurrentVeg({ ...currentVeg, description: e.target.value })} placeholder="Tell its story..." />
                                </div>
                            </div>

                            <button type="submit" className="btn-premium w-full !py-5 !text-xl shadow-2xl shadow-green-600/30 font-black tracking-tighter uppercase mt-4">
                                {currentVeg.id ? 'UPDATE STOCK 🚀' : 'PLANT HARVEST  🌱'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

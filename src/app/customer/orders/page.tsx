'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { orderApi } from '@/services/api';
import { toast } from '@/lib/swal';
import Link from 'next/link';

export default function MyOrders() {
    const { user } = useAuth();
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const [selectedOrder, setSelectedOrder] = useState<any>(null);

    const loadOrders = async () => {
        try {
            const data = await orderApi.getMyOrders();
            setOrders(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadOrders();
    }, []);

    const openDetails = async (id: number) => {
        try {
            const details = await orderApi.getById(id);
            setSelectedOrder(details);
        } catch (err) {
            toast.error('Could not load order details');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Pending': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
            case 'Confirmed': return 'bg-blue-100 text-blue-700 border-blue-200';
            case 'OutForDelivery': return 'bg-purple-100 text-purple-700 border-purple-200';
            case 'Delivered': return 'bg-green-100 text-green-700 border-green-200';
            case 'Cancelled': return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="animate-spin text-4xl">🌱</div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 py-20 px-4">
            <div className="container mx-auto max-w-4xl">
                <div className="mb-12">
                    <span className="text-xs font-black text-green-600 uppercase tracking-[0.3em] mb-2 block">Track your Freshness</span>
                    <h1 className="text-5xl font-black text-gray-900 mb-4 tracking-tighter">Your <span className="text-green-600">Harvests</span></h1>
                    <p className="text-lg text-gray-500 font-medium italic">Direct from farmer to your kitchen table.</p>
                </div>

                {orders.length === 0 ? (
                    <div className="glass rounded-[3rem] p-20 text-center space-y-6">
                        <div className="text-8xl">🏜️</div>
                        <h2 className="text-2xl font-black text-gray-400 uppercase tracking-widest">No orders yet</h2>
                        <Link href="/customer/market" className="btn-premium inline-block">Start Shopping</Link>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {orders.map((order) => (
                            <div key={order.id} className="glass rounded-[2rem] p-8 card-hover relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-bl-[100%] z-0 transition-all group-hover:bg-green-500/10"></div>

                                <div className="relative z-10">
                                    <div className="flex flex-col md:flex-row justify-between md:items-center mb-8 gap-4">
                                        <div className="flex items-center gap-4">
                                            <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 text-center min-w-[80px]">
                                                <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Index</p>
                                                <p className="text-lg font-black text-gray-900">#{order.id}</p>
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Items Summary</p>
                                                <h3 className="text-xl font-bold text-gray-900 max-w-[300px] truncate">{order.summary}</h3>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-6 text-right md:text-left">
                                            <div>
                                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-1">Amount</span>
                                                <span className="text-2xl font-black text-green-700">${order.totalAmount.toFixed(2)}</span>
                                            </div>
                                            <span className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest border ${getStatusColor(order.status)}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="flex justify-between items-center pt-6 border-t border-gray-100">
                                        <div className="flex items-center gap-2 text-gray-400">
                                            <span>📅</span>
                                            <span className="text-[10px] font-black uppercase tracking-widest">{new Date(order.orderDate).toLocaleDateString(undefined, { dateStyle: 'long' })}</span>
                                        </div>
                                        <div className="flex gap-4">
                                            {order.status === 'Delivered' && (
                                                <button className="bg-yellow-400 text-yellow-950 px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-yellow-300 transition-all shadow-lg shadow-yellow-400/20">
                                                    ⭐ Rate Harvest
                                                </button>
                                            )}
                                            <button
                                                onClick={() => openDetails(order.id)}
                                                className="bg-white border border-gray-100 px-5 py-2 rounded-xl text-[10px] font-black text-gray-600 uppercase tracking-widest hover:bg-gray-900 hover:text-white transition-all shadow-sm"
                                            >
                                                Details →
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Order Detail Modal */}
            {selectedOrder && (
                <div className="fixed inset-0 bg-green-950/40 backdrop-blur-xl flex items-center justify-center p-4 z-[100]">
                    <div className="bg-white rounded-[3rem] p-10 max-w-lg w-full shadow-2xl animate-fade-in-up border border-white/50 overflow-y-auto max-h-[90vh]">
                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-3xl font-black text-gray-900 tracking-tighter uppercase">Order Details</h2>
                            <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-gray-900 transition-colors text-2xl">✕</button>
                        </div>

                        <div className="space-y-6">
                            <div className="bg-slate-50 p-6 rounded-3xl border border-gray-100">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Delivery Timeline</p>
                                <div className="space-y-4">
                                    {[
                                        { s: 'Pending', t: 'Harvesting Soon', i: '🌾' },
                                        { s: 'Confirmed', t: 'Picked & Packed', i: '🧺' },
                                        { s: 'OutForDelivery', t: 'In Transit', i: '🚚' },
                                        { s: 'Delivered', t: 'Feast Ready', i: '🏁' }
                                    ].map((step, idx) => {
                                        const isPast = ['Pending', 'Confirmed', 'OutForDelivery', 'Delivered'].indexOf(selectedOrder.order.status) >= idx;
                                        const isCurrent = selectedOrder.order.status === step.s;
                                        return (
                                            <div key={idx} className={`flex items-center gap-4 ${isPast ? 'opacity-100' : 'opacity-30'}`}>
                                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${isCurrent ? 'bg-green-600 text-white animate-pulse' : isPast ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                                                    {isPast && !isCurrent ? '✓' : step.i}
                                                </div>
                                                <div>
                                                    <p className={`text-xs font-black uppercase tracking-widest ${isCurrent ? 'text-green-600' : 'text-gray-900'}`}>{step.s}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold">{step.t}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="space-y-3">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Items In Basket</p>
                                {selectedOrder.items.map((item: any) => (
                                    <div key={item.id} className="flex justify-between items-center p-4 bg-white border border-gray-100 rounded-2xl">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg overflow-hidden border">
                                                <img src={item.imageUrl || 'https://images.unsplash.com/photo-1566385101042-1a0aa0c12e8c'} className="h-full w-full object-cover" alt="" />
                                            </div>
                                            <div>
                                                <p className="font-black text-gray-900 text-sm">{item.vegetableName}</p>
                                                <p className="text-[10px] font-bold text-gray-400">{item.quantityKg} KG x ${item.pricePerKg}</p>
                                            </div>
                                        </div>
                                        <p className="font-black text-green-700">${item.lineTotal.toFixed(2)}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-6 border-t border-gray-100">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Delivery Landmark</p>
                                <p className="text-sm font-bold text-gray-900 bg-slate-50 p-4 rounded-2xl border border-gray-100 italic">
                                    "{selectedOrder.order.deliveryAddress || 'No specific instructions'}"
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

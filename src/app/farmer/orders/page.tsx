'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { orderApi } from '@/services/api';
import { useRouter } from 'next/navigation';
import { toast } from '@/lib/swal';

export default function FarmerOrders() {
    const { user, isAdmin, loading: authLoading } = useAuth();
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const [selectedOrder, setSelectedOrder] = useState<any>(null);
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        if (!authLoading && (!user || !isAdmin)) {
            router.push('/login');
        } else if (user) {
            loadOrders();
        }
    }, [user, isAdmin, authLoading, router]);

    const loadOrders = async () => {
        try {
            const data = await orderApi.getAllOrders();
            setOrders(data);
        } catch (err) {
            console.error(err);
            toast.error('Failed to load orders');
        } finally {
            setLoading(false);
        }
    };

    const handleStatusUpdate = async (orderId: number, status: string) => {
        setUpdating(true);
        try {
            await orderApi.updateStatus(orderId, status);
            toast.success(`Order marked as ${status}`);
            loadOrders();
            if (selectedOrder) {
                const updatedDetails = await orderApi.getById(orderId);
                setSelectedOrder(updatedDetails);
            }
        } catch (err: any) {
            toast.error(err.message || 'Failed to update status');
        } finally {
            setUpdating(false);
        }
    };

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

    if (authLoading || loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="animate-spin text-4xl">🚚</div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 p-8 sm:p-12">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                    <span className="text-xs font-black text-green-600 uppercase tracking-[0.3em] mb-2 block">Fulfillment Center</span>
                    <h1 className="text-5xl font-black text-gray-900 tracking-tighter">Orders <span className="text-green-600">Queue</span></h1>
                    <p className="text-gray-500 font-medium mt-2">Manage customer deliveries and update harvest statuses.</p>
                </div>

                <div className="grid grid-cols-1 gap-6">
                    {orders.map((order) => (
                        <div key={order.id} className="glass rounded-[2rem] p-8 card-hover flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
                            <div className="flex items-center gap-6">
                                <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center min-w-[100px]">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Order ID</p>
                                    <p className="text-xl font-black text-gray-900">#{order.id}</p>
                                </div>
                                <div>
                                    <h3 className="text-xl font-black text-gray-900 leading-tight">{order.customerName}</h3>
                                    <p className="text-gray-500 text-sm font-medium">{order.summary}</p>
                                    <p className="text-[10px] font-bold text-gray-400 mt-1 uppercase">{new Date(order.orderDate).toLocaleString()}</p>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 w-full lg:w-auto">
                                <div className="text-right px-4">
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Total Paid</p>
                                    <p className="text-xl font-black text-green-700">${order.totalAmount.toFixed(2)}</p>
                                </div>
                                <span className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest border ${getStatusColor(order.status)}`}>
                                    {order.status}
                                </span>
                                <button
                                    onClick={() => openDetails(order.id)}
                                    className="bg-white border border-gray-100 px-6 py-3 rounded-xl font-black text-xs uppercase tracking-widest text-gray-600 hover:bg-gray-900 hover:text-white transition-all shadow-sm"
                                >
                                    Details
                                </button>
                            </div>
                        </div>
                    ))}
                    {orders.length === 0 && (
                        <div className="p-20 text-center glass rounded-[3rem]">
                            <p className="text-4xl mb-4">📭</p>
                            <p className="text-gray-400 font-black uppercase tracking-widest italic">No orders in queue today</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Detailed Sidebar/Modal */}
            {selectedOrder && (
                <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-md z-[100] flex justify-end">
                    <div className="w-full max-w-2xl bg-white h-full shadow-2xl overflow-y-auto animate-fade-in-up">
                        <div className="p-8 sm:p-12">
                            <div className="flex justify-between items-center mb-12">
                                <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-gray-900 text-3xl transition-colors">✕</button>
                                <span className={`px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest border ${getStatusColor(selectedOrder.order.status)}`}>
                                    {selectedOrder.order.status}
                                </span>
                            </div>

                            <div className="mb-12">
                                <h2 className="text-4xl font-black text-gray-900 tracking-tighter mb-2">Order #{selectedOrder.order.id}</h2>
                                <p className="text-gray-500 font-medium">Placed on {new Date(selectedOrder.order.orderDate).toLocaleString()}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-8 mb-12 border-y border-gray-100 py-8">
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Customer</p>
                                    <p className="font-black text-gray-900 text-lg">{selectedOrder.order.customerName}</p>
                                    <p className="text-gray-500 font-medium">{selectedOrder.order.email}</p>
                                    <p className="text-gray-500 font-medium">{selectedOrder.order.phoneNumber}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Delivery Address</p>
                                    <p className="text-gray-900 font-bold leading-relaxed">{selectedOrder.order.deliveryAddress || 'No address provided'}</p>
                                </div>
                            </div>

                            <div className="mb-12">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-6">Basket Content</p>
                                <div className="space-y-4">
                                    {selectedOrder.items.map((item: any) => (
                                        <div key={item.id} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-gray-100">
                                            <div className="h-16 w-16 rounded-xl overflow-hidden shadow-sm">
                                                <img src={item.imageUrl || 'https://images.unsplash.com/photo-1566385101042-1a0aa0c12e8c'} className="h-full w-full object-cover" alt="" />
                                            </div>
                                            <div className="flex-grow">
                                                <h4 className="font-black text-gray-900 uppercase text-sm tracking-tight">{item.vegetableName}</h4>
                                                <p className="text-gray-400 text-xs font-bold">{item.quantityKg} KG @ ${item.pricePerKg}/KG</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="font-black text-green-700">${item.lineTotal.toFixed(2)}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-6 flex justify-between items-center px-4">
                                    <p className="font-black text-gray-400 uppercase tracking-widest text-sm">Grand Total</p>
                                    <p className="text-3xl font-black text-gray-900">${selectedOrder.order.totalAmount.toFixed(2)}</p>
                                </div>
                            </div>

                            <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl">
                                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-8 text-center">Fulfillment Actions</p>

                                <div className="flex flex-col gap-4">
                                    {selectedOrder.order.status === 'Pending' && (
                                        <>
                                            <button
                                                disabled={updating}
                                                onClick={() => handleStatusUpdate(selectedOrder.order.id, 'Confirmed')}
                                                className="w-full bg-green-600 hover:bg-green-500 py-4 rounded-2xl font-black uppercase tracking-widest transition-all disabled:opacity-50"
                                            >
                                                ✅ Confirm Order
                                            </button>
                                            <button
                                                disabled={updating}
                                                onClick={() => handleStatusUpdate(selectedOrder.order.id, 'Cancelled')}
                                                className="w-full bg-white/10 hover:bg-red-600 py-4 rounded-2xl font-black uppercase tracking-widest transition-all disabled:opacity-50"
                                            >
                                                ✕ Cancel Order
                                            </button>
                                        </>
                                    )}
                                    {selectedOrder.order.status === 'Confirmed' && (
                                        <button
                                            disabled={updating}
                                            onClick={() => handleStatusUpdate(selectedOrder.order.id, 'OutForDelivery')}
                                            className="w-full bg-purple-600 hover:bg-purple-500 py-4 rounded-2xl font-black uppercase tracking-widest transition-all disabled:opacity-50"
                                        >
                                            🚚 Ship for Delivery
                                        </button>
                                    )}
                                    {selectedOrder.order.status === 'OutForDelivery' && (
                                        <button
                                            disabled={updating}
                                            onClick={() => handleStatusUpdate(selectedOrder.order.id, 'Delivered')}
                                            className="w-full bg-green-600 hover:bg-green-500 py-4 rounded-2xl font-black uppercase tracking-widest transition-all disabled:opacity-50"
                                        >
                                            🏁 Mark as Delivered
                                        </button>
                                    )}
                                    {selectedOrder.order.status === 'Delivered' && (
                                        <div className="text-center py-4 text-green-400 font-black uppercase tracking-widest">
                                            Order Completed 🏆
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

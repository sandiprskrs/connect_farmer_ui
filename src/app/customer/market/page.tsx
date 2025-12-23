'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { vegetableApi, orderApi } from '@/services/api';
import { toast } from '@/lib/swal';

export default function CustomerMarket() {
    const { user } = useAuth();
    const [vegetables, setVegetables] = useState<any[]>([]);
    const [cart, setCart] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('All');

    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const delaySearch = setTimeout(() => {
            handleSearch();
        }, 300);
        return () => clearTimeout(delaySearch);
    }, [searchQuery, activeCategory]);

    const handleSearch = async () => {
        try {
            const data = await vegetableApi.search(searchQuery, activeCategory === 'All' ? undefined : activeCategory);
            setVegetables(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const addToCart = (veg: any, qty: number) => {
        const existing = cart.find(item => item.vegetableId === veg.id);
        if (existing) {
            setCart(cart.map(item => item.vegetableId === veg.id ? { ...item, quantityKg: item.quantityKg + qty } : item));
        } else {
            setCart([...cart, { vegetableId: veg.id, name: veg.name, quantityKg: qty, pricePerKg: veg.pricePerKg }]);
        }
        toast.success(`${veg.name} added to your basket! 🧺`);
    };

    const updateQuantity = (vegetableId: number, delta: number) => {
        setCart(prev => prev.map(item => {
            if (item.vegetableId === vegetableId) {
                const newQty = Math.max(0.5, item.quantityKg + delta);
                return { ...item, quantityKg: Number(newQty.toFixed(1)) };
            }
            return item;
        }));
    };

    const removeFromCart = (vegetableId: number) => {
        const item = cart.find(i => i.vegetableId === vegetableId);
        setCart(prev => prev.filter(i => i.vegetableId !== vegetableId));
        if (item) toast.success(`${item.name} removed from basket.`);
    };

    const placeOrder = async () => {
        if (cart.length === 0) return;
        try {
            const totalAmount = cart.reduce((acc, item) => acc + (item.quantityKg * item.pricePerKg), 0);
            await orderApi.place({ items: cart, totalAmount, deliveryAddress: 'Local Farm Pickup' });
            toast.success('Order placed! Farmer John is picking your veggies now. 🥕');
            setCart([]);
        } catch (err) {
            toast.error('Harvest delivery failed. Try again!');
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="animate-bounce text-4xl">🥦</div>
        </div>
    );

    return (
        <div className="min-h-screen pb-20">
            {/* Hero Section */}
            <section className="relative h-[400px] flex items-center justify-center text-center px-4 mb-12 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?q=80&w=2070&auto=format&fit=crop"
                        className="w-full h-full object-cover scale-110 blur-[1px]"
                        alt="Farm Background"
                    />
                    <div className="absolute inset-0 bg-green-900/40 backdrop-blur-[1px]"></div>
                </div>

                <div className="relative z-10 text-white max-w-3xl">
                    <span className="bg-green-500/20 text-green-300 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-widest mb-4 inline-block border border-green-500/30 backdrop-blur-md">
                        Fresh from the soil
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 drop-shadow-lg leading-tight">
                        Today&apos;s <span className="text-yellow-400">Harvest</span> <br />
                        Direct to You.
                    </h1>
                    <p className="text-xl text-green-50 max-w-xl mx-auto opacity-90 leading-relaxed">
                        No middleman, no warehouses. Just pure, organic goodness picked this morning for your kitchen.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-12">
                {/* Main Content */}
                <div className="flex-grow">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
                        <div>
                            <h2 className="text-4xl font-black text-gray-900">The Market</h2>
                            <p className="text-gray-500 font-medium">Available until sunset today</p>
                        </div>
                        <div className="flex flex-col md:flex-row items-center gap-4">
                            <div className="relative w-full md:w-64">
                                <input
                                    type="text"
                                    placeholder="Search harvest..."
                                    className="w-full bg-white border border-gray-100 rounded-full py-3 px-6 pl-12 focus:ring-4 focus:ring-green-100 outline-none transition-all font-bold text-gray-900 shadow-sm"
                                    value={searchQuery}
                                    onChange={e => setSearchQuery(e.target.value)}
                                />
                                <span className="absolute left-5 top-1/2 -translate-y-1/2">🔍</span>
                            </div>
                            <div className="flex gap-1 bg-gray-100/50 p-1 rounded-full overflow-x-auto max-w-full no-scrollbar">
                                {['All', 'Root', 'Leafy', 'Fruit', 'Legume', 'Other'].map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeCategory === cat
                                            ? 'bg-green-600 text-white shadow-md'
                                            : 'text-gray-500 hover:text-green-600'
                                            }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                        {vegetables.map((veg) => (
                            <div key={veg.id} className="group glass rounded-[2.5rem] p-4 card-hover overflow-hidden">
                                <div className="relative h-60 w-full rounded-[2rem] overflow-hidden mb-6">
                                    <img
                                        src={veg.imageUrl || 'https://images.unsplash.com/photo-1566385101042-1a0aa0c12e8c?q=80&w=2030&auto=format&fit=crop'}
                                        alt={veg.name}
                                        className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-4 py-1 rounded-full font-black text-green-700 shadow-sm">
                                        ${veg.pricePerKg}/kg
                                    </div>
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                </div>
                                <div className="px-2">
                                    <h3 className="text-2xl font-black mb-2 text-gray-900 group-hover:text-green-700 transition-colors uppercase tracking-tight">{veg.name}</h3>
                                    <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed font-medium">{veg.description}</p>
                                    <div className="flex justify-between items-center">
                                        <div className="flex flex-col">
                                            <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Stock remaining</span>
                                            <span className="font-black text-gray-700">{veg.availableKg} kg left</span>
                                        </div>
                                        <button
                                            onClick={() => addToCart(veg, 1)}
                                            className="btn-premium group-hover:px-8 transition-all"
                                        >
                                            Add To Basket
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Glassmorphism Sidebar Cart */}
                <div className="w-full lg:w-[400px]">
                    <div className="glass p-8 rounded-[3rem] shadow-2xl sticky top-24 border border-white/40">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-3xl font-black text-gray-900">Your Basket</h2>
                            <span className="bg-green-100 text-green-700 w-10 h-10 flex items-center justify-center rounded-full font-bold">
                                {cart.length}
                            </span>
                        </div>

                        {cart.length === 0 ? (
                            <div className="py-20 text-center space-y-4">
                                <div className="text-6xl grayscale opacity-20">🥬</div>
                                <p className="text-gray-400 font-bold italic">Your basket is feeling light...</p>
                                <p className="text-xs text-gray-300">Add some farm-fresh picks!</p>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                <div className="max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                                    {cart.map((item, idx) => (
                                        <div key={idx} className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0 group">
                                            <div className="flex flex-col flex-grow">
                                                <span className="font-black text-gray-900 group-hover:text-green-600 transition-colors uppercase tracking-tight">{item.name}</span>
                                                <div className="flex items-center gap-4 mt-2">
                                                    <div className="flex items-center bg-gray-100 rounded-lg p-1">
                                                        <button
                                                            onClick={() => updateQuantity(item.vegetableId, -1)}
                                                            className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-md transition-all font-black text-gray-500"
                                                        >
                                                            -
                                                        </button>
                                                        <span className="w-12 text-center font-black text-sm">{item.quantityKg}kg</span>
                                                        <button
                                                            onClick={() => updateQuantity(item.vegetableId, 1)}
                                                            className="w-8 h-8 flex items-center justify-center hover:bg-white rounded-md transition-all font-black text-gray-500"
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFromCart(item.vegetableId)}
                                                        className="text-red-400 hover:text-red-600 p-2 hover:bg-red-50 rounded-full transition-all"
                                                        title="Remove from basket"
                                                    >
                                                        🗑️
                                                    </button>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-xs font-bold text-gray-400 mb-1">${item.pricePerKg}/kg</div>
                                                <div className="font-black text-green-700 bg-green-50 px-3 py-1 rounded-lg">
                                                    ${(item.quantityKg * item.pricePerKg).toFixed(2)}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="bg-green-900 text-white p-8 rounded-[2rem] shadow-xl shadow-green-900/20">
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="font-bold opacity-70">Total Harvest Cost</span>
                                        <span className="text-4xl font-black text-yellow-400">
                                            ${cart.reduce((acc, item) => acc + (item.quantityKg * item.pricePerKg), 0).toFixed(2)}
                                        </span>
                                    </div>
                                    <button
                                        onClick={placeOrder}
                                        className="w-full bg-white text-green-900 py-5 rounded-2xl font-black text-xl hover:bg-yellow-400 transition-all active:scale-95 shadow-lg"
                                    >
                                        CONFIRM ORDER
                                    </button>
                                    <p className="text-center text-[10px] mt-4 opacity-50 uppercase tracking-widest font-black italic">
                                        By confirming, you agree to local farm pickup within 24h
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

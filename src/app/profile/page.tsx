'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { profileApi } from '@/services/api';
import { toast } from '@/lib/swal';

export default function ProfilePage() {
    const { user, loading: authLoading } = useAuth();
    const [profile, setProfile] = useState({
        name: '',
        phoneNumber: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        postalCode: ''
    });
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (user) {
            loadProfile();
        }
    }, [user]);

    const loadProfile = async () => {
        try {
            const data = await profileApi.get();
            setProfile(data);
        } catch (err) {
            toast.error('Failed to load profile details');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        try {
            await profileApi.update(profile);
            toast.success('Profile updated successfully! ✨');
        } catch (err) {
            toast.error('Failed to save changes');
        } finally {
            setSaving(false);
        }
    };

    if (authLoading || loading) return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="animate-pulse text-4xl">👤</div>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 py-20 px-4">
            <div className="max-w-3xl mx-auto">
                <div className="mb-12 text-center">
                    <span className="text-xs font-black text-green-600 uppercase tracking-[0.3em] mb-4 block">Account Settings</span>
                    <h1 className="text-5xl font-black text-gray-900 tracking-tighter">Your <span className="text-green-600">Profile</span></h1>
                </div>

                <div className="glass rounded-[3rem] p-10 md:p-16 shadow-2xl border-white/50">
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="md:col-span-2">
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Full Name</label>
                                <input
                                    required
                                    className="w-full bg-slate-50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold"
                                    value={profile.name}
                                    onChange={e => setProfile({ ...profile, name: e.target.value })}
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Phone Number</label>
                                <input
                                    className="w-full bg-slate-50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold"
                                    value={profile.phoneNumber || ''}
                                    onChange={e => setProfile({ ...profile, phoneNumber: e.target.value })}
                                    placeholder="+1 234 567 890"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1">City</label>
                                <input
                                    className="w-full bg-slate-50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold"
                                    value={profile.city || ''}
                                    onChange={e => setProfile({ ...profile, city: e.target.value })}
                                    placeholder="Springfield"
                                />
                            </div>

                            <div className="md:col-span-2">
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Address Line 1</label>
                                <input
                                    className="w-full bg-slate-50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold"
                                    value={profile.addressLine1 || ''}
                                    onChange={e => setProfile({ ...profile, addressLine1: e.target.value })}
                                    placeholder="123 Farm Road"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Address Line 2 (Opt)</label>
                                <input
                                    className="w-full bg-slate-50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold"
                                    value={profile.addressLine2 || ''}
                                    onChange={e => setProfile({ ...profile, addressLine2: e.target.value })}
                                    placeholder="Suite 45"
                                />
                            </div>

                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Postal Code</label>
                                <input
                                    className="w-full bg-slate-50 border border-gray-100 rounded-2xl px-6 py-4 focus:bg-white focus:ring-8 focus:ring-green-600/5 focus:border-green-600 outline-none transition-all font-bold"
                                    value={profile.postalCode || ''}
                                    onChange={e => setProfile({ ...profile, postalCode: e.target.value })}
                                    placeholder="123456"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={saving}
                            className="btn-premium w-full !py-5 !text-xl shadow-2xl shadow-green-600/30 font-black tracking-tighter uppercase disabled:opacity-50"
                        >
                            {saving ? 'Saving Changes...' : 'Update Profile 🚀'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

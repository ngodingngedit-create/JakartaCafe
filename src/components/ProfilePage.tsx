import React from 'react';
import { ArrowLeft, User, Heart, Settings, LogOut, MapPin, Coffee, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfilePage: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <div className="bg-white px-4 py-4 flex items-center gap-4 shadow-sm sticky top-0 z-20">
                <button
                    onClick={() => navigate('/')}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                    <ArrowLeft size={24} className="text-gray-700" />
                </button>
                <h1 className="text-xl font-bold text-gray-900">Profil Saya</h1>
            </div>

            <div className="flex-1 overflow-y-auto p-4 max-w-2xl mx-auto w-full">
                {/* Profile Card */}
                <div className="bg-white rounded-3xl p-6 shadow-sm mb-6 flex flex-col items-center text-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-amber-200 to-orange-100 p-1 mb-4 shadow-inner">
                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                            <User size={40} className="text-amber-500" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-extrabold text-gray-900">Pengguna Baru</h2>
                    <p className="text-gray-500 text-sm mb-4">Bergabung sejak 2024</p>
                    <div className="px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wide">
                        Member Basic
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col items-center">
                        <div className="text-2xl font-bold text-gray-900">0</div>
                        <div className="text-gray-500 text-xs mt-1">Review</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col items-center">
                        <div className="text-2xl font-bold text-gray-900">0</div>
                        <div className="text-gray-500 text-xs mt-1">Favorit</div>
                    </div>
                    <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col items-center">
                        <div className="text-2xl font-bold text-gray-900">0</div>
                        <div className="text-gray-500 text-xs mt-1">Dikunjungi</div>
                    </div>
                </div>

                {/* Menu List */}
                <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
                    <button className="w-full p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors border-b border-gray-100">
                        <div className="w-10 h-10 rounded-full bg-rose-50 flex items-center justify-center text-rose-500">
                            <Heart size={20} />
                        </div>
                        <div className="flex-1 text-left">
                            <span className="font-semibold text-gray-900 block">Kafe Favorit</span>
                            <span className="text-gray-400 text-xs">Daftar kafe yang kamu simpan</span>
                        </div>
                        <div className="text-gray-300">›</div>
                    </button>
                    <button className="w-full p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors border-b border-gray-100">
                        <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
                            <Settings size={20} />
                        </div>
                        <div className="flex-1 text-left">
                            <span className="font-semibold text-gray-900 block">Pengaturan</span>
                            <span className="text-gray-400 text-xs">Notifikasi dan privasi</span>
                        </div>
                        <div className="text-gray-300">›</div>
                    </button>
                    <button className="w-full p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors text-red-600">
                        <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                            <LogOut size={20} />
                        </div>
                        <span className="font-semibold flex-1 text-left">Keluar</span>
                    </button>
                </div>

                <div className="mt-8 text-center text-gray-400 text-xs">
                    v1.0.0 • Jakarta Cafe Finder
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;

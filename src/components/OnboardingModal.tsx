import React, { useState } from 'react';
import { FilterOptions } from '../types';
import {
    X,
    ChevronRight,
    ChevronLeft,
    Coffee,
    Wifi,
    Sun,
    Clock,
    Music,
    Heart,
    ExternalLink,
    Zap
} from 'lucide-react';

interface OnboardingModalProps {
    filters: FilterOptions;
    onFilterChange: (filters: FilterOptions) => void;
    onClose: () => void;
}

const OnboardingModal: React.FC<OnboardingModalProps> = ({ filters, onFilterChange, onClose }) => {
    const [step, setStep] = useState(1);

    const handleNext = () => setStep(step + 1);
    const handlePrev = () => setStep(step - 1);

    const handleToggle = (key: keyof FilterOptions) => {
        if (typeof filters[key] === 'boolean') {
            onFilterChange({
                ...filters,
                [key]: !filters[key]
            });
        }
    };

    const renderStep1 = () => (
        <div className="animate-fade-in text-center">
            <div className="relative mb-6 group">
                <img
                    src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=1000&auto=format&fit=crop"
                    alt="Recommended Cafe"
                    className="w-full h-64 object-cover rounded-2xl shadow-lg transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <div className="absolute top-4 right-4 bg-yellow-400 text-gray-900 font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2 animate-bounce">
                    <Zap size={18} />
                    <span>Editor's Pick!</span>
                </div>
            </div>
            <h2 className="text-3xl font-extrabold text-gray-800 mb-3 flex items-center justify-center gap-3">
                <Coffee className="text-cafe-brown" size={32} />
                Senandung Kopi Jakarta
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed max-w-md mx-auto">
                Nikmati suasana tenang dan kopi pilihan terbaik di jantung Jakarta Selatan.
                Tempat yang cocok untuk WFC (Work From Cafe) atau sekedar bersantai.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
                <span className="bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5">
                    <Wifi size={14} /> High Speed WiFi
                </span>
                <span className="bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5">
                    <Sun size={14} /> Cozy Outdoor
                </span>
                <span className="bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-sm font-semibold flex items-center gap-1.5">
                    <Music size={14} /> Live Music
                </span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
                <button
                    onClick={onClose}
                    className="flex-1 px-6 py-4 border-2 border-gray-200 text-gray-500 rounded-2xl font-bold hover:bg-gray-50 transition-all text-lg"
                >
                    Skip Intro
                </button>
                <button
                    onClick={handleNext}
                    className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-[1.02] transition-all shadow-xl flex items-center justify-center gap-2 text-lg"
                >
                    Next Preference <ChevronRight size={24} />
                </button>
            </div>
        </div>
    );

    const renderStep2 = () => (
        <div className="animate-fade-in">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-2">Pilih Preferensi Kamu</h2>
            <p className="text-gray-600 mb-8">Bantu kami merekomendasikan tempat yang paling pas buat kamu hari ini.</p>

            <div className="grid grid-cols-1 gap-4 mb-10">
                {[
                    { key: 'hasWifi', label: 'Cari tempat yang ada WiFi kenceng', icon: Wifi, color: 'blue' },
                    { key: 'outdoorSeating', label: 'Pengen yang ada area Outdoor', icon: Sun, color: 'yellow' },
                    { key: 'open24h', label: 'Lagi butuh yang buka 24 Jam', icon: Clock, color: 'indigo' },
                    { key: 'liveMusic', label: 'Suka sama kafe yang ada Live Music', icon: Music, color: 'purple' },
                ].map((item) => (
                    <button
                        key={item.key}
                        onClick={() => handleToggle(item.key as keyof FilterOptions)}
                        className={`flex items-center p-5 rounded-2xl border-2 transition-all duration-300 ${filters[item.key as keyof FilterOptions]
                            ? `bg-${item.color}-50 border-${item.color}-400 shadow-md transform scale-[1.02]`
                            : 'bg-white border-gray-100 hover:border-gray-300'
                            }`}
                    >
                        <div className={`p-3 rounded-xl bg-${item.color}-100 text-${item.color}-600 mr-5 shadow-sm`}>
                            <item.icon size={28} />
                        </div>
                        <span className={`flex-1 text-left font-bold text-lg ${filters[item.key as keyof FilterOptions] ? `text-${item.color}-800` : 'text-gray-700'
                            }`}>
                            {item.label}
                        </span>
                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${filters[item.key as keyof FilterOptions]
                            ? `bg-${item.color}-500 border-${item.color}-500`
                            : 'border-gray-200'
                            }`}>
                            {filters[item.key as keyof FilterOptions] && (
                                <span className="text-white font-black">✓</span>
                            )}
                        </div>
                    </button>
                ))}
            </div>

            <div className="flex gap-4">
                <button
                    onClick={handlePrev}
                    className="flex-1 px-6 py-4 bg-gray-100 text-gray-700 rounded-2xl font-bold hover:bg-gray-200 transition-all flex items-center justify-center gap-2 text-lg"
                >
                    <ChevronLeft size={24} /> Back
                </button>
                <button
                    onClick={handleNext}
                    className="flex-1 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl font-bold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-[1.02] transition-all shadow-xl flex items-center justify-center gap-2 text-lg"
                >
                    Last Step <ChevronRight size={24} />
                </button>
            </div>
        </div>
    );

    const renderStep3 = () => (
        <div className="animate-fade-in text-center">
            <div className="w-24 h-24 bg-red-100 text-red-600 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-lg transform -rotate-6">
                <Heart size={48} fill="currentColor" />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-800 mb-3">Support Developer</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
                Sistem ini dibuat gratis untuk membantu warga Jakarta mencari tempat nongkrong asik.
                Kalo ngerasa terbantu, traktat mimin kopi via Saweria yuk!
            </p>

            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 border-2 border-orange-200 p-8 rounded-[32px] mb-10 relative overflow-hidden group shadow-lg">
                <div className="relative z-10 flex flex-col items-center">
                    <div className="bg-orange-100 p-4 rounded-2xl mb-6 shadow-inner">
                        <Coffee size={48} className="text-orange-600 animate-bounce" />
                    </div>

                    <h3 className="text-2xl font-black text-orange-800 mb-4 tracking-tight">Traktir Kopi Mimin</h3>
                    <p className="text-orange-700 font-medium mb-8 max-w-xs">
                        Setiap donasi sangat berarti untuk kelangsungan server dan update data terbaru!
                    </p>

                    <a
                        href="https://saweria.co/NgodingNgedit"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn relative inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-2xl font-black text-xl hover:from-orange-600 hover:to-orange-700 transition-all shadow-[0_10px_20px_-5px_rgba(249,115,22,0.4)] hover:shadow-[0_15px_30px_-5px_rgba(249,115,22,0.6)] transform hover:scale-[1.05] active:scale-95 overflow-hidden"
                    >
                        <span className="relative z-10 flex items-center gap-3">
                            Buka Saweria <ExternalLink size={24} />
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700 ease-in-out" />
                    </a>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-[-20px] right-[-20px] text-orange-200/30 transform rotate-45">
                    <Zap size={100} fill="currentColor" />
                </div>
                <div className="absolute bottom-[-20px] left-[-20px] text-orange-200/30 transform -rotate-12">
                    <Heart size={100} fill="currentColor" />
                </div>
            </div>



            <div className="flex gap-4">
                <button
                    onClick={handlePrev}
                    className="flex-1 px-6 py-4 bg-gray-100 text-gray-700 rounded-2xl font-bold hover:bg-gray-200 transition-all flex items-center justify-center gap-2 text-lg"
                >
                    <ChevronLeft size={24} /> Back
                </button>
                <button
                    onClick={onClose}
                    className="flex-1 px-6 py-4 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-2xl font-bold hover:from-green-700 hover:to-teal-700 transform hover:scale-[1.02] transition-all shadow-xl text-lg"
                >
                    Mulai Cari Cafe!
                </button>
            </div>
        </div>
    );

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-gray-900/80 backdrop-blur-md animate-fade-in"
                onClick={onClose}
            />

            {/* Modal Container */}
            <div className="relative w-full max-w-2xl bg-white rounded-[32px] shadow-2xl overflow-hidden animate-slide-up">
                {/* Progress Bar */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-gray-100">
                    <div
                        className="h-full bg-blue-600 transition-all duration-500 rounded-r-full"
                        style={{ width: `${(step / 3) * 100}%` }}
                    />
                </div>

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-all z-20"
                >
                    <X size={28} />
                </button>

                <div className="p-8 sm:p-12 max-h-[80vh] overflow-y-auto">
                    {step === 1 && renderStep1()}
                    {step === 2 && renderStep2()}
                    {step === 3 && renderStep3()}

                    {/* Step Indicator */}
                    <div className="flex justify-center gap-2 mt-10">
                        {[1, 2, 3].map((i) => (
                            <div
                                key={i}
                                className={`w-3 h-3 rounded-full transition-all duration-300 ${step === i ? 'w-8 bg-blue-600' : 'bg-gray-200'
                                    }`}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <style>{`
        .bg-cafe-brown { color: #8B4513; }
        .text-cafe-brown { color: #8B4513; }
        
        .bg-blue-50 { background-color: #eff6ff; }
        .bg-blue-100 { background-color: #dbeafe; }
        .bg-blue-400 { background-color: #60a5fa; }
        .bg-blue-500 { background-color: #3b82f6; }
        .border-blue-400 { border-color: #60a5fa; }
        .text-blue-600 { color: #2563eb; }
        .text-blue-700 { color: #1d4ed8; }
        .text-blue-800 { color: #1e40af; }

        .bg-yellow-50 { background-color: #fefce8; }
        .bg-yellow-100 { background-color: #fef9c3; }
        .bg-yellow-400 { background-color: #facc15; }
        .bg-yellow-500 { background-color: #eab308; }
        .border-yellow-400 { border-color: #facc15; }
        .text-yellow-600 { color: #ca8a04; }
        .text-yellow-700 { color: #a16207; }
        .text-yellow-800 { color: #854d0e; }

        .bg-indigo-50 { background-color: #eef2ff; }
        .bg-indigo-100 { background-color: #e0e7ff; }
        .bg-indigo-500 { background-color: #6366f1; }
        .border-indigo-400 { border-color: #818cf8; }
        .text-indigo-600 { color: #4f46e5; }
        .text-indigo-800 { color: #3730a3; }

        .bg-purple-50 { background-color: #faf5ff; }
        .bg-purple-100 { background-color: #f3e8ff; }
        .bg-purple-500 { background-color: #a855f7; }
        .border-purple-400 { border-color: #c084fc; }
        .text-purple-600 { color: #9333ea; }
        .text-purple-700 { color: #7e22ce; }
        .text-purple-800 { color: #6b21a8; }

        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        .animate-fade-in {
          animation: fade-in 0.5s ease-out forwards;
        }
        
        .animate-slide-up {
          animation: slide-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
        </div>
    );
};

export default OnboardingModal;

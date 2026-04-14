'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, ChevronLeft, Navigation } from 'lucide-react';
import { useRouter } from 'next/navigation';

const BRANCHES = [
    {
        id: 1,
        name: 'Филиал на Амира Темура',
        address: 'ул. Амира Темура, 14',
        workTime: '09:00 - 23:00',
        phone: '+998 90 123 45 67',
        distance: '1.2 км',
        location: 'https://maps.google.com'
    },
    {
        id: 2,
        name: 'Филиал в ТРЦ "Next"',
        address: 'ул. Бабура, 6, 3-й этаж',
        workTime: '10:00 - 22:00',
        phone: '+998 90 987 65 43',
        distance: '4.5 км',
        location: 'https://maps.google.com'
    },
    {
        id: 3,
        name: 'Филиал на Чиланзаре',
        address: 'квартал 2, д. 45',
        workTime: '08:00 - 00:00',
        phone: '+998 90 555 33 22',
        distance: '8.0 км',
        location: 'https://maps.google.com'
    }
];

export default function BranchesPage() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-white font-manrope pb-32">

            {/* Minimal Header */}
            <div className="sticky top-0 z-[100] bg-white/95 backdrop-blur-xl border-b border-gray-100/50 px-4 py-4">
                <div className="max-w-2xl mx-auto flex items-center justify-between relative">
                    <button
                        onClick={() => router.back()}
                        className="p-2 -ml-2 text-gray-400 hover:text-gray-900 transition-colors"
                    >
                        <ChevronLeft className="w-6 h-6" strokeWidth={1.8} />
                    </button>
                    <h1 className="text-[17px] font-bold text-gray-900 absolute left-1/2 -translate-x-1/2 tracking-tight">Наши филиалы</h1>
                    <div className="w-10"></div>
                </div>
            </div>

            <div className="max-w-2xl mx-auto px-4 py-6 space-y-4">

                {/* Information Banner */}
                <div className="bg-[#0766F1]/5 border border-[#0766F1]/10 rounded-[1.5rem] p-4 mb-4">
                    <p className="text-[13px] text-[#0766F1] font-medium leading-[1.5]">
                        Выберите ближайший к вам филиал для самовывоза или посещения нашего заведения.
                    </p>
                </div>

                {/* Branches List */}
                <div className="space-y-4">
                    {BRANCHES.map((branch, idx) => (
                        <motion.div
                            key={branch.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-[#F3F3F3] rounded-[1.5rem] p-4 flex flex-col gap-4"
                        >
                            <div className="flex items-start justify-between">
                                <div className="space-y-1">
                                    <h3 className="text-[16px] font-bold text-gray-900 tracking-tight">{branch.name}</h3>
                                    <div className="flex items-center gap-1.5 text-gray-400">
                                        <MapPin className="w-3.5 h-3.5" strokeWidth={2} />
                                        <span className="text-[12px] font-medium">{branch.address}</span>
                                    </div>
                                </div>
                                <div className="bg-white px-2 py-1 rounded-lg text-[10px] font-bold text-[#0766F1] shadow-sm border border-gray-50">
                                    {branch.distance}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="bg-white/50 rounded-xl p-3 flex items-center gap-2.5">
                                    <Clock className="w-4 h-4 text-gray-400" />
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-gray-400 font-medium">Режим работы</span>
                                        <span className="text-[12px] text-gray-900 font-bold">{branch.workTime}</span>
                                    </div>
                                </div>
                                <div className="bg-white/50 rounded-xl p-3 flex items-center gap-2.5">
                                    <Phone className="w-4 h-4 text-gray-400" />
                                    <div className="flex flex-col">
                                        <span className="text-[10px] text-gray-400 font-medium">Телефон</span>
                                        <span className="text-[12px] text-gray-900 font-bold">{branch.phone}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-2.5 pt-1">
                                <button
                                    onClick={() => window.open(branch.location)}
                                    className="flex-1 bg-white text-gray-900 flex items-center justify-center gap-2 py-3 rounded-2xl text-[13px] font-bold border border-gray-100 active:scale-[0.98] transition-all"
                                >
                                    <Navigation className="w-4 h-4 text-[#0766F1]" strokeWidth={2.5} />
                                    Маршрут
                                </button>
                                <button
                                    onClick={() => window.location.href = `tel:${branch.phone}`}
                                    className="flex-1 bg-[#0766F1] text-white flex items-center justify-center gap-2 py-3 rounded-2xl text-[13px] font-bold active:scale-[0.98] transition-all"
                                >
                                    <Phone className="w-4 h-4" strokeWidth={2} />
                                    Позвонить
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Developer Credit */}
                <div className="pt-10 pb-4 text-center opacity-40">
                    <p className="text-[10px] font-medium text-gray-400">PIXEL STUDIO • 2026</p>
                </div>

            </div>
        </div>
    );
}

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, MapPin, ChevronLeft, Instagram, Facebook, Send } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function ContactsPage() {
    const router = useRouter();

    const socialLinks = [
        { icon: MessageCircle, label: 'Telegram', value: '@feruuuz1', href: 'https://t.me/feruuuz1', color: 'text-[#0088CC]', bg: 'bg-[#0088CC]/10' },
        { icon: Instagram, label: 'Instagram', value: '@hessa_doner', href: '#', color: 'text-[#E1306C]', bg: 'bg-[#E1306C]/10' },
        { icon: Facebook, label: 'Facebook', value: 'Hessa Doner', href: '#', color: 'text-[#1877F2]', bg: 'bg-[#1877F2]/10' },
    ];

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
                    <h1 className="text-[17px] font-medium text-gray-900 absolute left-1/2 -translate-x-1/2 tracking-tight">Контакты</h1>
                    <div className="w-10"></div>
                </div>
            </div>

            <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">

                {/* Support Block */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-[#F3F3F3] rounded-[1.5rem] p-5 flex flex-col gap-6"
                >
                    <div className="space-y-1">
                        <h2 className="text-[18px] font-medium text-gray-900 tracking-tight">Служба поддержки</h2>
                        <p className="text-[13px] text-gray-400 font-medium">Мы всегда на связи и готовы помочь с вашим заказом</p>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                        <button
                            onClick={() => window.location.href = 'tel:+9981234567'}
                            className="bg-white rounded-2xl p-4 flex items-center justify-between border border-gray-50 active:scale-[0.98] transition-all"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                                    <Phone className="w-5 h-5 text-green-500" strokeWidth={2} />
                                </div>
                                <div className="flex flex-col items-start">
                                    <span className="text-[14px] font-medium text-gray-900">+998 90 123 45 67</span>
                                    <span className="text-[11px] text-gray-400 font-medium tracking-tight">Единый номер поддержки</span>
                                </div>
                            </div>
                            <div className="bg-[#0766F1] text-white p-2 rounded-lg">
                                <Phone className="w-3.5 h-3.5" viewBox="0 0 24 24" />
                            </div>
                        </button>

                        <button
                            onClick={() => window.location.href = 'https://t.me/placeholder'}
                            className="bg-white rounded-2xl p-4 flex items-center justify-between border border-gray-50 active:scale-[0.98] transition-all"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                                    <Send className="w-5 h-5 text-blue-500 ml-[-2px] mt-[1px]" strokeWidth={2.5} />
                                </div>
                                <div className="flex flex-col items-start">
                                    <span className="text-[14px] font-medium text-gray-900">Telegram Чат</span>
                                    <span className="text-[11px] text-gray-400 font-medium tracking-tight">Ответим за 5 минут</span>
                                </div>
                            </div>
                            <div className="bg-[#0766F1] text-white p-2 rounded-lg">
                                <Send className="w-3.5 h-3.5" viewBox="0 0 24 24" />
                            </div>
                        </button>
                    </div>
                </motion.div>

                {/* Social Links */}
                <div className="space-y-3 pl-1 pt-2">
                    <h3 className="text-[13px] font-medium text-gray-400 uppercase tracking-widest">Мы в соцсетях</h3>
                    <div className="bg-[#F3F3F3] rounded-[1.5rem] p-1.5 flex flex-col gap-1">
                        {socialLinks.map((social, idx) => (
                            <button
                                key={idx}
                                onClick={() => window.open(social.href)}
                                className="w-full bg-white rounded-xl p-3.5 flex items-center justify-between border border-gray-50 active:scale-[0.98] transition-all"
                            >
                                <div className="flex items-center gap-3">
                                    <div className={`w-9 h-9 rounded-lg ${social.bg} flex items-center justify-center`}>
                                        <social.icon className={`w-5 h-5 ${social.color}`} strokeWidth={2} />
                                    </div>
                                    <div className="flex flex-col items-start">
                                        <span className="text-[13px] font-medium text-gray-900">{social.label}</span>
                                        <span className="text-[11px] text-gray-400 font-medium">{social.value}</span>
                                    </div>
                                </div>
                                <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center">
                                    <ChevronLeft className="w-4 h-4 text-gray-300 rotate-180" strokeWidth={3} />
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Email Block */}
                <div className="bg-[#F3F3F3] rounded-[1.5rem] p-5 flex items-center gap-4 border border-transparent active:border-gray-200 transition-all cursor-pointer">
                    <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center border border-gray-100 flex-shrink-0">
                        <Mail className="w-6 h-6 text-[#0766F1]" strokeWidth={2} />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[13px] text-gray-400 font-medium tracking-tight uppercase">Для предложений:</span>
                        <span className="text-[15px] font-medium text-gray-900">support@hessa.uz</span>
                    </div>
                </div>

                {/* Developer Credit */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="pt-10 pb-4 text-center flex flex-col items-center justify-center opacity-40 grayscale"
                >
                    <p className="text-[11px] font-medium text-gray-400">Powered by</p>
                    <div className="flex items-center gap-1.5 mt-0.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                        <span className="text-[13px] font-medium text-gray-400 tracking-wider">PIXEL STUDIO</span>
                    </div>
                    <p className="text-[9px] font-medium text-gray-300 mt-2 uppercase tracking-[2px]">Tashkent • 2026</p>
                </motion.div>

            </div>
        </div>
    );
}

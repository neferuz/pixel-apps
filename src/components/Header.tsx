'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, ChevronDown, MapPin, Navigation, X, Clock, ShoppingBag, Truck, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '@/img/logo.png';
import { cn } from '@/lib/utils';

import { usePathname } from 'next/navigation';

export const Header = () => {
    const pathname = usePathname();
    const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('delivery');
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (pathname === '/search' || pathname === '/cart' || pathname === '/checkout' || pathname === '/orders' || pathname === '/profile' || pathname === '/branches' || pathname === '/contacts' || pathname === '/about') return null;

    return (
        <>
            <motion.header
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-gray-100 transition-all duration-300"
            >
                <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                    {/* Main Branding & Search & Profile Row */}
                    <div className="flex h-16 items-center justify-between gap-4 sm:gap-8">

                        {/* Left: Logo & Brand Name */}
                        <div className="flex items-center gap-3 shrink-0">
                            <motion.div
                                whileHover={{ scale: 1.02 }}
                                className="relative h-10 w-10 overflow-hidden rounded-xl bg-[#0766F1] flex items-center justify-center p-1.5"
                            >
                                <Image
                                    src={logo}
                                    alt="SAAD bu Doner"
                                    className="object-contain"
                                    priority
                                />
                            </motion.div>
                            <div className="flex flex-col">
                                <h1 className="text-lg font-semibold tracking-tight text-gray-900 leading-none">
                                    SAAD <span className="font-normal text-gray-400">bu Doner</span>
                                </h1>
                            </div>
                        </div>

                        {/* Middle: Integrated Search Bar (Desktop) - Leads to search page */}
                        <div className="flex-1 max-w-lg hidden md:block border-x border-gray-50 px-8">
                            <Link href="/search" className="group relative block w-full">
                                <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                                    <Search className="h-4 w-4 text-gray-400 group-hover:text-[#0766F1] transition-colors" strokeWidth={1.5} />
                                </div>
                                <div className="w-full bg-gray-50/50 border border-transparent rounded-xl py-2 pl-10 pr-4 text-sm font-medium text-gray-400 flex items-center h-9 cursor-pointer group-hover:bg-blue-50/30 transition-all">
                                    Найти в меню...
                                </div>
                            </Link>
                        </div>

                        {/* Right: Actions */}
                        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
                            <Link href="/search" className="md:hidden p-2 text-gray-400 hover:text-[#0766F1] transition-colors">
                                <Search className="h-5 w-5" strokeWidth={1.5} />
                            </Link>

                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative h-9 w-9 rounded-full bg-gray-100 border border-gray-100 overflow-hidden p-0.5"
                            >
                                <div className="w-full h-full relative rounded-full overflow-hidden">
                                    <Image
                                        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100&q=80"
                                        alt="Avatar"
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </motion.button>
                        </div>
                    </div>

                    {/* Info row - Fixed & Visible */}
                    <div className="flex items-center justify-between pb-2.5 -mt-1 pt-0.5 border-t border-gray-50/50 shrink-0">
                        {/* Left: Address Button */}
                        <motion.div
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center gap-2.5 group flex-shrink-0 cursor-pointer py-1.5 transition-all hover:bg-gray-50/40 px-2 rounded-lg"
                        >
                            <div className="bg-[#0766F1]/5 p-1.5 rounded-lg text-[#0766F1]">
                                <Navigation className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </div>
                            <div className="flex flex-col min-w-0">
                                <div className="flex items-center gap-1">
                                    <span className="text-sm font-medium text-gray-700 truncate">Мирзо Улугбека, 12</span>
                                    <ChevronDown className="h-3.5 w-3.5 text-gray-300 transition-colors" strokeWidth={1.5} />
                                </div>
                            </div>
                        </motion.div>

                        {/* Right: Compact Delivery Switcher Button */}
                        <motion.button
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setIsModalOpen(true)}
                            className="group flex items-center gap-2 px-3 py-1.5 bg-gray-50/80 rounded-xl border border-gray-100/50 hover:bg-white hover:border-blue-100/30 transition-all ml-4"
                        >
                            <div className="flex items-center gap-2">
                                {deliveryType === 'delivery' ? (
                                    <Truck className="h-3.5 w-3.5 text-[#0766F1]" strokeWidth={1.5} />
                                ) : (
                                    <ShoppingBag className="h-3.5 w-3.5 text-[#0766F1]" strokeWidth={1.5} />
                                )}
                                <span className="text-xs font-semibold text-gray-700">
                                    {deliveryType === 'delivery' ? 'Доставка' : 'С собой'}
                                </span>
                            </div>
                            <ChevronDown className="h-3.5 w-3.5 text-gray-300 group-hover:text-gray-400 transition-colors" strokeWidth={1.5} />
                        </motion.button>
                    </div>
                </div>
            </motion.header>

            {/* COMPACT Delivery Modal Drawer */}
            <AnimatePresence>
                {isModalOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="fixed inset-0 z-[60] bg-black/20 backdrop-blur-[2px]"
                        />
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", damping: 30, stiffness: 300 }}
                            className="fixed bottom-0 inset-x-0 z-[70] bg-white rounded-t-[2rem] border-t border-gray-100 p-5 sm:p-6 shadow-none"
                        >
                            <div className="mx-auto w-10 h-1 bg-gray-100 rounded-full mb-6" />
                            <div className="max-w-md mx-auto space-y-5">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-xl font-semibold text-gray-900 font-manrope">Способ получения</h3>
                                    <button onClick={() => setIsModalOpen(false)} className="p-1.5 hover:bg-gray-50 rounded-full transition-colors text-gray-300">
                                        <X className="h-5 w-5" strokeWidth={1.5} />
                                    </button>
                                </div>
                                <div className="space-y-3">
                                    {[
                                        { id: 'delivery', title: 'Доставка', icon: Truck, time: '25-45 мин' },
                                        { id: 'pickup', title: 'С собой', icon: ShoppingBag, time: '10-20 мин' },
                                    ].map((option) => (
                                        <motion.div
                                            key={option.id}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => {
                                                setDeliveryType(option.id as any);
                                                setTimeout(() => setIsModalOpen(false), 200);
                                            }}
                                            className={cn(
                                                "group p-3 rounded-[1.2rem] bg-[#F3F3F3] transition-all cursor-pointer flex items-center justify-between border border-transparent",
                                                deliveryType === option.id && "border-[#0766F1]/10 bg-blue-50/30"
                                            )}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={cn(
                                                    "p-3 rounded-2xl transition-all",
                                                    deliveryType === option.id ? "bg-[#0766F1] text-white" : "bg-white text-gray-400 group-hover:text-gray-600"
                                                )}>
                                                    <option.icon className="h-5 w-5" strokeWidth={1.5} />
                                                </div>
                                                <div>
                                                    <p className={cn("text-[15px] font-semibold leading-none mb-1", deliveryType === option.id ? "text-gray-900" : "text-gray-500")}>
                                                        {option.title}
                                                    </p>
                                                    <p className="text-[11px] text-gray-400 font-medium">{option.time}</p>
                                                </div>
                                            </div>
                                            {deliveryType === option.id && (
                                                <div className="mr-3 bg-[#0766F1] h-1.5 w-1.5 rounded-full" />
                                            )}
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Clock, Package, MapPin, Search, Receipt, ArrowRight, ChevronRight, X } from 'lucide-react';
import { cn, formatPrice } from '@/lib/utils';
import { useRouter } from 'next/navigation';

// Mock data
const MOCK_ORDERS = [
    {
        id: '12491',
        date: 'Сегодня, 14:30',
        status: 'delivering', // delivering, preparing, delivered
        items: [
            { name: 'Комбо Дуэт', img: 'https://i.pinimg.com/1200x/37/c0/e1/37c0e1b9a4f1c381fb6e2f3015a4d467.jpg', qty: 1, price: 85000 },
            { name: 'Острый соус', img: 'https://i.pinimg.com/736x/57/0c/49/570c496eefeb8602220405d58e958d94.jpg', qty: 1, price: 5000 },
            { name: 'Кетчуп', img: 'https://i.pinimg.com/1200x/9a/da/68/9ada6890db0e8033a56f9a3e7bf079ad.jpg', qty: 2, price: 5000 }
        ],
        total: 100000,
        address: 'ул. Амира Темура, 14, кв 45',
    },
    {
        id: '12480',
        date: 'Вчера, 19:15',
        status: 'delivered',
        items: [
            { name: 'Классический Бургер', img: 'https://i.pinimg.com/1200x/98/8f/58/988f5819915aac8ad4c9a567d40110e4.jpg', qty: 1, price: 50000 },
            { name: 'Картофель фри كبير', img: 'https://i.pinimg.com/736x/c5/d0/25/c5d025baf8dfacfdbaef2b6afee0d8b5.jpg', qty: 1, price: 20000 },
            { name: 'Кола 1л', img: 'https://i.pinimg.com/736x/b3/f4/f5/b3f4f5d846ea7e1bc067297602413aa4.jpg', qty: 1, price: 15000 }
        ],
        total: 85000,
        address: 'Умида 12, кв 5',
    },
    {
        id: '12455',
        date: '5 марта, 12:00',
        status: 'delivered',
        items: [
            { name: 'Чизбургер', img: 'https://i.pinimg.com/1200x/98/8f/58/988f5819915aac8ad4c9a567d40110e4.jpg', qty: 1, price: 30000 },
            { name: 'Фри', img: 'https://i.pinimg.com/736x/c5/d0/25/c5d025baf8dfacfdbaef2b6afee0d8b5.jpg', qty: 1, price: 12000 },
            { name: 'Сырный соус', img: 'https://i.pinimg.com/736x/57/0c/49/570c496eefeb8602220405d58e958d94.jpg', qty: 1, price: 4000 },
            { name: 'Фанта', img: 'https://i.pinimg.com/736x/21/cd/7b/21cd7b1ca76b26ddf9543fbde7227c9b.jpg', qty: 1, price: 5000 }
        ],
        total: 51000,
        address: 'ул. Амира Темура, 14, кв 45',
    }
];

const getStatusConfig = (status: string) => {
    switch (status) {
        case 'preparing': return { label: 'Готовится', color: 'text-amber-500', bg: 'bg-amber-500/10', icon: Clock };
        case 'delivering': return { label: 'В пути', color: 'text-[#0766F1]', bg: 'bg-[#0766F1]/10', icon: Package };
        case 'delivered': return { label: 'Доставлен', color: 'text-green-500', bg: 'bg-green-500/10', icon: CheckCircle2 };
        default: return { label: 'Неизвестно', color: 'text-gray-500', bg: 'bg-gray-500/10', icon: Package };
    }
};

export default function OrdersPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'active' | 'history'>('active');
    const [selectedOrder, setSelectedOrder] = useState<typeof MOCK_ORDERS[0] | null>(null);

    React.useEffect(() => {
        if (selectedOrder) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedOrder]);

    const activeOrders = MOCK_ORDERS.filter(o => o.status !== 'delivered');
    const historyOrders = MOCK_ORDERS.filter(o => o.status === 'delivered');
    const displayOrders = activeTab === 'active' ? activeOrders : historyOrders;

    return (
        <div className="min-h-screen bg-white font-manrope pb-32">

            {/* Minimal Header */}
            <div className="sticky top-0 z-[100] bg-white/95 backdrop-blur-xl border-b border-gray-100/50 px-4 py-4">
                <div className="max-w-2xl mx-auto flex items-center justify-between relative">
                    <div className="w-10">
                        {/* Empty space for flex balance if we ever add a back button */}
                    </div>
                    <h1 className="text-[17px] font-bold text-gray-900 absolute left-1/2 -translate-x-1/2 tracking-tight">Мои заказы</h1>
                    <button className="w-10 h-10 flex items-center justify-center bg-gray-50 rounded-full active:scale-95 transition-all text-gray-500 hover:text-gray-900">
                        <Search className="w-5 h-5" strokeWidth={2} />
                    </button>
                </div>
            </div>

            <div className="max-w-2xl mx-auto px-4 py-6">

                {/* Custom Tabs */}
                <div className="bg-[#F3F3F3] p-1.5 rounded-[1.25rem] flex relative mb-6">
                    <div className="w-1/2 relative z-10 flex">
                        <button
                            onClick={() => setActiveTab('active')}
                            className={cn(
                                "flex-1 py-3 rounded-xl text-[14px] font-medium transition-all flex items-center justify-center gap-2",
                                activeTab === 'active' ? "text-[#0766F1]" : "text-gray-500 hover:text-gray-700"
                            )}
                        >
                            <Clock className="w-4 h-4" strokeWidth={2} />
                            <span>Активные {activeOrders.length > 0 && <span className="ml-0.5 text-[11px] bg-white text-[#0766F1] px-1.5 py-0.5 rounded-full font-bold shadow-sm">{activeOrders.length}</span>}</span>
                        </button>
                    </div>
                    <div className="w-1/2 relative z-10 flex">
                        <button
                            onClick={() => setActiveTab('history')}
                            className={cn(
                                "flex-1 py-3 rounded-xl text-[14px] font-medium transition-all flex items-center justify-center gap-2",
                                activeTab === 'history' ? "text-[#0766F1]" : "text-gray-500 hover:text-gray-700"
                            )}
                        >
                            <Receipt className="w-4 h-4" strokeWidth={2} />
                            <span>История</span>
                        </button>
                    </div>

                    {/* Sliding Background */}
                    <motion.div
                        layout
                        initial={false}
                        animate={{
                            x: activeTab === 'active' ? '0%' : '100%'
                        }}
                        transition={{ type: "spring", stiffness: 400, damping: 30 }}
                        className="absolute top-1.5 bottom-1.5 left-1.5 w-[calc(50%-0.375rem)] bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.04)] ring-1 ring-black/5"
                    />
                </div>

                {/* Orders List */}
                <div className="space-y-4">
                    <AnimatePresence mode="popLayout" initial={false}>
                        {displayOrders.length > 0 ? (
                            displayOrders.map((order) => {
                                const StatusConfig = getStatusConfig(order.status);

                                return (
                                    <motion.div
                                        layout
                                        key={order.id}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="bg-[#F3F3F3] rounded-[1.25rem] p-3.5 flex flex-col gap-2"
                                    >
                                        {/* Order Header */}
                                        <div className="flex items-start justify-between border-b border-gray-200/60 pb-2.5">
                                            <div>
                                                <span className="text-[11px] text-gray-500 font-medium block mb-0.5">{order.date}</span>
                                                <span className="text-[15px] text-gray-900 font-bold tracking-tight">Заказ №{order.id}</span>
                                            </div>
                                            <div className={cn("px-2 py-1 rounded-[0.5rem] flex items-center gap-1", StatusConfig.bg)}>
                                                <StatusConfig.icon className={cn("w-3 h-3", StatusConfig.color)} strokeWidth={2.5} />
                                                <span className={cn("text-[10px] font-bold uppercase tracking-widest", StatusConfig.color)}>
                                                    {StatusConfig.label}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Order Items & Address */}
                                        <div
                                            onClick={() => setSelectedOrder(order)}
                                            className="flex items-center gap-3 mt-1 cursor-pointer active:opacity-70 transition-opacity"
                                        >

                                            {/* Overlapping small item images */}
                                            <div className="flex -space-x-2.5 flex-shrink-0">
                                                {order.items.slice(0, 3).map((item, idx) => (
                                                    <div key={idx} className="relative w-9 h-9 rounded-full border-[1.5px] border-[#F3F3F3] bg-white overflow-hidden z-10">
                                                        <Image src={item.img} alt={item.name} fill className="object-cover" />
                                                    </div>
                                                ))}
                                                {order.items.length > 3 && (
                                                    <div className="relative w-9 h-9 rounded-full border-[1.5px] border-[#F3F3F3] bg-white flex items-center justify-center z-0">
                                                        <span className="text-[10px] font-bold text-gray-400">+{order.items.length - 3}</span>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="flex-1 min-w-0 pr-1">
                                                <p className="text-[12px] text-gray-800 font-medium leading-[1.3] line-clamp-1">
                                                    {order.items.map(i => i.name).join(', ')}
                                                </p>
                                                <div className="flex items-center gap-1 mt-1 text-gray-400">
                                                    <MapPin className="w-3 h-3 flex-shrink-0" strokeWidth={2} />
                                                    <span className="text-[11px] font-medium truncate">{order.address}</span>
                                                </div>
                                            </div>

                                            <div className="flex-shrink-0 self-center">
                                                <ChevronRight className="w-4 h-4 text-gray-300" />
                                            </div>
                                        </div>

                                        {/* Order Footer Actions & Total */}
                                        <div className="pt-3 mt-1.5 border-t border-gray-200/60 flex items-center justify-between">
                                            <span className="text-[15px] font-medium text-gray-900">{formatPrice(order.total)} UZS</span>

                                            {activeTab === 'active' ? (
                                                <button className="bg-white text-[#0766F1] font-bold text-[12px] py-1.5 px-4 rounded-[0.75rem] active:scale-95 transition-all text-center flex items-center gap-1 hover:bg-gray-50 border border-gray-100">
                                                    Отследить
                                                </button>
                                            ) : (
                                                <button className="bg-[#0766F1] text-white font-medium text-[12px] py-1.5 px-4 rounded-[0.75rem] active:scale-95 transition-all text-center flex items-center gap-1 hover:bg-[#065bda]">
                                                    Повторить
                                                    <ArrowRight className="w-3 h-3" strokeWidth={2} />
                                                </button>
                                            )}
                                        </div>
                                    </motion.div>
                                );
                            })
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="flex flex-col items-center justify-center py-16 text-center"
                            >
                                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                                    <Receipt className="w-8 h-8 text-gray-300" />
                                </div>
                                <h3 className="text-[17px] font-bold text-gray-900 tracking-tight mb-2">
                                    Пока нет заказов
                                </h3>
                                <p className="text-sm text-gray-500 mb-6 max-w-[200px]">
                                    {activeTab === 'active'
                                        ? "Ваши текущие заказы будут отображаться здесь"
                                        : "История ваших доставок пуста"}
                                </p>
                                <button
                                    onClick={() => router.push('/')}
                                    className="bg-[#0766F1] text-white font-medium text-[14px] py-3.5 px-8 rounded-2xl active:scale-95 transition-all"
                                >
                                    Перейти в меню
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

            </div>

            {/* Order Details Bottom Sheet */}
            <AnimatePresence>
                {selectedOrder && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedOrder(null)}
                            className="fixed inset-0 bg-black/40 z-[110] backdrop-blur-sm"
                        />

                        {/* Bottom Sheet */}
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            exit={{ y: "100%" }}
                            transition={{ type: "spring", damping: 25, stiffness: 200 }}
                            className="fixed bottom-0 left-0 right-0 z-[120] bg-[#F8F8F8] rounded-t-[1.5rem] flex flex-col max-h-[90vh] pb-8 overflow-hidden"
                        >
                            <div className="w-full flex items-center justify-center pt-3 pb-2 flex-shrink-0">
                                <div className="w-10 h-1.5 rounded-full bg-gray-300" />
                            </div>

                            <div className="px-5 pb-4 border-b border-gray-200">
                                <div className="flex justify-between items-start mb-1">
                                    <h2 className="text-[18px] font-bold text-gray-900 tracking-tight">Заказ №{selectedOrder.id}</h2>
                                    <button
                                        onClick={() => setSelectedOrder(null)}
                                        className="p-1 -mr-2 text-gray-400 hover:text-gray-900 bg-gray-100 rounded-full"
                                    >
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>
                                <p className="text-[13px] text-gray-500">{selectedOrder.date}</p>
                            </div>

                            <div className="overflow-y-auto px-5 py-4 space-y-4">
                                <div>
                                    <h3 className="text-[14px] font-bold text-gray-900 tracking-tight mb-3">Состав заказа</h3>
                                    <div className="bg-white rounded-[1.25rem] p-4 flex flex-col gap-3.5 border border-gray-100">
                                        {selectedOrder.items.map((item, idx) => (
                                            <div key={idx} className="flex items-center gap-3">
                                                <div className="relative w-12 h-12 bg-[#F3F3F3] rounded-[0.75rem] flex-shrink-0 overflow-hidden">
                                                    <Image src={item.img} alt={item.name} fill className="object-cover" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h4 className="text-[13px] font-medium text-gray-900 leading-tight">{item.name}</h4>
                                                    <p className="text-[12px] text-gray-500 mt-0.5">{item.qty} шт.</p>
                                                </div>
                                                <div className="text-[14px] font-medium text-gray-900 whitespace-nowrap">
                                                    {formatPrice(item.price * item.qty)} UZS
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-white rounded-[1.25rem] p-4 border border-gray-100 space-y-2.5">
                                    <div className="flex justify-between text-[13px]">
                                        <span className="text-gray-500 font-medium tracking-tight">Доставка по адресу</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <MapPin className="w-4 h-4 text-[#0766F1] flex-shrink-0 mt-0.5" strokeWidth={2.5} />
                                        <span className="text-[14px] font-medium text-gray-900 leading-[1.3]">{selectedOrder.address}</span>
                                    </div>
                                </div>

                                <div className="bg-white rounded-[1.25rem] p-4 border border-gray-100 space-y-2.5">
                                    <div className="flex justify-between text-[14px]">
                                        <span className="text-gray-500 font-medium">Стоимость:</span>
                                        <span className="text-[16px] font-medium text-gray-900">{formatPrice(selectedOrder.total)} UZS</span>
                                    </div>
                                </div>

                            </div>


                        </motion.div>
                    </>
                )}
            </AnimatePresence>

        </div>
    );
}


import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Scissors, 
  Calendar, 
  User, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  ChevronLeft, 
  Star,
  Bell,
  Menu,
  X,
  Plus,
  Trash2,
  Settings,
  LogOut,
  LayoutDashboard,
  Users
} from 'lucide-react';
import { BARBERS, BRANCHES, SERVICES } from '../constants';
import { Barber, Booking, Service, Branch } from '../types';
import { format, addDays, startOfToday } from 'date-fns';
import { ar } from 'date-fns/locale';

interface UserViewProps {
  bookings: Booking[];
  onAddBooking: (booking: Booking) => void;
  onSwitchRole: () => void;
}

export const UserView: React.FC<UserViewProps> = ({ bookings, onAddBooking, onSwitchRole }) => {
  const [activeTab, setActiveTab] = useState<'home' | 'bookings' | 'profile'>('home');
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingStep, setBookingStep] = useState(1);

  const timeSlots = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '16:00', '16:30', '17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00'
  ];

  const handleBook = () => {
    if (selectedBarber && selectedService && selectedTime) {
      const newBooking: Booking = {
        id: Math.random().toString(36).substr(2, 9),
        userId: 'user-1',
        userName: 'زبون تجريبي',
        barberId: selectedBarber.id,
        serviceId: selectedService.id,
        date: selectedDate.toISOString(),
        time: selectedTime,
        status: 'pending',
        totalPrice: selectedService.price,
      };
      onAddBooking(newBooking);
      setShowBookingModal(false);
      setBookingStep(1);
      setSelectedBarber(null);
      setSelectedService(null);
      setSelectedTime(null);
      setActiveTab('bookings');
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f7f5] text-[#221d10] font-sans" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-[#bd870a]/10 p-4 flex items-center justify-between">
        <div className="flex flex-col">
          <h1 className="text-[#bd870a] text-xl font-bold">صالون الملا</h1>
          <span className="text-[10px] text-[#bd870a]/60 uppercase tracking-widest">Quality Men Barbershop</span>
        </div>
        <div className="flex gap-2">
          <button onClick={onSwitchRole} className="p-2 rounded-full bg-[#bd870a]/10 text-[#bd870a] hover:bg-[#bd870a]/20 transition-colors">
            <LayoutDashboard size={20} />
          </button>
          <button className="p-2 rounded-full bg-[#bd870a]/10 text-[#bd870a]">
            <Bell size={20} />
          </button>
        </div>
      </header>

      <main className="flex-1 pb-24 overflow-y-auto">
        {activeTab === 'home' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 space-y-8">
            {/* Hero */}
            <section className="relative rounded-2xl overflow-hidden aspect-[16/9] shadow-xl border border-[#bd870a]/20">
              <img 
                src="https://images.unsplash.com/photo-1585747860715-2ba37e788b70?q=80&w=800&auto=format&fit=crop" 
                alt="Salon" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#221d10] via-transparent to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <span className="bg-[#bd870a] text-white px-3 py-1 rounded-full text-[10px] font-bold mb-2 inline-block">مفتوح الآن</span>
                <h2 className="text-2xl font-bold">فرع قرية ود الفضل</h2>
                <p className="text-xs opacity-80">الجزيرة، قرية ود الفضل، الشارع العام</p>
              </div>
            </section>

            {/* Services Summary */}
            <section className="bg-[#bd870a]/5 border border-[#bd870a]/20 rounded-2xl p-4 flex divide-x divide-x-reverse divide-[#bd870a]/10">
              <div className="flex-1 text-center">
                <p className="text-[10px] text-[#bd870a]/60 mb-1">حلاقة الكبار</p>
                <p className="text-lg font-bold text-[#bd870a]">5000 <span className="text-[10px]">ج.س</span></p>
              </div>
              <div className="flex-1 text-center">
                <p className="text-[10px] text-[#bd870a]/60 mb-1">حلاقة الأطفال</p>
                <p className="text-lg font-bold text-[#bd870a]">4000 <span className="text-[10px]">ج.س</span></p>
              </div>
            </section>

            {/* Barbers */}
            <section>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <Scissors size={20} className="text-[#bd870a]" />
                اختر حلاقك المفضل
              </h3>
              <div className="grid grid-cols-1 gap-4">
                {BARBERS.map((barber) => (
                  <motion.div 
                    key={barber.id}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setSelectedBarber(barber);
                      setShowBookingModal(true);
                    }}
                    className="bg-white border border-[#bd870a]/10 rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:border-[#bd870a]/30 transition-all cursor-pointer"
                  >
                    <div className="relative">
                      <img src={barber.imageUrl} alt={barber.name} className="w-16 h-16 rounded-full object-cover border-2 border-[#bd870a]/20" />
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-lg">{barber.name}</h4>
                      <p className="text-xs text-gray-500">{barber.specialty}</p>
                      <div className="flex items-center gap-1 mt-1 text-[#bd870a]">
                        <Star size={12} fill="currentColor" />
                        <span className="text-xs font-bold">{barber.rating}</span>
                      </div>
                    </div>
                    <button className="bg-[#bd870a] text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-[#bd870a]/20">
                      حجز
                    </button>
                  </motion.div>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'bookings' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4 space-y-4">
            <h2 className="text-2xl font-bold mb-6">حجوزاتي</h2>
            {bookings.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-gray-400">
                <Calendar size={64} strokeWidth={1} className="mb-4 opacity-20" />
                <p>لا توجد حجوزات حالياً</p>
              </div>
            ) : (
              bookings.map((booking) => {
                const barber = BARBERS.find(b => b.id === booking.barberId);
                const service = SERVICES.find(s => s.id === booking.serviceId);
                return (
                  <div key={booking.id} className="bg-white border border-[#bd870a]/10 rounded-2xl p-4 shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="bg-[#bd870a]/10 p-2 rounded-xl text-[#bd870a]">
                          <Scissors size={20} />
                        </div>
                        <div>
                          <h4 className="font-bold">{service?.name}</h4>
                          <p className="text-xs text-gray-500">مع {barber?.name}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${
                        booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 
                        booking.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {booking.status === 'confirmed' ? 'مؤكد' : booking.status === 'pending' ? 'قيد الانتظار' : 'ملغي'}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-gray-500 border-t border-gray-50 pt-3">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {format(new Date(booking.date), 'dd MMMM', { locale: ar })}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        {booking.time}
                      </div>
                      <div className="mr-auto font-bold text-[#bd870a]">
                        {booking.totalPrice} ج.س
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-4">
            <div className="flex flex-col items-center py-8">
              <div className="relative mb-4">
                <div className="w-24 h-24 rounded-full bg-[#bd870a]/10 flex items-center justify-center border-4 border-white shadow-lg">
                  <User size={48} className="text-[#bd870a]" />
                </div>
                <button className="absolute bottom-0 right-0 bg-[#bd870a] text-white p-1.5 rounded-full border-2 border-white">
                  <Settings size={14} />
                </button>
              </div>
              <h3 className="text-xl font-bold">زبون تجريبي</h3>
              <p className="text-sm text-gray-500">عضو منذ مارس 2026</p>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden border border-[#bd870a]/10 shadow-sm">
              <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-3">
                  <Bell size={20} className="text-[#bd870a]" />
                  <span>التنبيهات</span>
                </div>
                <ChevronLeft size={18} className="text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-t border-gray-50">
                <div className="flex items-center gap-3">
                  <MapPin size={20} className="text-[#bd870a]" />
                  <span>الفروع</span>
                </div>
                <ChevronLeft size={18} className="text-gray-400" />
              </button>
              <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors border-t border-gray-50">
                <div className="flex items-center gap-3 text-red-500">
                  <LogOut size={20} />
                  <span>تسجيل الخروج</span>
                </div>
              </button>
            </div>
          </motion.div>
        )}
      </main>

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#bd870a]/10 px-6 py-3 flex justify-between items-center z-40">
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'home' ? 'text-[#bd870a]' : 'text-gray-400'}`}
        >
          <motion.div whileTap={{ scale: 0.8 }}><Scissors size={24} fill={activeTab === 'home' ? 'currentColor' : 'none'} /></motion.div>
          <span className="text-[10px] font-bold">الرئيسية</span>
        </button>
        <button 
          onClick={() => setActiveTab('bookings')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'bookings' ? 'text-[#bd870a]' : 'text-gray-400'}`}
        >
          <motion.div whileTap={{ scale: 0.8 }}><Calendar size={24} fill={activeTab === 'bookings' ? 'currentColor' : 'none'} /></motion.div>
          <span className="text-[10px] font-bold">حجوزاتي</span>
        </button>
        <button 
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 transition-colors ${activeTab === 'profile' ? 'text-[#bd870a]' : 'text-gray-400'}`}
        >
          <motion.div whileTap={{ scale: 0.8 }}><User size={24} fill={activeTab === 'profile' ? 'currentColor' : 'none'} /></motion.div>
          <span className="text-[10px] font-bold">حسابي</span>
        </button>
      </nav>

      {/* Booking Modal */}
      <AnimatePresence>
        {showBookingModal && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }}
              onClick={() => setShowBookingModal(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ y: '100%' }} 
              animate={{ y: 0 }} 
              exit={{ y: '100%' }}
              className="relative w-full max-w-md bg-white rounded-t-[32px] p-6 shadow-2xl"
            >
              <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6" />
              
              {bookingStep === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold">اختر الخدمة</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {SERVICES.map((service) => (
                      <button 
                        key={service.id}
                        onClick={() => {
                          setSelectedService(service);
                          setBookingStep(2);
                        }}
                        className={`p-4 rounded-2xl border text-right flex justify-between items-center transition-all ${
                          selectedService?.id === service.id ? 'border-[#bd870a] bg-[#bd870a]/5' : 'border-gray-100 hover:border-[#bd870a]/30'
                        }`}
                      >
                        <div>
                          <p className="font-bold">{service.name}</p>
                          <p className="text-xs text-gray-500">{service.duration} دقيقة</p>
                        </div>
                        <p className="font-bold text-[#bd870a]">{service.price} ج.س</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {bookingStep === 2 && (
                <div className="space-y-6">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setBookingStep(1)} className="p-1 text-gray-400"><ChevronLeft size={24} className="rotate-180" /></button>
                    <h3 className="text-xl font-bold">اختر الموعد</h3>
                  </div>
                  
                  <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                    {[0, 1, 2, 3, 4, 5, 6].map((day) => {
                      const date = addDays(new Date(), day);
                      const isSelected = format(date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd');
                      return (
                        <button 
                          key={day}
                          onClick={() => setSelectedDate(date)}
                          className={`flex flex-col items-center min-w-[60px] p-3 rounded-2xl border transition-all ${
                            isSelected ? 'bg-[#bd870a] border-[#bd870a] text-white shadow-lg shadow-[#bd870a]/20' : 'border-gray-100'
                          }`}
                        >
                          <span className="text-[10px] opacity-60">{format(date, 'EEE', { locale: ar })}</span>
                          <span className="text-lg font-bold">{format(date, 'd')}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {timeSlots.map((time) => (
                      <button 
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-3 rounded-xl border text-sm font-bold transition-all ${
                          selectedTime === time ? 'bg-[#bd870a] border-[#bd870a] text-white shadow-md' : 'border-gray-100 hover:border-[#bd870a]/30'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>

                  <button 
                    disabled={!selectedTime}
                    onClick={handleBook}
                    className="w-full bg-[#bd870a] text-white py-4 rounded-2xl font-bold shadow-xl shadow-[#bd870a]/20 disabled:opacity-50 disabled:shadow-none transition-all"
                  >
                    تأكيد الحجز
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};


import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Scissors, 
  Calendar, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Search,
  Filter,
  MoreVertical,
  ChevronRight,
  UserCircle
} from 'lucide-react';
import { BARBERS, SERVICES } from '../constants';
import { Booking } from '../types';
import { format } from 'date-fns';
import { ar } from 'date-fns/locale';

interface AdminViewProps {
  bookings: Booking[];
  onUpdateBookingStatus: (id: string, status: Booking['status']) => void;
  onSwitchRole: () => void;
}

export const AdminView: React.FC<AdminViewProps> = ({ bookings, onUpdateBookingStatus, onSwitchRole }) => {
  const [filter, setFilter] = useState<Booking['status'] | 'all'>('all');

  const filteredBookings = filter === 'all' 
    ? bookings 
    : bookings.filter(b => b.status === filter);

  const stats = {
    total: bookings.length,
    pending: bookings.filter(b => b.status === 'pending').length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    revenue: bookings.reduce((acc, b) => acc + b.totalPrice, 0)
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#f8f7f5] text-[#221d10] font-sans" dir="rtl">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#221d10] text-white p-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="bg-[#bd870a] p-2 rounded-xl">
            <LayoutDashboard size={20} />
          </div>
          <h1 className="text-xl font-bold">لوحة الإدارة</h1>
        </div>
        <button 
          onClick={onSwitchRole}
          className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-sm font-bold transition-colors flex items-center gap-2"
        >
          <Users size={18} />
          عرض المستخدم
        </button>
      </header>

      <main className="flex-1 p-4 space-y-6 overflow-y-auto pb-10">
        {/* Stats Grid */}
        <section className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-[#bd870a]/10 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-gray-500 font-bold uppercase">إجمالي الحجوزات</span>
              <Calendar size={16} className="text-[#bd870a]" />
            </div>
            <p className="text-2xl font-bold">{stats.total}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-[#bd870a]/10 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-gray-500 font-bold uppercase">الإيرادات</span>
              <TrendingUp size={16} className="text-green-500" />
            </div>
            <p className="text-2xl font-bold text-green-600">{stats.revenue} <span className="text-xs">ج.س</span></p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-[#bd870a]/10 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-gray-500 font-bold uppercase">قيد الانتظار</span>
              <Clock size={16} className="text-amber-500" />
            </div>
            <p className="text-2xl font-bold text-amber-600">{stats.pending}</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-[#bd870a]/10 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-gray-500 font-bold uppercase">مؤكدة</span>
              <CheckCircle2 size={16} className="text-blue-500" />
            </div>
            <p className="text-2xl font-bold text-blue-600">{stats.confirmed}</p>
          </div>
        </section>

        {/* Bookings List */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">قائمة الحجوزات</h3>
            <div className="flex gap-2">
              <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="bg-white border border-gray-200 rounded-lg text-xs p-1 outline-none focus:border-[#bd870a]"
              >
                <option value="all">الكل</option>
                <option value="pending">قيد الانتظار</option>
                <option value="confirmed">مؤكد</option>
                <option value="completed">مكتمل</option>
                <option value="cancelled">ملغي</option>
              </select>
            </div>
          </div>

          <div className="space-y-3">
            {filteredBookings.length === 0 ? (
              <div className="bg-white p-10 rounded-2xl border border-dashed border-gray-200 text-center text-gray-400">
                لا توجد حجوزات تطابق الفلتر
              </div>
            ) : (
              filteredBookings.map((booking) => {
                const barber = BARBERS.find(b => b.id === booking.barberId);
                const service = SERVICES.find(s => s.id === booking.serviceId);
                return (
                  <motion.div 
                    layout
                    key={booking.id} 
                    className="bg-white border border-[#bd870a]/10 rounded-2xl p-4 shadow-sm"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
                          <UserCircle size={24} />
                        </div>
                        <div>
                          <h4 className="font-bold">{booking.userName}</h4>
                          <p className="text-[10px] text-gray-500">حجز مع {barber?.name}</p>
                        </div>
                      </div>
                      <div className="text-left">
                        <p className="font-bold text-[#bd870a]">{booking.totalPrice} ج.س</p>
                        <span className={`text-[10px] font-bold ${
                          booking.status === 'confirmed' ? 'text-green-600' : 
                          booking.status === 'pending' ? 'text-amber-600' : 'text-gray-400'
                        }`}>
                          {booking.status === 'confirmed' ? 'مؤكد' : booking.status === 'pending' ? 'قيد الانتظار' : 'ملغي'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 bg-gray-50 p-2 rounded-xl">
                      <div className="flex items-center gap-1">
                        <Calendar size={14} />
                        {format(new Date(booking.date), 'dd/MM')}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        {booking.time}
                      </div>
                      <div className="flex items-center gap-1">
                        <Scissors size={14} />
                        {service?.name}
                      </div>
                    </div>

                    {booking.status === 'pending' && (
                      <div className="flex gap-2">
                        <button 
                          onClick={() => onUpdateBookingStatus(booking.id, 'confirmed')}
                          className="flex-1 bg-green-500 text-white py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1"
                        >
                          <CheckCircle2 size={14} />
                          تأكيد
                        </button>
                        <button 
                          onClick={() => onUpdateBookingStatus(booking.id, 'cancelled')}
                          className="flex-1 bg-red-500 text-white py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1"
                        >
                          <XCircle size={14} />
                          إلغاء
                        </button>
                      </div>
                    )}
                  </motion.div>
                );
              })
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

// Helper component for LayoutDashboard which was missing in imports
const LayoutDashboard = ({ size }: { size: number }) => <TrendingUp size={size} />;

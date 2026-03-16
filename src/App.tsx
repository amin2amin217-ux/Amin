/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { UserView } from './components/UserView';
import { AdminView } from './components/AdminView';
import { Booking, Role } from './types';

export default function App() {
  const [role, setRole] = useState<Role>('user');
  const [bookings, setBookings] = useState<Booking[]>([]);

  // Check URL for role parameter on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlRole = params.get('role');
    if (urlRole === 'admin' || urlRole === 'user') {
      setRole(urlRole as Role);
    }
  }, []);

  // Load bookings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('salon_bookings');
    if (saved) {
      try {
        setBookings(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse bookings', e);
      }
    }
  }, []);

  // Save bookings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('salon_bookings', JSON.stringify(bookings));
  }, [bookings]);

  const addBooking = (booking: Booking) => {
    setBookings(prev => [booking, ...prev]);
  };

  const updateBookingStatus = (id: string, status: Booking['status']) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  };

  const switchRole = () => {
    const newRole = role === 'user' ? 'admin' : 'user';
    setRole(newRole);
    // Update URL without refreshing
    const url = new URL(window.location.href);
    url.searchParams.set('role', newRole);
    window.history.pushState({}, '', url);
  };

  return (
    <div className="min-h-screen bg-[#f8f7f5]">
      {role === 'user' ? (
        <UserView 
          bookings={bookings} 
          onAddBooking={addBooking} 
          onSwitchRole={switchRole}
        />
      ) : (
        <AdminView 
          bookings={bookings} 
          onUpdateBookingStatus={updateBookingStatus} 
          onSwitchRole={switchRole}
        />
      )}
    </div>
  );
}

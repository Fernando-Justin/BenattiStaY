import React from 'react';
import { useBookings } from '../api';
import { motion } from 'motion/react';
import { Calendar, User, Mail, CreditCard, Hotel } from 'lucide-react';

export const AdminBookingsPage = () => {
  const { bookings, loading } = useBookings();

  if (loading) return <div className="pt-32 text-center font-bold">Carregando reservas...</div>;

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black text-slate-950 tracking-tighter">Reservas Efetuadas</h1>
            <p className="text-slate-500">Acompanhe as estadias agendadas na BenattiStaY</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total de Reservas</span>
            <div className="text-2xl font-black text-slate-950">{bookings.length}</div>
          </div>
        </div>

        <div className="grid gap-4">
          {bookings.map((booking) => (
            <motion.div
              layout
              key={booking.id}
              className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center"
            >
              <div className="flex-1 space-y-4">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <Hotel size={16} className="text-slate-400" />
                    {booking.hotelName}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <User size={16} className="text-slate-400" />
                    {booking.guestName}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Mail size={16} className="text-slate-400" />
                    {booking.guestEmail}
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 text-xs font-bold uppercase tracking-widest text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    Check-in: <span className="text-slate-900">{booking.checkIn}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    Check-out: <span className="text-slate-900">{booking.checkOut}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CreditCard size={14} />
                    Total: <span className="text-emerald-600">R$ {booking.totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="shrink-0">
                <div className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                  {booking.status}
                </div>
              </div>
            </motion.div>
          ))}
          {bookings.length === 0 && (
            <div className="bg-white p-12 rounded-3xl border border-dashed border-slate-300 text-center text-slate-400">
              Nenhuma reserva encontrada.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

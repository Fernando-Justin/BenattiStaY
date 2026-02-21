import React, { useState } from 'react';
import { X, Calendar, Users, CreditCard, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Hotel } from '../types';
import { createBooking } from '../api';

interface BookingModalProps {
  hotel: Hotel;
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ hotel, onClose }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    guestName: '',
    guestEmail: '',
    checkIn: '',
    checkOut: '',
    guests: 2
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Calculate total price (simplified: price * 2 nights)
    const totalPrice = hotel.price * 2;

    await createBooking({
      hotelId: hotel.id,
      hotelName: hotel.name,
      ...formData,
      totalPrice
    });

    setLoading(false);
    setStep(3);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
      >
        <div className="bg-slate-950 p-6 text-white flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold">Reservar Estadia</h3>
            <p className="text-xs opacity-70">{hotel.name}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8">
          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Check-in</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      type="date" 
                      required 
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all text-sm"
                      onChange={(e) => setFormData({...formData, checkIn: e.target.value})}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Check-out</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      type="date" 
                      required 
                      className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all text-sm"
                      onChange={(e) => setFormData({...formData, checkOut: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Número de Hóspedes</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <select 
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all text-sm appearance-none"
                    onChange={(e) => setFormData({...formData, guests: Number(e.target.value)})}
                  >
                    <option value="1">1 Pessoa</option>
                    <option value="2">2 Pessoas</option>
                    <option value="3">3 Pessoas</option>
                    <option value="4">4 Pessoas</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="w-full bg-slate-950 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-colors">
                Continuar para Dados
              </button>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nome Completo</label>
                <input 
                  required 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all text-sm"
                  placeholder="Seu nome"
                  onChange={(e) => setFormData({...formData, guestName: e.target.value})}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">E-mail</label>
                <input 
                  type="email" 
                  required 
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-slate-950 transition-all text-sm"
                  placeholder="seu@email.com"
                  onChange={(e) => setFormData({...formData, guestEmail: e.target.value})}
                />
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Total (Estimado)</span>
                  <span className="font-bold text-slate-950">R$ {(hotel.price * 2).toFixed(2)}</span>
                </div>
                <p className="text-[10px] text-slate-400">Pagamento realizado no check-in.</p>
              </div>

              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(1)} className="flex-1 bg-slate-100 text-slate-900 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-colors">
                  Voltar
                </button>
                <button type="submit" disabled={loading} className="flex-[2] bg-slate-950 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-colors disabled:opacity-50">
                  {loading ? 'Confirmando...' : 'Confirmar Reserva'}
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="py-12 text-center space-y-6">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle size={40} />
              </div>
              <div className="space-y-2">
                <h3 className="text-3xl font-black text-slate-950 tracking-tighter">Reserva Confirmada!</h3>
                <p className="text-slate-500 max-w-xs mx-auto">
                  Sua estadia no <strong>{hotel.name}</strong> foi agendada com sucesso. Enviamos os detalhes para seu e-mail.
                </p>
              </div>
              <button onClick={onClose} className="w-full bg-slate-950 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-colors">
                Fechar
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

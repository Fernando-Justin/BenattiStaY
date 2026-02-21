import React from 'react';
import { useSupportMessages } from '../api';
import { motion } from 'motion/react';
import { CheckCircle, Clock, Mail, User } from 'lucide-react';

export const AdminSupportPage = () => {
  const { messages, loading, updateStatus } = useSupportMessages();

  if (loading) return <div className="pt-32 text-center font-bold">Carregando mensagens...</div>;

  return (
    <div className="min-h-screen pt-24 pb-20 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-4xl font-black text-slate-950 tracking-tighter">Painel de Suporte</h1>
            <p className="text-slate-500">Gerencie as solicitações dos clientes BenattiStaY</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total de Mensagens</span>
            <div className="text-2xl font-black text-slate-950">{messages.length}</div>
          </div>
        </div>

        <div className="grid gap-4">
          {messages.map((msg) => (
            <motion.div
              layout
              key={msg.id}
              className={`bg-white p-6 rounded-2xl border shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center ${
                msg.status === 'RESPONDIDO' ? 'border-slate-100 opacity-70' : 'border-emerald-100'
              }`}
            >
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                    <User size={16} className="text-slate-400" />
                    {msg.name}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Mail size={16} className="text-slate-400" />
                    {msg.email}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Clock size={14} />
                    {new Date(msg.createdAt).toLocaleString('pt-BR')}
                  </div>
                </div>
                <p className="text-slate-700 text-sm leading-relaxed bg-slate-50 p-4 rounded-xl italic">
                  "{msg.message}"
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  msg.status === 'PENDENTE' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                }`}>
                  {msg.status}
                </div>
                {msg.status === 'PENDENTE' && (
                  <button
                    onClick={() => updateStatus(msg.id, 'RESPONDIDO')}
                    className="flex items-center gap-2 bg-slate-950 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-800 transition-colors"
                  >
                    <CheckCircle size={14} />
                    Marcar como Respondido
                  </button>
                )}
              </div>
            </motion.div>
          ))}
          {messages.length === 0 && (
            <div className="bg-white p-12 rounded-3xl border border-dashed border-slate-300 text-center text-slate-400">
              Nenhuma mensagem de suporte encontrada.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

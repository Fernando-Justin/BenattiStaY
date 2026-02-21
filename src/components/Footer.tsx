import React from 'react';
import { Mail, Phone, Github, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 py-12 px-6 mt-20 border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold text-white tracking-tighter">BenattiStaY</h3>
          <p className="text-sm leading-relaxed opacity-70">
            Elevando o padrão de hospedagem em Uberlândia. Luxo, conforto e exclusividade em cada detalhe.
          </p>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-white uppercase tracking-widest">Links Rápidos</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/" className="hover:text-white transition-colors">Início</a></li>
            <li><a href="/sobre" className="hover:text-white transition-colors">Sobre Nós</a></li>
            <li><a href="/contato" className="hover:text-white transition-colors">Contato</a></li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-white uppercase tracking-widest">Contato</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={16} />
              <a href="mailto:benatti1104@gmail.com" className="hover:text-white transition-colors">benatti1104@gmail.com</a>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} />
              <span>+55 (34) 99999-9999</span>
            </li>
            <li className="flex items-center gap-2">
              <MapPin size={16} />
              <span>Uberlândia, MG</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-sm font-semibold text-white uppercase tracking-widest">Social</h4>
          <div className="flex gap-4">
            <a href="https://github.com/benattimj" target="_blank" rel="noopener noreferrer" className="p-2 bg-slate-900 rounded-full hover:bg-slate-800 transition-colors">
              <Github size={20} />
            </a>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-900 text-center text-xs opacity-50">
        <p>© 2026 BenattiStaY – Desenvolvido por Benattimj. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
};

import React from 'react';
import { motion } from 'motion/react';

export const AboutPage = () => {
  return (
    <div className="min-h-screen pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto space-y-20">
        <section className="text-center space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-950 tracking-tighter"
          >
            A Essência da <span className="text-slate-400">BenattiStaY</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
          >
            Redefinindo o conceito de hospitalidade em Uberlândia através de curadoria exclusiva e atendimento impecável.
          </motion.p>
        </section>

        <section className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-square rounded-3xl overflow-hidden shadow-2xl"
          >
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
              alt="Murilo Benatti"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-3xl font-bold text-slate-950">Nossa História</h2>
            <p className="text-slate-600 leading-relaxed">
              Fundada em 2024 por <strong>Murilo Benatti</strong>, a BenattiStaY nasceu de uma visão simples: Uberlândia merecia uma plataforma de reservas que refletisse a sofisticação e o dinamismo da cidade.
            </p>
            <p className="text-slate-600 leading-relaxed">
              O que começou como uma pequena seleção de propriedades exclusivas rapidamente se tornou o padrão ouro para viajantes de negócios e turistas que não abrem mão do conforto. Murilo, com sua vasta experiência no setor imobiliário de luxo, trouxe um olhar crítico para cada detalhe da experiência do hóspede.
            </p>
            <div className="pt-4">
              <div className="text-slate-950 font-bold">Murilo Benatti</div>
              <div className="text-slate-500 text-sm">Fundador & CEO</div>
            </div>
          </motion.div>
        </section>

        <section className="bg-slate-950 rounded-[3rem] p-12 text-white text-center space-y-8">
          <h2 className="text-4xl font-bold tracking-tight">Nossa Missão</h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            "Proporcionar não apenas uma estadia, mas uma memória inesquecível. Conectar pessoas aos melhores refúgios urbanos de Uberlândia com transparência, segurança e um toque de luxo."
          </p>
        </section>
      </div>
    </div>
  );
};

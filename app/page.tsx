"use client"; // ESSENCIAL para animações funcionarem

import { motion } from "framer-motion";
import Link from 'next/link';
import { 
  Truck, 
  Timer, 
  BadgeCheck, 
  Recycle, 
  ShieldCheck, 
  Headphones, 
  Zap, 
  ArrowRight 
} from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col bg-white">
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[90vh] flex items-center bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-blue-950/70 z-10" /> 
          <img 
            src="https://images.unsplash.com/photo-1545173168-9f187a211105?q=80&w=2070" 
            className="w-full h-full object-cover"
            alt="Lavanderia Industrial"
          />
        </div>

        <div className="container mx-auto px-6 z-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6 drop-shadow-lg">
              Escala Industrial com <br/>
              <span className="text-blue-400 italic">Agilidade Express.</span>
            </h1>
            <p className="text-xl text-white mb-10 leading-relaxed font-bold max-w-2xl drop-shadow-md">
              Processamento de enxovais hospitalares e hoteleiros com o maior padrão sanitário de Brasília. Tecnologia que reduz seu custo operacional.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/contato" className="bg-blue-600 text-white px-8 py-5 rounded-2xl font-black hover:bg-blue-500 transition-all shadow-2xl shadow-blue-900/40 flex items-center gap-2 text-lg">
                Falar com Especialista <ArrowRight size={20} />
              </Link>
              <Link href="/servicos" className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white px-8 py-5 rounded-2xl font-black hover:bg-white/20 transition-all text-lg">
                Nossas Soluções
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- NÚMEROS DA OPERAÇÃO --- */}
      <section className="py-12 bg-blue-700">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { n: "+10 Ton", t: "Processadas/Dia" },
              { n: "99.9%", t: "Eficácia Sanitária" },
              { n: "24h", t: "Prazo de Entrega" },
              { n: "+50", t: "Clientes B2B" }
            ].map((stat, i) => (
              <div key={i} className="text-white border-r border-blue-500 last:border-0">
                <p className="text-4xl font-black mb-1">{stat.n}</p>
                <p className="text-blue-100 text-xs font-black uppercase tracking-[0.2em]">{stat.t}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SEÇÃO DE PONTOS POSITIVOS (DIFERENCIAIS) --- */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 italic">
            Por que a Brasília Express é a escolha líder?
          </h2>
          <p className="text-slate-800 font-bold text-lg max-w-2xl mx-auto">
            Unimos tecnologia de ponta com a logística mais rápida do Distrito Federal para garantir que sua operação nunca pare.
          </p>
        </div>

        <div className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Truck className="w-12 h-12" />,
              title: "Delivery Inteligente",
              desc: "Frota própria dedicada com rotas otimizadas. Coletamos e entregamos no horário exato da sua necessidade operacional.",
              tag: "Logística"
            },
            {
              icon: <Timer className="w-12 h-12" />,
              title: "Prazo Garantido",
              desc: "Trabalhamos com SLA rigoroso de 24h a 48h. Sua operação nunca para por falta de enxoval higienizado.",
              tag: "Agilidade"
            },
            {
              icon: <BadgeCheck className="w-12 h-12" />,
              title: "Excelência de Qualidade",
              desc: "Processos de calandragem e dobra automática que garantem um acabamento de hotelaria 5 estrelas.",
              tag: "Padrão"
            },
            {
              icon: <ShieldCheck className="w-12 h-12" />,
              title: "Barreira Sanitária",
              desc: "Seguimos rigorosamente as normas RDC 06 da ANVISA. Segurança total para ambientes hospitalares e hoteleiros.",
              tag: "Saúde"
            },
            {
              icon: <Recycle className="w-12 h-12" />,
              title: "Eco-Eficiência",
              desc: "Utilizamos produtos biodegradáveis e sistemas de reuso de água, reduzindo o impacto ambiental da sua empresa.",
              tag: "Sustentável"
            },
            {
              icon: <Headphones className="w-12 h-12" />,
              title: "Suporte Consultivo",
              desc: "Gestores de conta exclusivos para analisar seu consumo e sugerir melhorias na gestão do seu enxoval.",
              tag: "Atendimento"
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="p-10 rounded-[2.5rem] bg-white border-2 border-slate-200 shadow-sm hover:border-blue-600 transition-all group"
            >
              <div className="text-blue-600 mb-6 group-hover:scale-110 transition-transform">{item.icon}</div>
              <span className="text-[10px] font-black uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-4 inline-block">
                {item.tag}
              </span>
              <h3 className="text-2xl font-black text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-800 leading-relaxed font-bold text-sm italic">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- SEÇÃO DE PARCEIROS --- */}
      <section className="py-20 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6 text-center">
          <p className="text-slate-900 font-black uppercase text-sm tracking-[0.3em] mb-12">
            Empresas Parceiras
          </p>
          <div className="flex flex-wrap justify-center items-center gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="text-3xl font-black text-slate-900">HOTEL PALACE</span>
            <span className="text-3xl font-black text-slate-900">HOSPITAL DF</span>
            <span className="text-3xl font-black text-slate-900">RESORT LUX</span>
            <span className="text-3xl font-black text-slate-900">BLUE ACADEMY</span>
          </div>
        </div>
      </section>
    </div>
  );
}
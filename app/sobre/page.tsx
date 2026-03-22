"use client";
import { motion } from "framer-motion";
import { ShieldCheck, Target, Leaf, Award, History, Star } from 'lucide-react';
import Image from 'next/image';

export default function Sobre() {
  return (
    <div className="pt-32 pb-20 bg-white">
      <div className="container mx-auto px-6">
        
        {/* SEÇÃO HISTÓRIA - 30 ANOS */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                Desde 1996
              </span>
            </div>
            <h1 className="text-5xl font-black text-slate-900 mb-8 leading-tight italic">
              Mais de <span className="text-blue-600">30 anos</span> de <br/> excelência em Brasília.
            </h1>
            <p className="text-lg text-slate-800 font-bold leading-relaxed mb-6">
              A Lavanderia Brasília Express Service não é apenas uma lavanderia industrial; somos um pilar da infraestrutura logística da capital federal há três décadas.
            </p>
            <p className="text-slate-700 font-medium leading-relaxed">
              Fundada com o propósito de servir o Setor Hoteleiro e Hospitalar com rigor cirúrgico, evoluímos junto com a tecnologia mundial para oferecer hoje a maior capacidade de processamento têxtil do DF, sem abrir mão do cuidado artesanal com cada peça.
            </p>
          </motion.div>
          
          <div className="relative">
            <div className="bg-slate-100 rounded-[3rem] h-[400px] overflow-hidden border-2 border-slate-200 shadow-2xl">
               <div className="absolute inset-0 flex items-center justify-center text-slate-400 font-black italic">
                 [IMAGEM DA UNIDADE INDUSTRIAL SIG]
               </div>
            </div>
            {/* Badge flutuante de 30 anos */}
            <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-8 rounded-full shadow-2xl flex flex-col items-center justify-center w-32 h-32 border-4 border-white">
              <span className="text-3xl font-black leading-none">30+</span>
              <span className="text-[10px] font-bold uppercase tracking-tighter">Anos</span>
            </div>
          </div>
        </div>

        {/* SEÇÃO DIFERENCIAIS - CONTRASTE REFORÇADO */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter italic">
            Nossos Diferenciais Competitivos
          </h2>
          <div className="h-1.5 w-24 bg-blue-600 mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { 
              icon: <ShieldCheck className="w-8 h-8" />, 
              title: "Certificação ANVISA", 
              desc: "Controle total de barreira sanitária física e química.",
              color: "bg-blue-50 border-blue-100 text-blue-900"
            },
            { 
              icon: <Target className="w-8 h-8" />, 
              title: "Rastreabilidade", 
              desc: "Monitoramento por RFID e lotes em tempo real pelo painel.",
              color: "bg-slate-50 border-slate-200 text-slate-900"
            },
            { 
              icon: <Leaf className="w-8 h-8" />, 
              title: "Sustentabilidade", 
              desc: "Reuso de 40% da água e produtos 100% biodegradáveis.",
              color: "bg-green-50 border-green-100 text-green-900"
            },
            { 
              icon: <Award className="w-8 h-8" />, 
              title: "Tecnologia Alemã", 
              desc: "Maquinário de ponta para calandragem e dobra automática.",
              color: "bg-slate-900 border-slate-800 text-white"
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className={`p-8 rounded-3xl border-2 transition-all shadow-sm hover:shadow-xl ${item.color}`}
            >
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-xl font-black mb-3 leading-tight">{item.title}</h3>
              <p className={`text-sm font-bold leading-relaxed ${i === 3 ? 'text-slate-300' : 'text-slate-700'}`}>
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
"use client";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Contato() {
  return (
    <div className="pt-32 pb-20 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h1 className="text-5xl font-black text-blue-950 mb-6 italic leading-none">
              Solicite um <br/> Orçamento B2B
            </h1>
            <p className="text-lg text-slate-800 font-bold mb-10 max-w-md">
              Nossos consultores realizarão uma análise técnica da sua demanda em até 24 horas.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-5 group">
                <div className="bg-blue-600 p-4 rounded-2xl text-white shadow-lg shadow-blue-200 group-hover:scale-110 transition">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Telefone Central</p>
                  <p className="text-xl font-bold text-slate-900">(61) 98888-8888</p>
                </div>
              </div>
              
              <div className="flex items-center gap-5 group">
                <div className="bg-slate-900 p-4 rounded-2xl text-white shadow-lg shadow-slate-200 group-hover:scale-110 transition">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Localização</p>
                  <p className="text-xl font-bold text-slate-900 italic underline decoration-blue-600">SIG Quadra 04, Brasília-DF</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* FORMULÁRIO COM CONTRASTE REFORÇADO */}
          <motion.form 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white p-10 rounded-[3rem] shadow-2xl border border-slate-200"
          >
            <div className="grid gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-900 uppercase ml-2">Nome da Empresa</label>
                <input 
                  className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-600 focus:bg-white outline-none transition-all text-slate-900 font-semibold"
                  placeholder="Ex: Hotel Brasília Palace"
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-900 uppercase ml-2">E-mail Corporativo</label>
                  <input className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-600 outline-none transition-all text-slate-900 font-semibold" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-900 uppercase ml-2">Setor</label>
                  <select className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-600 outline-none transition-all text-slate-900 font-bold">
                    <option>Hotelaria</option>
                    <option>Hospitalar</option>
                    <option>Indústria</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-900 uppercase ml-2">Sua Necessidade</label>
                <textarea rows={4} className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-blue-600 outline-none transition-all text-slate-900 font-semibold"></textarea>
              </div>

              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-5 rounded-2xl shadow-xl shadow-blue-200 transition-all flex items-center justify-center gap-3">
                ENVIAR SOLICITAÇÃO B2B
              </button>
            </div>
          </motion.form>

        </div>
      </div>
    </div>
  );
}
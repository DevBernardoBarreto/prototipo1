"use client";
import { motion } from "framer-motion";
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Lock, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <div className="bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-200 p-10">
          <div className="text-center mb-10">
            <Image src="/logo.png" alt="Logo" width={160} height={50} className="mx-auto mb-6" />
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Portal do Parceiro</h1>
            <p className="text-blue-700 text-xs font-black uppercase tracking-widest mt-2 bg-blue-50 inline-block px-3 py-1 rounded-md">
              Acesso Restrito B2B
            </p>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-800 ml-1">CNPJ ou E-mail</label>
              <input 
                type="text" 
                placeholder="Digite suas credenciais"
                className="w-full p-4 bg-white border-2 border-slate-200 rounded-2xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all text-slate-900 font-bold placeholder:text-slate-400"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-800 ml-1">Senha de Acesso</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full p-4 bg-white border-2 border-slate-200 rounded-2xl outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100 transition-all text-slate-900 font-bold placeholder:text-slate-400"
              />
            </div>

            <Link href="/painel" className="w-full group bg-blue-600 hover:bg-blue-700 text-white p-5 rounded-2xl font-black flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-200 mt-8 text-lg">
              ENTRAR NO SISTEMA
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-center gap-2 text-slate-600 text-[11px] font-black uppercase tracking-tighter">
            <ShieldCheck size={14} className="text-green-600" />
            Ambiente Seguro & Criptografado
          </div>
        </div>

        <p className="text-center mt-8 text-slate-700 font-bold">
          Novo por aqui? <Link href="/contato" className="text-blue-600 hover:underline decoration-2">Solicite acesso comercial</Link>
        </p>
      </motion.div>
    </div>
  );
}
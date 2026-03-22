"use client";
import { motion } from "framer-motion";
import Image from 'next/image';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Menu, X, UserCircle } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Efeito para mudar o fundo da navbar ao rolar a página
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? "bg-white/95 backdrop-blur-md py-2 shadow-lg" : "bg-white py-4"
    }`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        
        {/* LOGO NO CANTO SUPERIOR ESQUERDO */}
        <Link href="/" className="flex-shrink-0 transition-transform hover:scale-105 active:scale-95">
          <Image 
            src="/logo1.png" 
            alt="Lavanderia Brasília" 
            width={170} 
            height={55} 
            priority 
            className="object-contain"
          />
        </Link>

        {/* LINKS DESKTOP - ALTO CONTRASTE */}
        <div className="hidden md:flex items-center gap-8">
          <div className="flex items-center gap-8 border-r border-slate-200 pr-8">
            <Link href="/" className="text-sm font-black text-slate-900 hover:text-blue-600 transition-colors uppercase tracking-tight">
              Home
            </Link>
            <Link href="/servicos" className="text-sm font-black text-slate-900 hover:text-blue-600 transition-colors uppercase tracking-tight">
              Serviços
            </Link>
            <Link href="/sobre" className="text-sm font-black text-slate-900 hover:text-blue-600 transition-colors uppercase tracking-tight">
              Sobre Nós
            </Link>
            <Link href="/contato" className="text-sm font-black text-slate-900 hover:text-blue-600 transition-colors uppercase tracking-tight">
              Contato
            </Link>
          </div>

          {/* BOTÃO ÁREA DO CLIENTE - DESTAQUE AZUL */}
          <Link href="/login" className="flex items-center gap-2 text-sm font-black text-blue-700 hover:text-blue-900 transition-all group">
            <UserCircle size={22} className="group-hover:rotate-12 transition-transform" />
            <span className="uppercase tracking-tighter">Área do Cliente</span>
          </Link>

          {/* BOTÃO ORÇAMENTO - ESTILO B2B */}
          <Link href="/contato" className="bg-blue-600 text-white px-6 py-3 rounded-2xl text-sm font-black hover:bg-blue-700 shadow-xl shadow-blue-200 transition-all active:scale-95 uppercase tracking-widest">
            Orçamento
          </Link>
        </div>

        {/* BOTÃO MOBILE */}
        <button className="md:hidden text-slate-900 p-2" onClick={() => setOpen(!open)}>
          {open ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>
      
      {/* MENU MOBILE - EXTREMAMENTE LEGÍVEL */}
      {open && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-b-4 border-blue-600 p-6 flex flex-col gap-6 shadow-2xl"
        >
          <Link href="/" className="text-xl font-black text-slate-900" onClick={() => setOpen(false)}>Home</Link>
          <Link href="/servicos" className="text-xl font-black text-slate-900" onClick={() => setOpen(false)}>Serviços</Link>
          <Link href="/sobre" className="text-xl font-black text-slate-900" onClick={() => setOpen(false)}>Sobre Nós</Link>
          <Link href="/contato" className="text-xl font-black text-slate-900" onClick={() => setOpen(false)}>Contato</Link>
          <div className="h-px bg-slate-100 w-full" />
          <Link href="/login" className="text-xl font-black text-blue-600 flex items-center gap-2" onClick={() => setOpen(false)}>
            <UserCircle /> Login Parceiro
          </Link>
          <Link href="/contato" className="bg-blue-600 text-white text-center py-4 rounded-2xl font-black text-lg" onClick={() => setOpen(false)}>
            Solicitar Orçamento
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
"use client";
import { useState } from "react";

export default function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: any) {
    e.preventDefault();
    setLoading(true);
    const data = {
      nome: e.target.nome.value,
      empresa: e.target.empresa.value,
      email: e.target.email.value,
      msg: e.target.msg.value,
    };

    await fetch('/api/leads', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    setLoading(false);
    setSent(true);
  }

  if (sent) return <div className="p-8 bg-green-50 text-green-700 rounded-xl font-bold text-center italic">Mensagem enviada! Retornaremos em breve.</div>;

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
      <input name="nome" placeholder="Nome Completo" required className="p-4 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
      <input name="empresa" placeholder="Nome da Empresa" required className="p-4 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
      <input name="email" type="email" placeholder="E-mail Corporativo" required className="p-4 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
      <textarea name="msg" placeholder="Descreva sua necessidade..." rows={4} className="p-4 bg-slate-50 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
      <button disabled={loading} className="bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 transition">
        {loading ? "Processando..." : "Solicitar Consultoria Gratuita"}
      </button>
    </form>
  );
}
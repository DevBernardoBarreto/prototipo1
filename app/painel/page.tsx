import { Package, Truck, CheckCircle2, Clock } from 'lucide-react';

export default function PainelPage() {
  const statusRoupas = [
    { id: "LOTE-9920", cliente: "Hotel Brasília Palace", status: "Em Lavagem", progresso: 45, icon: <Clock className="text-orange-500" />, entrada: "22/03 08:00" },
    { id: "LOTE-9915", cliente: "Hotel Brasília Palace", status: "Em Secagem", progresso: 80, icon: <Package className="text-blue-500" />, entrada: "21/03 14:00" },
    { id: "LOTE-9890", cliente: "Hotel Brasília Palace", status: "Finalizado", progresso: 100, icon: <CheckCircle2 className="text-green-500" />, entrada: "20/03 10:00" },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-50">
      <div className="container mx-auto px-6 max-w-5xl">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-blue-900 italic">Painel do Parceiro</h1>
            <p className="text-slate-500 font-medium text-sm mt-1">Bem-vindo, Hotel Brasília Palace</p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-3">
             <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
             <span className="text-sm font-bold text-slate-700 tracking-tight">Sistema em Tempo Real</span>
          </div>
        </header>

        <div className="grid gap-6">
          <h2 className="text-lg font-bold text-slate-400 uppercase tracking-widest text-xs">Processos Ativos</h2>
          
          {statusRoupas.map((lote, index) => (
            <div key={index} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition">
              <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-slate-50 rounded-xl">{lote.icon}</div>
                  <div>
                    <h3 className="font-black text-blue-900">{lote.id}</h3>
                    <p className="text-xs text-slate-400">Entrada: {lote.entrada}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-bold ${lote.progresso === 100 ? 'bg-green-100 text-green-700' : 'bg-blue-50 text-blue-600'}`}>
                    {lote.status}
                  </span>
                </div>
              </div>

              {/* Barra de Progresso */}
              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <div className="text-right">
                    <span className="text-xs font-bold inline-block text-blue-600">
                      {lote.progresso}% concluído
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-slate-100">
                  <div style={{ width: `${lote.progresso}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-blue-600 transition-all duration-500"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
import { Hotel, Hospital, Shirt, Truck, ShieldCheck, BadgeCheck } from 'lucide-react';
import Link from 'next/link';

const servicosDetalhados = [
  {
    title: "Hotelaria & Hotelaria de Luxo",
    icon: <Hotel className="w-10 h-10 text-blue-600" />,
    desc: "Processamento de enxoval (lençóis, toalhas, edredons) com acabamento premium e calandragem industrial. Garantimos brancura e maciez superiores.",
    beneficios: ["Dobra automática e padronizada", "Higienização que prolonga a vida útil do tecido", "Entrega programada 7 dias por semana"]
  },
  {
    title: "Lavanderia Hospitalar",
    icon: <Hospital className="w-10 h-10 text-blue-600" />,
    desc: "Rigidez total nos processos de barreira sanitária para evitar contaminação cruzada. Atendimento pleno às normas da ANVISA.",
    beneficios: ["Desinfecção térmica e química", "Rastreabilidade completa por lote", "Embalagens lacradas de alta resistência"]
  },
  {
    title: "Uniformes & EPIs Industriais",
    icon: <Shirt className="w-10 h-10 text-blue-600" />,
    desc: "Lavagem pesada para remoção de graxas, óleos e contaminantes químicos. Ideal para indústrias, oficinas e academias.",
    beneficios: ["Reposição de botões e pequenos reparos", "Identificação individual por colaborador", "Lavagem sustentável"]
  },
  {
    title: "Locação de Enxoval (Leasing)",
    icon: <BadgeCheck className="w-10 h-10 text-blue-600" />,
    desc: "Sua empresa não precisa investir em estoque. Nós fornecemos o enxoval completo e cuidamos da manutenção e reposição.",
    beneficios: ["Redução de custos fixos (CAPEX)", "Enxoval sempre renovado e moderno", "Gestão de estoque inclusa"]
  }
];

export default function ServicosPage() {
  return (
    <div className="pt-32 pb-20 bg-slate-50">
      <div className="container mx-auto px-6">
        {/* Header da Página */}
        <div className="max-w-3xl mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 mb-6 italic tracking-tight">
            Nossos Serviços B2B
          </h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            Soluções completas para gestão têxtil industrial em Brasília. Tecnologia que gera economia e eficiência para sua operação.
          </p>
        </div>

        {/* Grid de Serviços */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {servicosDetalhados.map((servico, index) => (
            <div key={index} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all group">
              <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                {servico.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{servico.title}</h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                {servico.desc}
              </p>
              <ul className="space-y-3 mb-8">
                {servico.beneficios.map((ben, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-slate-700 font-medium">
                    <ShieldCheck className="w-4 h-4 text-green-500" />
                    {ben}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA Logística */}
        <div className="bg-blue-900 rounded-[3rem] p-10 md:p-16 text-white overflow-hidden relative">
          <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Truck className="text-blue-400" />
                <span className="uppercase tracking-widest text-sm font-bold text-blue-200">Logística Própria</span>
              </div>
              <h2 className="text-3xl font-bold mb-6">Entrega Express em toda Brasília e Entorno.</h2>
              <p className="text-blue-100 mb-8 leading-relaxed">
                Contamos com frota própria rastreada via satélite para garantir que o enxoval chegue no horário exato da sua operação. Atendemos SIG, Setor Hoteleiro, Setor de Hospitais e cidades satélites.
              </p>
              <Link href="/contato" className="bg-white text-blue-900 px-8 py-4 rounded-2xl font-bold hover:bg-blue-50 transition inline-block">
                Consultar Rota para minha Empresa
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 w-full h-64 rounded-2xl flex items-center justify-center border border-white/20">
                 <p className="italic text-blue-200">[Imagem de Caminhão Logístico Brasília Express]</p>
              </div>
            </div>
          </div>
          {/* Círculo decorativo */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-blue-800 rounded-full blur-3xl opacity-50" />
        </div>
      </div>
    </div>
  );
}
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
        <div>
          {/* O logo fica branco no rodapé escuro usando brightness-0 invert */}
          <Image 
            src="/logo.png" 
            alt="Lavanderia Brasília" 
            width={120} 
            height={40} 
            className="brightness-0 invert mx-auto md:mx-0" 
          />
          <p className="mt-4 text-sm font-medium text-slate-500 italic">
            Excelência em higienização industrial.
          </p>
        </div>
        
        <div className="flex flex-col gap-2">
          <p className="text-white font-bold mb-1">Unidade Brasília</p>
          <p className="text-sm">Setor de Indústrias Gráficas (SIG)</p>
          <p className="text-sm">Brasília - DF</p>
        </div>

        <div className="flex flex-col gap-2">
          <p className="text-white font-bold mb-1">Contato Comercial</p>
          <p className="text-sm">contato@lavanderiabrasilia.com.br</p>
          <p className="text-sm">(61) 9999-9999</p>
        </div>
      </div>
      
      <div className="border-t border-slate-800 mt-12 pt-8 text-center text-xs tracking-widest uppercase">
        © 2026 Lavanderia Brasília Express Service - Todos os direitos reservados.
      </div>
    </footer>
  );
}
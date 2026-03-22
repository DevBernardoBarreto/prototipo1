import { MessageCircle } from 'lucide-react';

export default function WhatsAppBtn() {
  return (
    <a 
      href="https://wa.me/556199999999" // Coloque o número de Brasília aqui
      className="fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition z-50"
      target="_blank"
    >
      <MessageCircle size={32} />
    </a>
  );
}
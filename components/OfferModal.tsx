import React from 'react';
import { X } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onAcceptOffer: () => void;
}

export const OfferModal: React.FC<Props> = ({ isOpen, onClose, onAcceptOffer }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-lg p-4 animate-fade-in">
      <div className="bg-[#1D1D1F] rounded-2xl shadow-2xl w-full max-w-2xl text-center text-white relative overflow-hidden pt-12 pb-10 px-6 md:px-16">
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors"
          aria-label="Fechar"
        >
          <X size={24} />
        </button>

        <p className="font-semibold text-sm uppercase tracking-wider text-gray-400 mb-4">
          Oferta por tempo limitado
        </p>

        <h1 
          className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-300 to-cyan-400"
          style={{ textShadow: '0 0 15px rgba(16, 185, 129, 0.4), 0 0 25px rgba(16, 185, 129, 0.2)' }}
        >
          Ative 3 meses de RadioLaud por R$ 19,90/mês
        </h1>

        <p className="text-lg text-gray-300 max-w-lg mx-auto mb-6">
          Tenha acesso a centenas de templates exclusivos, com novidades e melhorias de IA toda semana. Agora com 50% de desconto.
        </p>

        <p className="text-sm text-gray-500 mb-8">
          R$ 19,90/mês pelos primeiros 3 meses, depois R$ 39,90/mês.
        </p>

        <div className="flex flex-col items-center gap-4">
          <button 
            onClick={onAcceptOffer}
            className="w-full max-w-sm bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3.5 rounded-xl transition-colors text-lg"
          >
            Aceitar oferta
          </button>
          <button 
            onClick={onClose}
            className="text-blue-500 hover:text-blue-400 font-semibold text-lg"
          >
            Agora não
          </button>
        </div>
      </div>
    </div>
  );
};
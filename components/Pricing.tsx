import React from 'react';
import { X, Check, ArrowRight } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onStartRegistration: () => void;
}

export const PricingModal: React.FC<Props> = ({ isOpen, onClose, onStartRegistration }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-fade-in">
      <div className="relative w-full max-w-lg bg-slate-900 rounded-2xl border border-slate-700/50 text-white p-8 md:p-10 text-center animate-fade-in-up">
        
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 text-slate-500 hover:text-white bg-slate-800/50 hover:bg-slate-700/80 rounded-full p-1.5 transition-colors z-10"
          aria-label="Fechar"
        >
          <X size={20} />
        </button>

        <h2 className="text-4xl font-bold tracking-tight mb-3">
            Acesso Ilimitado, Preço Único
        </h2>
        <p className="text-lg text-slate-400 mb-10 max-w-md mx-auto">
            Tenha acesso a todas as funcionalidades presentes e futuras com um plano simples e direto.
        </p>

        <div className="w-full bg-gradient-to-b from-emerald-950/20 to-slate-900/10 rounded-2xl border border-emerald-500/20 p-8">
            <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 rounded-full mb-4 border border-emerald-500/20">
                Oferta de Lançamento
            </span>
            <h3 className="text-2xl font-bold text-emerald-400 mb-2">Plano Profissional</h3>
            <p className="text-slate-400 mb-6 text-sm">Tudo que você precisa para otimizar seu fluxo de trabalho.</p>
            
            <div className="my-8">
                <span className="text-6xl font-extrabold text-white">R$ 19<span className="text-4xl align-top">,90</span></span>
                <span className="text-slate-400 font-medium">/mês</span>
                <p className="text-sm text-slate-400 mt-2">
                    pelos primeiros 3 meses, depois R$ 39,90/mês.
                </p>
            </div>

            <ul className="space-y-4 text-left mb-8">
                <FeatureItem text="Geração de Laudos Ilimitada" />
                <FeatureItem text="Todos os Templates (TC, RM, RX, US)" />
                <FeatureItem text="Criação de Templates com IA" />
                <FeatureItem text="Refinamento de Texto com IA" />
                <FeatureItem text="Histórico de Laudos Salvos" />
                <FeatureItem text="Suporte Prioritário" />
            </ul>

            <button
                onClick={onStartRegistration}
                className="group w-full relative px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-emerald-900/40 flex items-center justify-center gap-2"
            >
                Assinar Agora
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
        </div>
      </div>
    </div>
  );
};

const FeatureItem = ({ text }: { text: string }) => (
  <li className="flex items-center gap-3">
    <div className="w-5 h-5 flex-shrink-0 rounded-full bg-emerald-500/10 flex items-center justify-center">
      <Check className="text-emerald-500" size={14} />
    </div>
    <span className="text-slate-300">{text}</span>
  </li>
);
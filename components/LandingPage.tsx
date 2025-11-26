import React from 'react';
import { ArrowRight, Brain, Zap, FileText, Radiation } from 'lucide-react';

interface Props {
  onShowLogin: () => void;
  onStartRegistration: () => void;
  onOpenPricing: () => void;
}

export const LandingPage: React.FC<Props> = ({ onShowLogin, onStartRegistration, onOpenPricing }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 font-sans selection:bg-emerald-200 dark:selection:bg-emerald-500/30">
      {/* Navigation */}
      <nav className="border-b border-slate-200 dark:border-slate-800/60 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]">
               <Radiation className="text-emerald-500" size={24} />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-500 dark:from-white dark:to-slate-400">
              RadioLaud
            </span>
          </div>
          <button
            onClick={onOpenPricing}
            className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors hidden sm:block"
          >
            Preços
          </button>
          <button 
            onClick={onShowLogin}
            className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors"
          >
            Acessar Sistema
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
            <div className="absolute top-20 left-20 w-96 h-96 bg-emerald-600/10 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px]"></div>
        </div>

        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/50 dark:bg-slate-900/50 border border-slate-300 dark:border-slate-800 text-emerald-600 dark:text-emerald-400 text-xs font-bold mb-8 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Integração Google Gemini 2.5
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 dark:text-white mb-6 leading-tight animate-fade-in-up" style={{animationDelay: '0.1s'}}>
            Laudos Radiológicos <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 via-emerald-600 to-cyan-500 dark:from-emerald-400 dark:via-emerald-200 dark:to-cyan-400">
              Rápidos e Inteligentes
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            Aumente sua produtividade com modelos padronizados e assistência de IA generativa para Tomografia, Ressonância, Raio-X e Ultrassom.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{animationDelay: '0.3s'}}>
            <button 
              onClick={onStartRegistration}
              className="group relative px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] flex items-center gap-2"
            >
              Começar Agora
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white/50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800/50 py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<FileText size={32} />}
              title="Templates Estruturados"
              description="Centenas de modelos pré-configurados para todas as modalidades (TC, RM, RX, US)."
              delay="0s"
            />
            <FeatureCard 
              icon={<Brain size={32} />}
              title="IA Generativa"
              description="Crie novos modelos personalizados instantaneamente apenas descrevendo o que você precisa."
              delay="0.1s"
            />
            <FeatureCard 
              icon={<Zap size={32} />}
              title="Alta Produtividade"
              description="Sistema de 'point-and-click' para achados normais e patológicos. Foco no que importa."
              delay="0.2s"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-500 dark:text-slate-500 text-sm border-t border-slate-200 dark:border-slate-800/50 bg-slate-50 dark:bg-slate-950">
        <p>&copy; {new Date().getFullYear()} RadioLaud. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
};

const FeatureCard = ({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: string }) => (
  <div className="p-6 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-emerald-500/30 transition-all hover:-translate-y-1 group animate-fade-in-up" style={{animationDelay: delay}}>
    <div className="mb-4 text-emerald-500 p-3 bg-emerald-500/10 rounded-xl w-fit group-hover:scale-110 transition-transform shadow-[0_0_10px_rgba(16,185,129,0.1)]">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">{title}</h3>
    <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{description}</p>
  </div>
);
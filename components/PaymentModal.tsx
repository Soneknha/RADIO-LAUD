import React, { useState } from 'react';
import { X, CreditCard, Shield, Loader2 } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

export const PaymentModal: React.FC<Props> = ({ isOpen, onClose, onPaymentSuccess }) => {
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate payment processing
    setTimeout(() => {
        setLoading(false);
        onPaymentSuccess();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 dark:bg-black/70 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-md overflow-hidden animate-fade-in-up">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-100 dark:bg-slate-800/50">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white">
            <CreditCard size={20} className="text-emerald-500 dark:text-emerald-400" />
            <h3 className="font-bold text-lg">Pagamento Seguro</h3>
          </div>
          <button onClick={onClose} className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
            <div className="p-6">
                <div className="bg-slate-100 dark:bg-slate-800/50 rounded-lg p-4 border border-slate-200 dark:border-slate-700/50 mb-6 text-center">
                    <p className="text-sm text-emerald-600 dark:text-emerald-400 font-bold">Oferta de Lançamento</p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">R$ 19,90<span className="text-base font-medium text-slate-500 dark:text-slate-400">/mês</span></p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">pelos primeiros 3 meses</p>
                </div>
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">Nome no Cartão</label>
                        <input
                            type="text"
                            className="block w-full px-3 py-3 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600"
                            placeholder="JOAO DA SILVA"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">Número do Cartão</label>
                         <input
                            type="text"
                            className="block w-full px-3 py-3 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600"
                            placeholder="0000 0000 0000 0000"
                            required
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">Validade</label>
                            <input
                                type="text"
                                className="block w-full px-3 py-3 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600"
                                placeholder="MM/AA"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">CVC</label>
                            <input
                                type="text"
                                className="block w-full px-3 py-3 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 outline-none transition-all bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600"
                                placeholder="123"
                                required
                            />
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 shadow-lg shadow-emerald-900/20"
                >
                    {loading ? <Loader2 className="animate-spin" size={20} /> : <Shield size={20} />}
                    {loading ? 'Processando...' : 'Confirmar Pagamento'}
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};
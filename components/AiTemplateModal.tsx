import React, { useState } from 'react';
import { Modality, ReportTemplate } from '../types';
import { generateTemplate } from '../services/geminiService';
import { X, Sparkles, Loader2 } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onTemplateCreated: (template: ReportTemplate) => void;
  targetFolderId?: string; // Optional: folder where the new template should be created
}

export const AiTemplateModal: React.FC<Props> = ({ isOpen, onClose, onTemplateCreated, targetFolderId }) => {
  const [description, setDescription] = useState('');
  const [modality, setModality] = useState<Modality>(Modality.TC);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) return;

    setLoading(true);
    setError(null);

    try {
        const newTemplate = await generateTemplate(description, modality);
        if (newTemplate) {
            if (targetFolderId) {
                newTemplate.folderId = targetFolderId; // Assign folderId if provided
            }
            onTemplateCreated(newTemplate);
            onClose();
            setDescription('');
        } else {
            setError("Não foi possível gerar o modelo. Tente ser mais específico.");
        }
    } catch (err) {
        setError("Erro ao conectar com a IA.");
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 dark:bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-lg overflow-hidden animate-fade-in-up">
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-gradient-to-r from-slate-100/30 dark:from-emerald-800 to-white/0 dark:to-slate-900/0">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white">
            <Sparkles size={20} className="text-emerald-500 dark:text-emerald-400" />
            <h3 className="font-bold text-lg">Criar Modelo com IA</h3>
          </div>
          <button onClick={onClose} className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                Descreva o tipo de exame e o que você precisa no laudo. A IA criará a estrutura completa com opções selecionáveis.
            </p>

            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Modalidade</label>
                <div className="flex gap-2 bg-slate-100 dark:bg-slate-950 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
                    {Object.values(Modality).map((m) => (
                        <button
                            key={m}
                            type="button"
                            onClick={() => setModality(m)}
                            className={`flex-1 py-2 px-3 rounded-md text-sm font-bold border transition-colors ${
                                modality === m 
                                ? 'bg-emerald-600 border-emerald-500 text-white shadow-sm' 
                                : 'bg-transparent border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
                            }`}
                        >
                            {m}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Descrição do Exame</label>
                <textarea 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Ex: Ressonância magnética de joelho com ênfase em ligamentos cruzados e meniscos..."
                    className="w-full h-32 p-3 bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 outline-none resize-none text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-600"
                />
            </div>

            {error && (
                <div className="p-3 bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 text-sm rounded-lg border border-red-200 dark:border-red-800/50">
                    {error}
                </div>
            )}

            <button
                type="submit"
                disabled={loading || !description}
                className="w-full py-3 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2 shadow-lg shadow-emerald-900/20"
            >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
                {loading ? 'Gerando Estrutura...' : 'Gerar Modelo'}
            </button>
        </form>
      </div>
    </div>
  );
};
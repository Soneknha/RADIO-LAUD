import React from 'react';
import { X, History, Copy, Trash2, Calendar, FileText } from 'lucide-react';
import { SavedReport } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  reports: SavedReport[];
  onDelete: (id: string) => void;
}

export const HistoryModal: React.FC<Props> = ({ isOpen, onClose, reports, onDelete }) => {
  if (!isOpen) return null;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    alert("Laudo copiado!");
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 dark:bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-4xl h-[80vh] flex flex-col animate-fade-in-up">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-gradient-to-r from-slate-100/30 dark:from-emerald-900/30 to-white/0 dark:to-slate-900/0">
          <div className="flex items-center gap-3 text-slate-900 dark:text-white">
            <div className="p-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                <History size={20} className="text-emerald-500 dark:text-emerald-400" />
            </div>
            <div>
                <h3 className="font-bold text-lg">Histórico de Laudos</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Seus últimos laudos gerados</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors hover:bg-slate-200 dark:hover:bg-slate-800 p-2 rounded-full">
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-grow overflow-y-auto p-6 space-y-4 bg-slate-50 dark:bg-slate-950 custom-scrollbar">
          {reports.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 gap-4">
                <History size={48} className="opacity-20" />
                <p>Nenhum laudo salvo no histórico.</p>
            </div>
          ) : (
            reports.map((report) => (
              <div key={report.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 hover:border-emerald-400/50 dark:hover:border-emerald-500/30 transition-all group shadow-sm">
                <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                        <span className="px-2 py-1 rounded text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                            {report.modality}
                        </span>
                        <h4 className="font-semibold text-emerald-800 dark:text-emerald-100">{report.templateName}</h4>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-500 text-xs">
                        <Calendar size={12} />
                        {formatDate(report.createdAt)}
                    </div>
                </div>
                
                <div className="bg-slate-50/50 dark:bg-slate-950/50 rounded-lg p-3 mb-4 border border-slate-200/50 dark:border-slate-800/50">
                    <p className="text-slate-600 dark:text-slate-400 text-sm font-mono line-clamp-3 whitespace-pre-wrap">
                        {report.content}
                    </p>
                </div>

                <div className="flex justify-end gap-2">
                    <button 
                        onClick={() => handleCopy(report.content)}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-medium hover:bg-emerald-500 dark:hover:bg-emerald-600 hover:text-white transition-colors border border-slate-200 dark:border-slate-700 hover:border-emerald-500"
                    >
                        <Copy size={14} /> Copiar Texto
                    </button>
                    <button 
                        onClick={() => onDelete(report.id)}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 text-xs font-medium hover:bg-red-100 dark:hover:bg-red-900/50 hover:text-red-600 dark:hover:text-red-400 transition-colors border border-slate-200 dark:border-slate-700 hover:border-red-300 dark:hover:border-red-800"
                    >
                        <Trash2 size={14} /> Excluir
                    </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
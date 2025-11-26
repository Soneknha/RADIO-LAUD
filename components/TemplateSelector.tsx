import React, { useState, useRef, useEffect } from 'react';
import { Modality, ReportTemplate } from '../types';
import { PlusCircle, LogOut, History, Sun, Moon, Search, ChevronDown, Check, FolderOpen } from 'lucide-react';

interface Props {
  templates: ReportTemplate[];
  selectedModality: Modality;
  onSelectModality: (m: Modality) => void;
  selectedTemplate: ReportTemplate | null;
  onSelectTemplate: (t: ReportTemplate) => void;
  onOpenAiGenerator: () => void;
  onOpenHistory: () => void;
  onOpenRepository: () => void;
  onLogout: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export const TemplateSelector: React.FC<Props> = ({
  templates,
  selectedModality,
  onSelectModality,
  selectedTemplate,
  onSelectTemplate,
  onOpenAiGenerator,
  onOpenHistory,
  onOpenRepository,
  onLogout,
  theme,
  onToggleTheme
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Filter by modality first
  const templatesByModality = templates.filter(t => t.modality === selectedModality);
  
  // Then filter by search term
  const filteredTemplates = templatesByModality.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Reset search when modality changes
  useEffect(() => {
    setSearchTerm('');
  }, [selectedModality]);

  const handleSelect = (template: ReportTemplate) => {
    onSelectTemplate(template);
    setIsOpen(false);
    setSearchTerm('');
  };

  return (
    <div className="bg-white dark:bg-slate-900 p-4 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-20">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        
        {/* Modality Tabs */}
        <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-lg border border-slate-200 dark:border-slate-800 w-full sm:w-auto overflow-x-auto no-scrollbar">
          {Object.values(Modality).map((mod) => (
            <button
              key={mod}
              onClick={() => onSelectModality(mod)}
              className={`flex-1 sm:flex-none px-4 py-2 text-sm font-bold rounded-md transition-all whitespace-nowrap ${
                selectedModality === mod
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {mod}
            </button>
          ))}
        </div>

        {/* Template Dropdown & Buttons */}
        <div className="flex gap-2 w-full sm:w-auto items-center">
          
          {/* Custom Searchable Dropdown */}
          <div className="relative flex-grow sm:flex-grow-0 min-w-[250px]" ref={dropdownRef}>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-full flex items-center justify-between bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 py-2.5 px-4 rounded-lg hover:border-emerald-500 dark:hover:border-emerald-500 transition-colors text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              <span className="truncate">
                {selectedTemplate ? selectedTemplate.name : 'Selecione um modelo...'}
              </span>
              <ChevronDown size={16} className={`ml-2 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            {isOpen && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg shadow-xl z-50 overflow-hidden animate-fade-in">
                {/* Search Input */}
                <div className="p-2 border-b border-slate-100 dark:border-slate-800 sticky top-0 bg-white dark:bg-slate-900">
                  <div className="relative">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="text" 
                      placeholder="Buscar modelo..."
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-md text-sm text-slate-800 dark:text-slate-200 outline-none focus:border-emerald-500 dark:focus:border-emerald-500"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      autoFocus
                    />
                  </div>
                </div>

                {/* List */}
                <div className="max-h-60 overflow-y-auto custom-scrollbar">
                  {filteredTemplates.length > 0 ? (
                    filteredTemplates.map(t => (
                      <button
                        key={t.id}
                        onClick={() => handleSelect(t)}
                        className={`w-full text-left px-4 py-2 text-sm flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${
                          selectedTemplate?.id === t.id 
                            ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20' 
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <span className="truncate">{t.name}</span>
                        {selectedTemplate?.id === t.id && <Check size={14} />}
                      </button>
                    ))
                  ) : (
                    <div className="px-4 py-3 text-sm text-slate-500 text-center">
                      Nenhum modelo encontrado.
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onOpenRepository}
            className="p-2.5 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/40 border border-blue-200 dark:border-blue-800 transition-all shadow-sm"
            title="Repositório de Máscaras (Pastas)"
          >
            <FolderOpen size={18} />
          </button>

          <button
            onClick={onOpenHistory}
            className="p-2.5 bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-700 hover:text-emerald-500 dark:hover:text-emerald-400 border border-slate-300 dark:border-slate-700 transition-all shadow-sm"
            title="Histórico de Laudos"
          >
            <History size={18} />
          </button>
          
          <button
            onClick={onOpenAiGenerator}
            className="flex items-center gap-2 bg-gradient-to-r from-emerald-600 to-emerald-800 text-white px-4 py-2.5 rounded-lg hover:from-emerald-500 hover:to-emerald-700 transition-all shadow-lg shadow-emerald-900/20 text-sm font-medium whitespace-nowrap border border-emerald-600/50"
            title="Criar novo modelo com IA"
          >
            <PlusCircle size={16} />
            <span className="hidden lg:inline">Criar Modelo</span>
          </button>
          
          <button
            onClick={onToggleTheme}
            className="p-2.5 bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-700 hover:text-emerald-500 dark:hover:text-emerald-400 border border-slate-300 dark:border-slate-700 transition-all shadow-sm"
            title={theme === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={onLogout}
            className="flex items-center gap-2 bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400 px-3 py-2.5 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 hover:text-red-600 dark:hover:text-red-400 hover:border-red-300 dark:hover:border-red-900/50 border border-slate-300 dark:border-slate-700 transition-all shadow-sm text-sm font-medium whitespace-nowrap"
            title="Sair do sistema"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
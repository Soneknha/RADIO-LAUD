

import React, { useState } from 'react';
import { ReportTemplate, ContrastMode } from '../types';
import { Check, ChevronDown, ChevronUp, Syringe } from 'lucide-react';

interface Props {
  template: ReportTemplate;
  selectedOptionIds: Set<string>;
  onToggleOption: (optionId: string, exclusiveGroupId?: string) => void;
  onContrastChange: (mode: ContrastMode) => void;
  contrastMode: ContrastMode | null;
  hasArtifacts: boolean; // New prop for artifacts
  onArtifactsChange: () => void; // New prop for artifacts toggle
}

export const ReportBuilder: React.FC<Props> = ({ template, selectedOptionIds, onToggleOption, onContrastChange, contrastMode, hasArtifacts, onArtifactsChange }) => {
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(new Set());

  const toggleSection = (sectionId: string) => {
    setCollapsedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(sectionId)) {
        newSet.delete(sectionId);
      } else {
        newSet.add(sectionId);
      }
      return newSet;
    });
  };

  // Filter sections to only show those whose dependencies are met
  const visibleSections = template.sections.filter(section => {
    return !section.dependsOn || selectedOptionIds.has(section.dependsOn.optionId);
  });

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800">
      <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shrink-0 h-[88px] flex flex-col justify-center">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 truncate" title={template.name}>{template.name}</h2>
        <p className="text-xs text-emerald-500 uppercase tracking-wider font-bold mt-1">Construtor de Laudo</p>
      </div>
      
      <div className="flex-grow overflow-y-auto p-4 sm:p-6 space-y-6 scroll-smooth bg-slate-50 dark:bg-slate-950">
        {/* Technique / Contrast Control */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-md border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-300">
             <div className="w-full bg-slate-100 dark:bg-slate-800/50 px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Syringe size={16} className="text-slate-500 dark:text-slate-400" />
                    <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-sm uppercase tracking-wider">TÉCNICA / CONTRASTE</h3>
                </div>
             </div>
             <div className="p-4 space-y-2">
                <button
                    onClick={() => onContrastChange(ContrastMode.SC)}
                    className={`flex items-start w-full gap-3 p-3 rounded-lg text-left transition-all border ${contrastMode === ContrastMode.SC ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.05)]' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
                >
                    <div className="mt-0.5 flex-shrink-0">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center ${contrastMode === ContrastMode.SC ? 'border-emerald-500 bg-emerald-600 text-white' : 'border-slate-400 dark:border-slate-600'}`}>
                            {contrastMode === ContrastMode.SC && <Check size={12} />}
                        </div>
                    </div>
                    <div>
                        <span className={`block text-sm font-medium ${contrastMode === ContrastMode.SC ? 'text-emerald-800 dark:text-emerald-100' : 'text-slate-700 dark:text-slate-300'}`}>
                            Sem Contraste
                        </span>
                        <span className={`block text-xs mt-1 ${contrastMode === ContrastMode.SC ? 'text-emerald-700 dark:text-emerald-400/80' : 'text-slate-500'}`}>
                            Realizados cortes axiais sem a administração intravenosa do meio de contraste iodado.
                        </span>
                    </div>
                </button>
                <button
                    onClick={() => onContrastChange(ContrastMode.CC)}
                    className={`flex items-start w-full gap-3 p-3 rounded-lg text-left transition-all border ${contrastMode === ContrastMode.CC ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.05)]' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
                >
                    <div className="mt-0.5 flex-shrink-0">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center ${contrastMode === ContrastMode.CC ? 'border-emerald-500 bg-emerald-600 text-white' : 'border-slate-400 dark:border-slate-600'}`}>
                            {contrastMode === ContrastMode.CC && <Check size={12} />}
                        </div>
                    </div>
                    <div>
                        <span className={`block text-sm font-medium ${contrastMode === ContrastMode.CC ? 'text-emerald-800 dark:text-emerald-100' : 'text-slate-700 dark:text-slate-300'}`}>
                            Com Contraste
                        </span>
                        <span className={`block text-xs mt-1 ${contrastMode === ContrastMode.CC ? 'text-emerald-700 dark:text-emerald-400/80' : 'text-slate-500'}`}>
                            Realizados cortes axiais após a administração intravenosa do meio de contraste iodado.
                        </span>
                    </div>
                </button>
                <button
                    onClick={() => onContrastChange(ContrastMode.NONE)}
                    className={`flex items-start w-full gap-3 p-3 rounded-lg text-left transition-all border ${contrastMode === ContrastMode.NONE ? 'bg-slate-100 dark:bg-slate-800/50 border-slate-300 dark:border-slate-700 shadow-sm' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
                >
                    <div className="mt-0.5 flex-shrink-0">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center ${contrastMode === ContrastMode.NONE ? 'border-slate-500 bg-slate-600 text-white' : 'border-slate-400 dark:border-slate-600'}`}>
                            {contrastMode === ContrastMode.NONE && <Check size={12} />}
                        </div>
                    </div>
                    <div>
                        <span className={`block text-sm font-medium ${contrastMode === ContrastMode.NONE ? 'text-slate-800 dark:text-slate-100' : 'text-slate-700 dark:text-slate-300'}`}>
                            Não Citar
                        </span>
                        <span className={`block text-xs mt-1 ${contrastMode === ContrastMode.NONE ? 'text-slate-700 dark:text-slate-400/80' : 'text-slate-500'}`}>
                            Oculta a descrição da técnica no laudo final.
                        </span>
                    </div>
                </button>
                <button
                  onClick={onArtifactsChange}
                  className={`flex items-start w-full gap-3 p-3 rounded-lg text-left transition-all border ${hasArtifacts ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-500/50 shadow-[0_0_10px_rgba(249,115,22,0.05)]' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
                >
                  <div className="mt-0.5 flex-shrink-0">
                    <div className={`w-4 h-4 rounded border flex items-center justify-center ${hasArtifacts ? 'border-orange-500 bg-orange-600 text-white' : 'border-slate-400 dark:border-slate-600'}`}>
                      {hasArtifacts && <Check size={12} />}
                    </div>
                  </div>
                  <div>
                    <span className={`block text-sm font-medium ${hasArtifacts ? 'text-orange-800 dark:text-orange-100' : 'text-slate-700 dark:text-slate-300'}`}>
                      Artefatos de Movimento
                    </span>
                    <span className={`block text-xs mt-1 ${hasArtifacts ? 'text-orange-700 dark:text-orange-400/80' : 'text-slate-500'}`}>
                      Artefatos de movimento limitaram a avaliação do exame.
                    </span>
                  </div>
                </button>
             </div>
        </div>

        {visibleSections.map((section) => {
          const isCollapsed = collapsedSections.has(section.id);
          return (
            <div key={section.id} className="bg-white dark:bg-slate-900 rounded-xl shadow-md border border-slate-200 dark:border-slate-800 overflow-hidden transition-all duration-300 animate-fade-in">
              <button 
                onClick={() => toggleSection(section.id)}
                className="w-full bg-slate-100 dark:bg-slate-800/50 px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
              >
                {section.title ? (
                    <h3 className="font-semibold text-slate-700 dark:text-slate-300 text-sm uppercase tracking-wider">{section.title}</h3>
                ) : (
                    <h3 className="font-semibold text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wider italic">Informações Adicionais</h3>
                )}
                <div className="text-slate-500 dark:text-slate-400">
                  {isCollapsed ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
                </div>
              </button>
              {!isCollapsed && (
                <div className="p-4 space-y-2">
                  {section.options.map(option => {
                    // Handle Info display type
                    if (option.display === 'info') {
                        return (
                            <div key={option.id} className="w-full bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200 text-sm font-bold px-4 py-3 rounded-lg text-center">
                                {option.label}
                            </div>
                        );
                    }

                    const isSelected = selectedOptionIds.has(option.id);
                    return (
                      <button
                        key={option.id}
                        onClick={() => onToggleOption(option.id, option.exclusiveGroupId)}
                        className={`flex items-start w-full gap-3 p-3 rounded-lg text-left transition-all border ${isSelected ? 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-500/50 shadow-[0_0_10px_rgba(16,185,129,0.05)]' : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 hover:border-slate-300 dark:hover:border-slate-700'}`}
                      >
                        <div className="mt-0.5 flex-shrink-0">
                            <div className={`w-4 h-4 rounded border flex items-center justify-center ${isSelected ? 'border-emerald-500 bg-emerald-600 text-white' : 'border-slate-400 dark:border-slate-600'}`}>
                              {isSelected && <Check size={12} />}
                            </div>
                        </div>
                        <div>
                          <span className={`block text-sm font-medium ${isSelected ? 'text-emerald-800 dark:text-emerald-100' : 'text-slate-700 dark:text-slate-300'}`}>
                            {option.label}
                          </span>
                          {option.text && (
                            <span className={`block text-xs mt-1 ${isSelected ? 'text-emerald-700 dark:text-emerald-400/80' : 'text-slate-500'}`}>
                                {option.text.length > 80 ? option.text.substring(0, 80) + '...' : option.text}
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
        <div className="h-4"></div>
      </div>
    </div>
  );
};
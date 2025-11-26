import React, { useState } from 'react';
import { X, FolderPlus, Folder, FileText, ChevronRight, Plus, Trash2, Edit2, FolderOpen } from 'lucide-react';
import { ReportTemplate, TemplateFolder, Modality } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  folders: TemplateFolder[];
  templates: ReportTemplate[];
  onCreateFolder: (name: string) => void;
  onDeleteFolder: (id: string) => void;
  onDeleteTemplate: (id: string) => void;
  onSelectTemplate: (template: ReportTemplate) => void;
  onOpenAiGenerator: (folderId?: string) => void;
}

export const MaskRepositoryModal: React.FC<Props> = ({
  isOpen,
  onClose,
  folders,
  templates,
  onCreateFolder,
  onDeleteFolder,
  onDeleteTemplate,
  onSelectTemplate,
  onOpenAiGenerator
}) => {
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [newFolderName, setNewFolderName] = useState('');
  const [isCreatingFolder, setIsCreatingFolder] = useState(false);

  if (!isOpen) return null;

  const handleCreateFolder = (e: React.FormEvent) => {
    e.preventDefault();
    if (newFolderName.trim()) {
      onCreateFolder(newFolderName.trim());
      setNewFolderName('');
      setIsCreatingFolder(false);
    }
  };

  const templatesInFolder = selectedFolderId 
    ? templates.filter(t => t.folderId === selectedFolderId)
    : [];

  // Filter templates that don't belong to any folder (Uncategorized)
  const uncategorizedTemplates = templates.filter(t => !t.folderId);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 dark:bg-black/80 backdrop-blur-sm p-4 animate-fade-in">
      <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-700 w-full max-w-6xl h-[85vh] flex flex-col overflow-hidden animate-fade-in-up">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 rounded-lg border border-blue-500/20">
              <FolderOpen size={20} className="text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900 dark:text-white">Repositório de Máscaras</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Organize seus modelos por especialidade</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-grow overflow-hidden">
          {/* Sidebar - Folders */}
          <div className="w-1/3 border-r border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 flex flex-col">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800">
              <button 
                onClick={() => setIsCreatingFolder(true)}
                className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white py-2.5 rounded-lg transition-all shadow-sm text-sm font-bold"
              >
                <FolderPlus size={16} />
                Nova Pasta
              </button>
            </div>

            {isCreatingFolder && (
              <form onSubmit={handleCreateFolder} className="p-4 bg-blue-50 dark:bg-blue-900/10 border-b border-blue-100 dark:border-blue-800 animate-fade-in">
                <label className="block text-xs font-bold text-blue-700 dark:text-blue-300 mb-2 uppercase">Nome da Pasta</label>
                <input 
                  type="text" 
                  value={newFolderName}
                  onChange={(e) => setNewFolderName(e.target.value)}
                  placeholder="Ex: Neuro, Coluna..."
                  className="w-full px-3 py-2 rounded-md border border-blue-200 dark:border-blue-800 bg-white dark:bg-slate-900 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  autoFocus
                />
                <div className="flex gap-2 mt-3">
                  <button type="submit" className="flex-1 bg-blue-600 text-white text-xs font-bold py-1.5 rounded hover:bg-blue-700">Criar</button>
                  <button type="button" onClick={() => setIsCreatingFolder(false)} className="flex-1 bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold py-1.5 rounded hover:bg-slate-300">Cancelar</button>
                </div>
              </form>
            )}

            <div className="overflow-y-auto flex-grow p-2 space-y-1 custom-scrollbar">
              {folders.length === 0 ? (
                <div className="text-center p-6 text-slate-400 dark:text-slate-600">
                  <Folder size={32} className="mx-auto mb-2 opacity-50" />
                  <p className="text-sm">Nenhuma pasta criada.</p>
                  <p className="text-xs mt-2">Para começar, clique no botão acima e crie sua primeira pasta.</p>
                  <p className="text-xs italic mt-1 text-slate-500">Exemplo: Neuro, Cabeça e Pescoço, Coluna...</p>
                </div>
              ) : (
                folders.map(folder => (
                  <button
                    key={folder.id}
                    onClick={() => setSelectedFolderId(folder.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-left transition-all group ${
                      selectedFolderId === folder.id 
                      ? 'bg-white dark:bg-slate-800 shadow-md border border-slate-200 dark:border-slate-700' 
                      : 'hover:bg-white/50 dark:hover:bg-slate-900/50 hover:shadow-sm border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Folder size={18} className={selectedFolderId === folder.id ? 'text-blue-500 fill-blue-500/20' : 'text-slate-400 group-hover:text-slate-500'} />
                      <span className={`text-sm font-medium ${selectedFolderId === folder.id ? 'text-slate-900 dark:text-white' : 'text-slate-600 dark:text-slate-400'}`}>
                        {folder.name}
                      </span>
                    </div>
                    {selectedFolderId === folder.id && (
                      <div className="flex items-center gap-1">
                         <button 
                            onClick={(e) => { e.stopPropagation(); onDeleteFolder(folder.id); }}
                            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                            title="Excluir pasta"
                         >
                           <Trash2 size={14} />
                         </button>
                         <ChevronRight size={16} className="text-blue-500" />
                      </div>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Main Content - Templates */}
          <div className="w-2/3 bg-white dark:bg-slate-900 flex flex-col">
            {selectedFolderId ? (
              <>
                <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                  <div>
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                      <span className="text-slate-400 font-normal text-base">Pasta /</span> 
                      {folders.find(f => f.id === selectedFolderId)?.name}
                    </h2>
                    <p className="text-sm text-slate-500 mt-1">{templatesInFolder.length} máscaras</p>
                  </div>
                  <button 
                    onClick={() => {
                        onClose();
                        onOpenAiGenerator(selectedFolderId);
                    }}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 transition-colors shadow-sm text-sm font-bold"
                  >
                    <Plus size={16} />
                    Criar Máscara Aqui
                  </button>
                </div>

                <div className="p-6 overflow-y-auto flex-grow bg-slate-50/50 dark:bg-slate-950/50 custom-scrollbar">
                  {templatesInFolder.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-600 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl">
                      <FileText size={48} className="mb-4 opacity-20" />
                      <p className="text-lg font-medium">Esta pasta está vazia</p>
                      <p className="text-sm mt-2 mb-6">Crie uma nova máscara com IA para adicionar aqui.</p>
                      <button 
                        onClick={() => {
                            onClose();
                            onOpenAiGenerator(selectedFolderId);
                        }}
                        className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline text-sm"
                      >
                        + Criar Máscara
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {templatesInFolder.map(template => (
                        <div key={template.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-4 hover:shadow-md transition-all hover:border-blue-300 dark:hover:border-blue-700 group relative">
                          <div className="flex justify-between items-start mb-3">
                            <span className={`text-[10px] font-bold px-2 py-1 rounded border ${
                                template.modality === Modality.TC ? 'bg-blue-50 text-blue-600 border-blue-200' :
                                template.modality === Modality.RM ? 'bg-purple-50 text-purple-600 border-purple-200' :
                                template.modality === Modality.RX ? 'bg-slate-50 text-slate-600 border-slate-200' :
                                'bg-orange-50 text-orange-600 border-orange-200'
                            }`}>
                                {template.modality}
                            </span>
                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button 
                                    onClick={() => {
                                        if(confirm('Tem certeza que deseja excluir esta máscara?')) {
                                            onDeleteTemplate(template.id);
                                        }
                                    }}
                                    className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded"
                                    title="Excluir máscara"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                          </div>
                          <h3 className="font-bold text-slate-800 dark:text-slate-200 mb-1 truncate">{template.name}</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-500 mb-4 line-clamp-2">{template.techniqueText}</p>
                          
                          <button 
                            onClick={() => {
                                onSelectTemplate(template);
                                onClose();
                            }}
                            className="w-full py-2 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-bold rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:text-blue-600 dark:hover:text-blue-400 transition-colors border border-slate-200 dark:border-slate-700"
                          >
                            Carregar Máscara
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-600 bg-slate-50/30 dark:bg-slate-900/30">
                <div className="bg-slate-100 dark:bg-slate-800 p-6 rounded-full mb-6">
                    <FolderOpen size={48} className="text-slate-300 dark:text-slate-600" />
                </div>
                <h2 className="text-xl font-bold text-slate-700 dark:text-slate-300 mb-2">Nenhuma pasta selecionada</h2>
                <p className="max-w-md text-center text-sm">
                  Selecione uma pasta ao lado para visualizar suas máscaras ou crie uma nova pasta para começar a organizar seu repositório.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
import React, { useState, useEffect, useCallback } from 'react';
import { INITIAL_TEMPLATES } from './constants';
import { Modality, ReportTemplate, SavedReport, ReportOption, TemplateFolder, ContrastMode } from './types';
import { TemplateSelector } from './components/TemplateSelector';
import { ReportBuilder } from './components/ReportBuilder';
import { ReportPreview } from './components/ReportPreview';
import { AiTemplateModal } from './components/AiTemplateModal';
import { LoginScreen } from './components/LoginScreen';
import { LandingPage } from './components/LandingPage';
import { HistoryModal } from './components/HistoryModal';
import { OfferModal } from './components/OfferModal';
import { RegistrationModal } from './components/RegistrationModal';
import { PaymentModal } from './components/PaymentModal';
import { PricingModal } from './components/Pricing';
import { MaskRepositoryModal } from './components/MaskRepositoryModal';

const App: React.FC = () => {
  // Theme State
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const savedTheme = localStorage.getItem('radiolaud_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });
  
  // Auth and Session State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [showLanding, setShowLanding] = useState<boolean>(true);

  // App State
  const [modality, setModality] = useState<Modality>(Modality.RX);
  const [templates, setTemplates] = useState<ReportTemplate[]>(INITIAL_TEMPLATES);
  const [folders, setFolders] = useState<TemplateFolder[]>([]);
  
  const [currentTemplate, setCurrentTemplate] = useState<ReportTemplate | null>(null);
  const [selectedOptionIds, setSelectedOptionIds] = useState<Set<string>>(new Set());
  const [generatedText, setGeneratedText] = useState<string>('');
  const [contrastMode, setContrastMode] = useState<ContrastMode | null>(null);
  const [hasArtifacts, setHasArtifacts] = useState<boolean>(false); // New state for artifacts
  
  // Modal States
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [isRepositoryOpen, setIsRepositoryOpen] = useState(false);
  const [targetFolderId, setTargetFolderId] = useState<string | undefined>(undefined); // For AI creation

  // History State
  const [savedReports, setSavedReports] = useState<SavedReport[]>([]);
  
  // Effect to apply theme class and save to localStorage
  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
    localStorage.setItem('radiolaud_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Force logout without touching localStorage (as another tab is now in control)
  const forceLogout = useCallback(() => {
      alert('Sessão encerrada. Outro login foi detectado em uma nova aba.');
      setIsAuthenticated(false);
      setActiveSessionId(null);
      setShowLanding(true);
      setCurrentTemplate(null);
      setSelectedOptionIds(new Set());
      setGeneratedText('');
  }, []);

  // Effect to listen for storage changes (for multi-tab session control)
  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === 'radiolaud_session_id') {
        if (isAuthenticated && event.newValue !== activeSessionId) {
          forceLogout();
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [activeSessionId, isAuthenticated, forceLogout]);


  // Load Auth, Session, History, Folders on Mount
  useEffect(() => {
    const storedAuth = localStorage.getItem('radiolaud_auth');
    const storedSessionId = localStorage.getItem('radiolaud_session_id');

    if (storedAuth === 'true' && storedSessionId) {
      setActiveSessionId(storedSessionId);
      setIsAuthenticated(true);
      setShowLanding(false);
    }

    const storedHistory = localStorage.getItem('radiolaud_history');
    if (storedHistory) {
        try {
            setSavedReports(JSON.parse(storedHistory));
        } catch (e) {
            console.error("Failed to parse history", e);
        }
    }

    const storedFolders = localStorage.getItem('radiolaud_folders');
    if (storedFolders) {
        try {
            setFolders(JSON.parse(storedFolders));
        } catch (e) {
            console.error("Failed to parse folders", e);
        }
    }
    
    // Load custom templates if any
    const storedTemplates = localStorage.getItem('radiolaud_custom_templates');
    if (storedTemplates) {
        try {
            const customTemplates = JSON.parse(storedTemplates);
            setTemplates([...INITIAL_TEMPLATES, ...customTemplates]);
        } catch (e) {
            console.error("Failed to parse custom templates", e);
        }
    }
  }, []);

  // Show offer modal on first visit to landing page
  useEffect(() => {
    const offerSeen = localStorage.getItem('radiolaud_offer_seen');
    if (showLanding && !isAuthenticated && !offerSeen) {
      const timer = setTimeout(() => {
        setIsOfferModalOpen(true);
      }, 2000); // 2-second delay
      return () => clearTimeout(timer);
    }
  }, [showLanding, isAuthenticated]);


  // Navigation handlers
  const handleShowLogin = () => {
    setShowLanding(false);
  };

  const handleBackToLanding = () => {
    setShowLanding(true);
  };

  // Auth handlers
  const handleLogin = () => {
    const newSessionId = `${Date.now()}-${Math.random()}`;
    setActiveSessionId(newSessionId);
    localStorage.setItem('radiolaud_session_id', newSessionId);
    localStorage.setItem('radiolaud_auth', 'true');
    setIsAuthenticated(true);
    setShowLanding(false); // Ensure landing is not shown after login
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('radiolaud_auth');
    localStorage.removeItem('radiolaud_session_id');
    setActiveSessionId(null);
    setShowLanding(true); 
    setCurrentTemplate(null);
    setSelectedOptionIds(new Set());
    setGeneratedText('');
  };

  // Offer Modal handler
  const handleCloseOfferModal = () => {
    setIsOfferModalOpen(false);
    localStorage.setItem('radiolaud_offer_seen', 'true');
  };

  const handleAcceptOfferAndRegister = () => {
    handleCloseOfferModal();
    handleStartRegistration();
  };

  // Registration and Payment Flow
  const handleStartRegistration = () => {
    setIsRegistrationModalOpen(true);
  };

  const handleRegistrationSuccess = () => {
    setIsRegistrationModalOpen(false);
    setIsPaymentModalOpen(true);
  };
  
  const handlePaymentSuccess = () => {
    setIsPaymentModalOpen(false);
    handleLogin(); // Log the user in after successful payment
  };


  // Initialize selection when template changes
  useEffect(() => {
    if (!isAuthenticated) return;

    const templateForModality = templates.find(t => t.modality === modality);
    
    if (!currentTemplate || currentTemplate.modality !== modality) {
        if (templateForModality) {
            handleTemplateChange(templateForModality);
        } else {
            setCurrentTemplate(null);
            setSelectedOptionIds(new Set());
            setGeneratedText('');
            setContrastMode(null); // Reset contrast mode
            setHasArtifacts(false); // Reset artifacts mode
        }
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modality, templates, isAuthenticated]);

  const updateTechniqueSection = useCallback((prevText: string, currentTemplate: ReportTemplate, contrast: ContrastMode | null, artifacts: boolean) => {
    const techniqueRegex = /(TÉCNICA:\s*)([\s\S]*?)(\n\nRELATÓRIO:)/;
    let newTechniqueContent = '';

    const textSC = "Realizados cortes axiais sem a administração intravenosa do meio de contraste iodado.";
    const textCC = "Realizados cortes axiais após a administração intravenosa do meio de contraste iodado.";
    const textArtifacts = "Artefatos de movimento limitaram a avaliação do exame.";

    if (contrast === ContrastMode.SC) {
        newTechniqueContent = textSC;
    } else if (contrast === ContrastMode.CC) {
        newTechniqueContent = textCC;
    } else if (contrast === ContrastMode.NONE) {
        newTechniqueContent = ''; // If NONE is selected, the technique section should be empty
    } else {
        // If contrastMode is null, use the template's default techniqueText
        newTechniqueContent = currentTemplate.techniqueText;
    }

    if (artifacts) {
        if (newTechniqueContent) {
            newTechniqueContent += (newTechniqueContent.endsWith('.') ? ' ' : '. ') + textArtifacts;
        } else {
            newTechniqueContent = textArtifacts; // If technique is "Não Citar", only add artifacts text
        }
    }

    if (!newTechniqueContent.trim()) { // If the new technique content is empty, remove the whole "TÉCNICA:" block
        return prevText.replace(techniqueRegex, '$3'); // Replace with only RELATÓRIO start
    } else {
        // Otherwise, update the technique content
        // Ensure "TÉCNICA:" header is present if content exists
        if (!prevText.match(techniqueRegex)) {
            // If the technique section was previously removed, re-add it
            const reportSectionStart = 'RELATÓRIO:\n';
            const reportIndex = prevText.indexOf(reportSectionStart);
            if (reportIndex !== -1) {
                return prevText.substring(0, reportIndex) + `TÉCNICA:\n${newTechniqueContent}\n\n` + prevText.substring(reportIndex);
            }
        }
        return prevText.replace(techniqueRegex, `$1${newTechniqueContent}$3`);
    }
}, []);


  const handleTemplateChange = useCallback((template: ReportTemplate) => {
    setCurrentTemplate(template);
    setContrastMode(null); // Reset contrast mode
    setHasArtifacts(false); // Reset artifacts mode
    
    const defaults = new Set<string>();
    template.sections.forEach(section => {
      section.options.forEach(option => {
        if (option.default) {
          defaults.add(option.id);
        }
      });
    });
    setSelectedOptionIds(defaults);

    // Generate initial text based on defaults
    let text = `EXAME: ${template.name.toUpperCase()}\n\n`;
    text += `TÉCNICA:\n${template.techniqueText}\n\n`; // Initial technique text
    text += `RELATÓRIO:\n`;

    template.sections.forEach(section => {
      // Only include sections whose dependencies are met for initial text generation
      const isSectionVisible = !section.dependsOn || defaults.has(section.dependsOn.optionId);
      if (isSectionVisible) {
        const selectedInSection = section.options.filter(opt => defaults.has(opt.id));
        if (selectedInSection.length > 0) {
          selectedInSection.forEach(opt => {
              if (opt.text) text += `${opt.text}\n`;
          });
        }
      }
    });
    setGeneratedText(text);
  }, []);

  const handleContrastChange = useCallback((mode: ContrastMode) => {
    // If clicking the currently active mode, deselect it
    const newMode = contrastMode === mode ? null : mode;
    setContrastMode(newMode);
    setGeneratedText(prev => updateTechniqueSection(prev, currentTemplate!, newMode, hasArtifacts));
  }, [currentTemplate, hasArtifacts, contrastMode, updateTechniqueSection]);

  const handleArtifactsChange = useCallback(() => {
    setHasArtifacts(prev => {
        const newArtifactsState = !prev;
        setGeneratedText(text => updateTechniqueSection(text, currentTemplate!, contrastMode, newArtifactsState));
        return newArtifactsState;
    });
  }, [currentTemplate, contrastMode, updateTechniqueSection]);


  const handleToggleOption = (optionId: string, exclusiveGroupId?: string) => {
    if (!currentTemplate) return;

    const isCurrentlySelected = selectedOptionIds.has(optionId);
    
    const allOptionsMap = new Map<string, ReportOption>();
    currentTemplate.sections.forEach(s => s.options.forEach(o => allOptionsMap.set(o.id, o)));

    const getDependentsRecursive = (parentId: string): string[] => {
        const directDependents = currentTemplate.sections
            .filter(s => s.dependsOn?.optionId === parentId)
            .flatMap(s => s.options.map(o => o.id));
        
        return [
            ...directDependents,
            ...directDependents.flatMap(id => getDependentsRecursive(id))
        ];
    };

    const idsToRemove = new Set<string>();
    const idsToAdd = new Set<string>();

    if (isCurrentlySelected) {
        // --- DESELECTING ---
        idsToRemove.add(optionId);
        getDependentsRecursive(optionId).forEach(id => {
            if (selectedOptionIds.has(id)) idsToRemove.add(id);
        });
    } else {
        // --- SELECTING ---
        idsToAdd.add(optionId);
        if (exclusiveGroupId) {
            const sectionOfOption = currentTemplate.sections.find(s => s.options.some(o => o.id === optionId));
            sectionOfOption?.options.forEach(opt => {
                if (opt.exclusiveGroupId === exclusiveGroupId && selectedOptionIds.has(opt.id)) {
                    // This is the sibling being turned OFF
                    idsToRemove.add(opt.id);
                    getDependentsRecursive(opt.id).forEach(id => {
                         if (selectedOptionIds.has(id)) idsToRemove.add(id);
                    });
                }
            });
        }
    }

    // Update state first
    const nextSelectedIds = new Set(selectedOptionIds);
    idsToRemove.forEach(id => nextSelectedIds.delete(id));
    idsToAdd.forEach(id => nextSelectedIds.add(id));
    setSelectedOptionIds(nextSelectedIds);

    // Helper functions for text manipulation
    const removeText = (original: string, toRemove: string) => {
        if (!toRemove) return original;
        // Escape special characters in regex pattern
        const escapedToRemove = toRemove.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        // Regex to match the text followed by an optional newline, or just the text
        const regex = new RegExp(`^${escapedToRemove}\\n?|^${escapedToRemove}$`, 'gm');
        return original.replace(regex, '');
    };

    const addText = (original: string, toAdd: string) => {
        if (!toAdd) return original;
        // Ensure text is added to the RELATÓRIO section
        const reportSectionStart = 'RELATÓRIO:\n';
        const reportIndex = original.indexOf(reportSectionStart);

        if (reportIndex !== -1) {
            const beforeReport = original.substring(0, reportIndex + reportSectionStart.length);
            let afterReport = original.substring(reportIndex + reportSectionStart.length);
            
            // Avoid adding duplicate text if it somehow already exists
            if (afterReport.includes(toAdd)) return original;

            // Check if afterReport already ends with a newline, if not add one for new entry
            const prefix = afterReport.length > 0 && !afterReport.endsWith('\n') ? '\n' : '';
            return beforeReport + afterReport + prefix + toAdd + '\n';
        }
        
        // Fallback if RELATÓRIO section not found (shouldn't happen with current structure)
        const prefix = (original.length > 0 && !original.endsWith('\n\n')) ? '\n' : '';
        return original + prefix + toAdd + '\n';
    };


    // Now update text based on the changes
    setGeneratedText(prevText => {
        let newText = prevText;
        idsToRemove.forEach(id => {
            const opt = allOptionsMap.get(id);
            if (opt) newText = removeText(newText, opt.text);
        });
        idsToAdd.forEach(id => {
            const opt = allOptionsMap.get(id);
            if (opt) newText = addText(newText, opt.text);
        });
        return newText.replace(/\n\n\n/g, '\n\n'); // Clean up extra newlines
    });
};


  const handleTemplateCreated = (newTemplate: ReportTemplate) => {
    // If targetFolderId was set (from Repository), assign it
    if (targetFolderId) {
        newTemplate.folderId = targetFolderId;
    }

    const updatedTemplates = [...templates, newTemplate];
    setTemplates(updatedTemplates);
    
    // Persist custom templates
    const customTemplates = updatedTemplates.filter(t => !INITIAL_TEMPLATES.some(it => it.id === t.id));
    localStorage.setItem('radiolaud_custom_templates', JSON.stringify(customTemplates));

    setModality(newTemplate.modality);
    setTimeout(() => handleTemplateChange(newTemplate), 100);
    
    // Reset target folder
    setTargetFolderId(undefined);
  };

  // Folder Management
  const handleCreateFolder = (name: string) => {
    const newFolder: TemplateFolder = {
        id: `folder-${Date.now()}`,
        name,
        createdAt: new Date().toISOString()
    };
    const updatedFolders = [...folders, newFolder];
    setFolders(updatedFolders);
    localStorage.setItem('radiolaud_folders', JSON.stringify(updatedFolders));
  };

  const handleDeleteFolder = (id: string) => {
    const updatedFolders = folders.filter(f => f.id !== id);
    setFolders(updatedFolders);
    localStorage.setItem('radiolaud_folders', JSON.stringify(updatedFolders));
    
    // Optionally: Remove folder association from templates or delete them? 
    // For now, we'll just remove the association (move to uncategorized)
    const updatedTemplates = templates.map(t => {
        if (t.folderId === id) {
            const { folderId, ...rest } = t;
            return rest;
        }
        return t;
    });
    setTemplates(updatedTemplates);
    
    // Persist custom templates changes
    const customTemplates = updatedTemplates.filter(t => !INITIAL_TEMPLATES.some(it => it.id === t.id));
    localStorage.setItem('radiolaud_custom_templates', JSON.stringify(customTemplates));
  };

  const handleDeleteTemplate = (id: string) => {
      // Prevent deleting initial templates if desired, but allowing for now if user insists
      const updatedTemplates = templates.filter(t => t.id !== id);
      setTemplates(updatedTemplates);
      
      const customTemplates = updatedTemplates.filter(t => !INITIAL_TEMPLATES.some(it => it.id === t.id));
      localStorage.setItem('radiolaud_custom_templates', JSON.stringify(customTemplates));
      
      if (currentTemplate?.id === id) {
          setCurrentTemplate(null);
          setGeneratedText('');
          setContrastMode(null); // Reset contrast mode
          setHasArtifacts(false); // Reset artifacts mode
      }
  };

  // History Handlers
  const handleSaveReport = () => {
    if (!generatedText || !currentTemplate) return;

    const newReport: SavedReport = {
        id: Date.now().toString(),
        templateName: currentTemplate.name,
        modality: currentTemplate.modality,
        content: generatedText,
        createdAt: new Date().toISOString()
    };

    const updatedHistory = [newReport, ...savedReports];
    setSavedReports(updatedHistory);
    localStorage.setItem('radiolaud_history', JSON.stringify(updatedHistory));
    alert("Laudo salvo no histórico!");
  };

  const handleDeleteReport = (id: string) => {
    const updatedHistory = savedReports.filter(r => r.id !== id);
    setSavedReports(updatedHistory);
    localStorage.setItem('radiolaud_history', JSON.stringify(updatedHistory));
  };

  // Render Logic
  if (!isAuthenticated) {
    if (showLanding) {
        return (
          <>
            <LandingPage
              onShowLogin={handleShowLogin}
              onStartRegistration={handleStartRegistration}
              onOpenPricing={() => setIsPricingModalOpen(true)}
            />
            <RegistrationModal
              isOpen={isRegistrationModalOpen}
              onClose={() => setIsRegistrationModalOpen(false)}
              onRegisterSuccess={handleRegistrationSuccess}
            />
            <PaymentModal
              isOpen={isPaymentModalOpen}
              onClose={() => setIsPaymentModalOpen(false)}
              onPaymentSuccess={handlePaymentSuccess}
            />
            <PricingModal
              isOpen={isPricingModalOpen}
              onClose={() => setIsPricingModalOpen(false)}
              onStartRegistration={handleStartRegistration}
            />
             <OfferModal 
              isOpen={isOfferModalOpen}
              onClose={handleCloseOfferModal}
              onAcceptOffer={handleAcceptOfferAndRegister}
            />
          </>
        );
    }
    return <LoginScreen onLogin={handleLogin} onBack={handleBackToLanding} />;
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200">
        
      <TemplateSelector 
        templates={templates}
        selectedModality={modality}
        onSelectModality={setModality}
        selectedTemplate={currentTemplate}
        onSelectTemplate={handleTemplateChange}
        onOpenAiGenerator={() => setIsAiModalOpen(true)}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onOpenRepository={() => setIsRepositoryOpen(true)}
        onLogout={handleLogout}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <div className="flex-grow flex flex-col md:flex-row overflow-hidden">
        <div className="w-full md:w-1/2 lg:w-5/12 h-1/2 md:h-full overflow-hidden border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            {currentTemplate ? (
                <ReportBuilder 
                    template={currentTemplate}
                    selectedOptionIds={selectedOptionIds}
                    onToggleOption={handleToggleOption}
                    onContrastChange={handleContrastChange}
                    contrastMode={contrastMode}
                    hasArtifacts={hasArtifacts} // Pass new prop
                    onArtifactsChange={handleArtifactsChange} // Pass new handler
                />
            ) : (
                <div className="flex items-center justify-center h-full text-slate-400 dark:text-slate-600">
                    Selecione um modelo para começar
                </div>
            )}
        </div>
        <div className="w-full md:w-1/2 lg:w-7/12 h-1/2 md:h-full overflow-hidden bg-slate-50 dark:bg-slate-950">
            <ReportPreview 
                text={generatedText}
                onTextChange={setGeneratedText}
                onSave={handleSaveReport}
            />
        </div>
      </div>
      
      {/* Modals */}
      <AiTemplateModal 
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        onTemplateCreated={handleTemplateCreated}
        targetFolderId={targetFolderId}
      />
      <HistoryModal
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        reports={savedReports}
        onDelete={handleDeleteReport}
      />
      <MaskRepositoryModal
        isOpen={isRepositoryOpen}
        onClose={() => setIsRepositoryOpen(false)}
        folders={folders}
        templates={templates}
        onCreateFolder={handleCreateFolder}
        onDeleteFolder={handleDeleteFolder}
        onDeleteTemplate={handleDeleteTemplate}
        onSelectTemplate={(t) => {
            handleTemplateChange(t);
            setIsRepositoryOpen(false);
        }}
        onOpenAiGenerator={(folderId) => {
            setTargetFolderId(folderId); // Set target folder for new AI template
            setIsRepositoryOpen(false);
            setIsAiModalOpen(true);
        }}
      />
    </div>
  );
};

export default App;
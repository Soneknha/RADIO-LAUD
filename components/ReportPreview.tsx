import React, { useState, useEffect, useRef } from 'react';
import { Copy, Wand2, RefreshCw, FileText, Save, Mic, MicOff, Eraser } from 'lucide-react';
import { polishReportText } from '../services/geminiService';

interface Props {
  text: string;
  // FIX: Updated onTextChange prop type to allow functional updates, which is required for the speech recognition callback to avoid using stale state.
  onTextChange: React.Dispatch<React.SetStateAction<string>>;
  onSave: () => void;
}

// Type definition for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export const ReportPreview: React.FC<Props> = ({ text, onTextChange, onSave }) => {
  const [isPolishing, setIsPolishing] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = 'pt-BR';

        recognition.onresult = (event: any) => {
          let interimTranscript = '';
          let finalTranscript = '';

          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript;
            } else {
              interimTranscript += event.results[i][0].transcript;
            }
          }

          if (finalTranscript) {
             // Smart spacing: add space if needed
             onTextChange(prev => {
                 const needsSpace = prev.length > 0 && !prev.endsWith(' ') && !prev.endsWith('\n');
                 return prev + (needsSpace ? ' ' : '') + finalTranscript;
             });
          }
        };

        recognition.onerror = (event: any) => {
          console.error("Speech recognition error", event.error);
          setIsListening(false);
          if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
            alert(
              "Permissão de microfone negada. Por favor, habilite o acesso ao microfone nas configurações do seu navegador para usar o ditado."
            );
          }
        };

        recognition.onend = () => {
           // If we intended to keep listening but it stopped (e.g. silence), restart it
           // For now, let's just sync state to stop
           if (isListening) {
               // recognition.start(); // Uncomment for always-on until clicked
               setIsListening(false); 
           }
        };

        recognitionRef.current = recognition;
      }
    }
  }, []);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Seu navegador não suporta reconhecimento de voz.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    alert("Laudo copiado para a área de transferência!");
  };

  const handleClear = () => {
      if (window.confirm("Tem certeza que deseja limpar todo o texto?")) {
          onTextChange('');
      }
  }

  const handleAiPolish = async (type: 'summary' | 'formal') => {
    if (!text.trim()) return;
    setIsPolishing(true);
    
    let prompt = "";
    if (type === 'summary') {
        prompt = "Summarize the findings into a concise 'Impressão Diagnóstica' (Conclusion) section to be appended at the bottom.";
    } else {
        prompt = "Rewrite the text to be more formal, concise, and professional using standard Brazilian Portuguese radiological terminology. Maintain the structure.";
    }

    const newText = await polishReportText(text, prompt);
    
    // Strip markdown bolding and other artifacts if present (e.g. **Text**, *Text*, __Text__)
    const cleanText = newText.replace(/\*\*/g, '').replace(/\*/g, '').replace(/__/g, '');

    if (type === 'summary') {
        onTextChange(text + "\n\nIMPRESSÃO DIAGNÓSTICA:\n" + cleanText);
    } else {
        onTextChange(cleanText);
    }
    
    setIsPolishing(false);
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800">
        {/* Fixed Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center bg-white dark:bg-slate-900 shrink-0 h-[88px]">
            <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">Laudo Final</h2>
                <p className="text-xs text-emerald-500 uppercase tracking-wider font-bold mt-1">Edição & Visualização</p>
            </div>
            <div className="flex gap-2">
                 <button 
                    onClick={onSave}
                    className="flex items-center gap-2 px-3 py-2 text-emerald-600 dark:text-emerald-400 hover:text-white hover:bg-emerald-600 rounded-lg transition-all border border-emerald-500/30 hover:border-emerald-500 text-xs font-bold"
                    title="Salvar no Histórico"
                >
                    <Save size={16} /> Salvar
                </button>
                 <button 
                    onClick={handleCopy}
                    className="p-2 text-slate-500 dark:text-slate-400 hover:text-emerald-500 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                    title="Copiar Texto"
                >
                    <Copy size={18} />
                </button>
                <button 
                    onClick={handleClear}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                    title="Limpar Texto"
                >
                    <Eraser size={18} />
                </button>
            </div>
        </div>

        <div className="flex-grow p-6 relative bg-slate-50 dark:bg-slate-950">
            {/* Bordered Container for Textarea */}
            <div className={`w-full h-full border-2 rounded-xl overflow-hidden shadow-sm bg-white dark:bg-slate-900 transition-all relative ${isListening ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]' : 'border-blue-400/50 dark:border-blue-500/50 focus-within:border-blue-500 dark:focus-within:border-blue-400'}`}>
                
                {/* Floating Dictation Button */}
                <button
                    onClick={toggleListening}
                    className={`absolute top-4 right-4 p-3 rounded-full shadow-lg transition-all z-10 flex items-center justify-center ${
                        isListening 
                        ? 'bg-red-600 text-white animate-pulse' 
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-900/20'
                    }`}
                    title={isListening ? "Parar Ditado" : "Iniciar Ditado"}
                >
                    {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                </button>

                <textarea 
                    className="w-full h-full resize-none outline-none text-slate-700 dark:text-slate-300 font-mono text-sm leading-relaxed bg-transparent p-4 placeholder-slate-400 dark:placeholder-slate-700 selection:bg-emerald-200 dark:selection:bg-emerald-900 selection:text-emerald-900 dark:selection:text-emerald-100"
                    value={text}
                    onChange={(e) => onTextChange(e.target.value)}
                    spellCheck={true}
                    placeholder="O laudo será gerado aqui... (Você pode digitar ou usar o microfone para ditar)"
                />
                
                {isListening && (
                    <div className="absolute bottom-4 left-4 right-4 bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-bold px-3 py-1 rounded-md border border-red-500/20 text-center animate-pulse">
                        Gravando... Fale agora para ditar.
                    </div>
                )}
            </div>
            
            {isPolishing && (
                <div className="absolute inset-0 bg-slate-100/70 dark:bg-slate-900/70 backdrop-blur-sm flex items-center justify-center z-10">
                    <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 font-semibold bg-white dark:bg-slate-800 p-4 rounded-xl shadow-2xl border border-emerald-500/20 dark:border-emerald-500/30">
                        <RefreshCw className="animate-spin" size={20} />
                        <span>Processando com IA...</span>
                    </div>
                </div>
            )}
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 grid grid-cols-2 gap-3 shrink-0">
            <button
                onClick={() => handleAiPolish('formal')}
                disabled={isPolishing || !text}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-slate-200 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-600 transition-colors text-sm font-medium shadow-sm disabled:opacity-50"
            >
                <Wand2 size={16} />
                <span>Refinar Texto</span>
            </button>
            <button
                onClick={() => handleAiPolish('summary')}
                disabled={isPolishing || !text}
                className="flex items-center justify-center gap-2 px-4 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-500 border border-emerald-500/50 transition-all text-sm font-bold shadow-lg shadow-emerald-900/20 disabled:opacity-50"
            >
                <FileText size={16} />
                <span>Gerar Conclusão</span>
            </button>
        </div>
    </div>
  );
};
import React, { useState, useEffect, useMemo } from 'react';
import { VocabularyWord, ModuleProgress } from '../types';
import VocabularyEscapeRoom from './VocabularyEscapeRoom';
import WordFormsView from './WordFormsView';
import useGameSound from '../hooks/useGameSound';
import { UNIT1_WORD_FORMS, UNIT2_WORD_FORMS, UNIT3_WORD_FORMS, UNIT4_WORD_FORMS } from '../constants';
import { generateVocabImage, speakText, getEnglishDefinition } from '../services/geminiService';
import { Sparkles, Image as ImageIcon, Loader2, Volume2, Archive, Brain, Library, ChevronDown, RotateCcw, ChevronRight, HelpCircle } from 'lucide-react';

interface VocabularyModuleProps {
  vocabData: VocabularyWord[];
  progress: Record<string, ModuleProgress>;
  vocabGameId: string;
  onGameComplete: (id: string, score: number) => void;
  onReturn: () => void;
}

const MAX_RETRIES = 2;

interface Card {
  id: string;
  wordId: string;
  content: string;
  type: 'EN' | 'VN';
  isFlipped: boolean;
  isMatched: boolean;
}

const VocabularyModule: React.FC<VocabularyModuleProps> = ({ 
  vocabData, 
  progress,
  vocabGameId,
  onGameComplete, 
  onReturn 
}) => {
  const [view, setView] = useState<'game' | 'list' | 'escape' | 'word_forms' | 'visualizer'>('list');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);
  const [time, setTime] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isActive, setIsActive] = useState(false);

  const [visualizingWord, setVisualizingWord] = useState<VocabularyWord | null>(null);
  const [currentDefinition, setCurrentDefinition] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const { playCorrect, playWrong, playPop } = useGameSound();

  const unitPrefix = vocabGameId.split('_')[0];
  const escapeRoomId = `${unitPrefix}_vocabulary_escape`;

  const wordFormsData = useMemo(() => {
    const map: Record<string, any> = { u1: UNIT1_WORD_FORMS, u2: UNIT2_WORD_FORMS, u3: UNIT3_WORD_FORMS, u4: UNIT4_WORD_FORMS };
    return map[unitPrefix] || UNIT1_WORD_FORMS;
  }, [unitPrefix]);

  useEffect(() => {
    if (view === 'game') initGame();
    if (view === 'visualizer' && vocabData.length > 0 && !visualizingWord) {
      handleGenerateImage(vocabData[0]);
    }
  }, [vocabData, view]);

  useEffect(() => {
    let interval: any;
    if (isActive && !isGameOver) {
      interval = setInterval(() => setTime((prev) => prev + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, isGameOver]);

  const initGame = () => {
    // FORCE FACE-DOWN MANDATORY: Resetting cards ensures initial state is hidden
    const pool = [...vocabData].sort(() => Math.random() - 0.5).slice(0, 8);
    const gameCards: Card[] = [];
    pool.forEach((word) => {
      gameCards.push({ id: `en-${word.id}`, wordId: word.id, content: word.english, type: 'EN', isFlipped: false, isMatched: false });
      gameCards.push({ id: `vn-${word.id}`, wordId: word.id, content: word.vietnamese, type: 'VN', isFlipped: false, isMatched: false });
    });
    setCards(gameCards.sort(() => Math.random() - 0.5));
    setFlippedIndices([]);
    setMoves(0);
    setMatches(0);
    setTime(0);
    setIsGameOver(false);
    setIsActive(false);
  };

  const handleSpeak = async (text: string) => {
    if (isSpeaking) return;
    setIsSpeaking(true);
    await speakText(text);
    setIsSpeaking(false);
  };

  const handleCardInteraction = (word: VocabularyWord) => {
    const isExpanding = expandedId !== word.id;
    setExpandedId(isExpanding ? word.id : null);
    handleSpeak(word.english);
  };

  const handleMemoryClick = (index: number) => {
    if (isGameOver || flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;
    if (!isActive) setIsActive(true);
    playPop();
    
    setCards(prev => {
      const next = [...prev];
      next[index] = { ...next[index], isFlipped: true };
      return next;
    });

    const newFlipped = [...flippedIndices, index];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [firstIdx, secondIdx] = newFlipped;
      
      if (cards[firstIdx].wordId === cards[secondIdx].wordId) {
        setTimeout(() => {
          playCorrect();
          setCards(prev => {
            const next = [...prev];
            next[firstIdx] = { ...next[firstIdx], isMatched: true };
            next[secondIdx] = { ...next[secondIdx], isMatched: true };
            return next;
          });
          setFlippedIndices([]);
          setMatches(m => {
            const nextMatches = m + 1;
            if (nextMatches === 8) {
              setIsGameOver(true);
              onGameComplete(vocabGameId, Math.max(0, 100 - (moves + 1 - 8) * 5));
            }
            return nextMatches;
          });
        }, 500);
      } else {
        // MISMATCH HIDE DELAY: Fixed to 1.2s for optimal gameplay sync
        setTimeout(() => {
          playWrong();
          setCards(prev => {
            const next = [...prev];
            next[firstIdx] = { ...next[firstIdx], isFlipped: false };
            next[secondIdx] = { ...next[secondIdx], isFlipped: false };
            return next;
          });
          setFlippedIndices([]);
        }, 1200);
      }
    }
  };

  const handleGenerateImage = async (word: VocabularyWord) => {
    setVisualizingWord(word);
    setGeneratedImage(null);
    setCurrentDefinition(null);
    setIsGenerating(true);
    playPop();
    try {
      const [img, def] = await Promise.all([
        generateVocabImage(word.english),
        getEnglishDefinition(word.english)
      ]);
      setGeneratedImage(img);
      setCurrentDefinition(def);
    } catch (err) {
      console.error("AI Visualization Sync Error:", err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-700 ${view !== 'game' ? 'bg-[#2C1A12]' : 'bg-slate-50'} -m-4 md:-m-8 p-4 md:p-8`}>
      <div className="max-w-7xl mx-auto space-y-12 pb-20">
        <div className="flex bg-black/40 backdrop-blur-xl p-2 rounded-[2.5rem] w-fit mx-auto border border-white/5 shadow-2xl overflow-x-auto max-w-full">
          <button onClick={() => setView('list')} className={`px-8 py-3.5 rounded-[2rem] text-[10px] font-black transition-all flex items-center space-x-2 tracking-widest whitespace-nowrap ${view === 'list' ? 'bg-[#F2E8CF] text-[#3E2723] shadow-lg scale-105' : 'text-amber-100/40 hover:text-amber-100/80'}`}>
            <Archive size={14} /> <span>THE ARCHIVE</span>
          </button>
          <button onClick={() => setView('word_forms')} className={`px-8 py-3.5 rounded-[2rem] text-[10px] font-black transition-all flex items-center space-x-2 tracking-widest whitespace-nowrap ${view === 'word_forms' ? 'bg-[#F2E8CF] text-[#3E2723] shadow-lg scale-105' : 'text-amber-100/40 hover:text-amber-100/80'}`}>
            <ImageIcon size={14} /> <span>WORD FAMILIES</span>
          </button>
          <button onClick={() => setView('visualizer')} className={`px-8 py-3.5 rounded-[2rem] text-[10px] font-black transition-all flex items-center space-x-2 tracking-widest whitespace-nowrap ${view === 'visualizer' ? 'bg-cyan-600 text-white shadow-lg scale-105' : 'text-amber-100/40 hover:text-amber-100/80'}`}>
            <Sparkles size={14} /> <span>AI VISUALIZER</span>
          </button>
          <button onClick={() => setView('game')} className={`px-8 py-3.5 rounded-[2rem] text-[10px] font-black transition-all flex items-center space-x-2 tracking-widest whitespace-nowrap ${view === 'game' ? 'bg-amber-600 text-white shadow-lg scale-105' : 'text-amber-100/40 hover:text-amber-100/80'}`}>
            <Brain size={14} /> <span>MEMORY MATCH</span>
          </button>
          <button onClick={() => setView('escape')} className={`px-8 py-3.5 rounded-[2rem] text-[10px] font-black transition-all flex items-center space-x-2 tracking-widest whitespace-nowrap ${view === 'escape' ? 'bg-red-800 text-white shadow-lg scale-105' : 'text-amber-100/40 hover:text-amber-100/80'}`}>
            <Library size={14} /> <span>FORBIDDEN LIBRARY</span>
          </button>
        </div>

        {view === 'list' && (
          <div className="animate-fadeIn space-y-12">
            <div className="text-center space-y-2">
              <h2 className="text-5xl font-black text-amber-500 uppercase tracking-tighter drop-shadow-lg italic">WORD LIST</h2>
              <p className="text-amber-200/30 text-[10px] font-black uppercase tracking-[0.6em]">Academic Collection • {unitPrefix.toUpperCase()}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {vocabData.map((word) => {
                const isExpanded = expandedId === word.id;
                return (
                  <div key={word.id} onClick={() => handleCardInteraction(word)} className={`group relative bg-[#F2E8CF] rounded-3xl p-8 shadow-2xl shadow-black/40 border-2 transition-all duration-500 cursor-pointer ${isExpanded ? 'scale-[1.04] border-amber-600 shadow-amber-900/50' : 'border-transparent hover:-translate-y-2 hover:border-amber-600/30'}`}>
                    <div className="absolute top-6 right-6">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm transition-all duration-300 ${isExpanded ? 'bg-amber-700 text-white rotate-12' : 'bg-amber-800/5 text-amber-800/40 group-hover:bg-amber-700/10'}`}>
                        {isSpeaking && isExpanded ? <Loader2 size={16} className="animate-spin" /> : <Volume2 size={16} />}
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="pr-10">
                        <span className="text-[10px] font-black text-amber-900/40 uppercase tracking-widest block mb-1">Vocabulary Item</span>
                        <h3 className="text-3xl font-black text-amber-700 tracking-tighter leading-none">{word.english}</h3>
                      </div>
                      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isExpanded ? 'max-h-[500px] opacity-100 mt-6' : 'max-h-0 opacity-0'}`}>
                        <div className="pt-6 border-t border-amber-900/10 space-y-6">
                          <div className="bg-amber-900/5 p-5 rounded-2xl border border-amber-900/5">
                            <span className="text-[9px] font-black text-amber-900/40 uppercase tracking-widest block mb-1">Meaning & POS</span>
                            <p className="text-xl font-bold text-[#3E2723]">{word.vietnamese}</p>
                          </div>
                          <div className="relative">
                            <span className="text-[9px] font-black text-amber-900/40 uppercase tracking-widest block mb-2" onClick={(e) => { e.stopPropagation(); handleSpeak(word.example); }}>Academic Context (Tap to Listen)</span>
                            <p className="text-sm text-amber-900/80 leading-relaxed font-medium italic pl-4 border-l-2 border-amber-700/30">"{word.example}"</p>
                          </div>
                        </div>
                      </div>
                      {!isExpanded && (
                        <div className="pt-6 flex items-center justify-between opacity-40 group-hover:opacity-100 transition-opacity">
                           <span className="text-[9px] font-black text-amber-900 uppercase tracking-[0.2em]">Unlock details</span>
                           <ChevronDown size={14} className="animate-bounce" />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {view === 'visualizer' && (
          <div className="animate-fadeIn space-y-12">
            <div className="text-center space-y-4">
              <h2 className="text-5xl font-black text-cyan-500 uppercase tracking-tighter drop-shadow-lg italic">AI VISUALIZER</h2>
              <p className="text-cyan-200/40 text-[10px] font-black uppercase tracking-[0.6em]">Academic Visualization Lab • Web Compatible</p>
            </div>
            
            <div className="flex flex-col lg:flex-row gap-8 items-start">
               <div className="lg:w-1/3 w-full bg-black/40 p-6 rounded-[2rem] border border-white/10 space-y-4 max-h-[600px] overflow-y-auto custom-scrollbar shadow-2xl">
                  <p className="text-[9px] font-black text-white/40 uppercase tracking-widest px-2 mb-2">Academic Vocabulary List</p>
                  {vocabData.map(word => (
                    <button 
                      key={word.id} 
                      onClick={() => handleGenerateImage(word)}
                      disabled={isGenerating}
                      className={`w-full p-4 rounded-2xl text-left transition-all border flex items-center justify-between group ${visualizingWord?.id === word.id ? 'bg-cyan-600 border-cyan-400 text-white shadow-lg shadow-cyan-900/40' : 'bg-white/5 border-white/5 text-slate-400 hover:border-white/20'}`}
                    >
                      <div>
                        <p className="text-sm font-black tracking-tight uppercase">{word.english}</p>
                      </div>
                      <Sparkles size={14} className={`transition-opacity ${visualizingWord?.id === word.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                    </button>
                  ))}
               </div>

               <div className="lg:w-2/3 w-full bg-white/5 rounded-[3rem] border border-white/10 p-8 flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden shadow-inner">
                  {isGenerating ? (
                    <div className="flex flex-col items-center space-y-8 animate-pulse">
                      <div className="w-64 h-64 bg-white/5 rounded-3xl flex items-center justify-center border border-dashed border-white/10">
                        <Loader2 className="animate-spin text-cyan-400" size={48} />
                      </div>
                      <div className="text-center space-y-3">
                        <p className="text-xl font-black italic text-cyan-400">Gemini is rendering "{visualizingWord?.english}"...</p>
                        <div className="w-48 h-2 bg-white/5 rounded-full mx-auto overflow-hidden">
                          <div className="h-full bg-cyan-500 w-1/3 animate-progress"></div>
                        </div>
                      </div>
                    </div>
                  ) : generatedImage ? (
                    <div className="space-y-10 animate-fadeIn w-full flex flex-col items-center max-w-2xl">
                       <div className="relative group w-full aspect-square max-w-md">
                         <img 
                           src={generatedImage} 
                           alt={visualizingWord?.english} 
                           className="w-full h-full rounded-[3rem] shadow-2xl border-4 border-cyan-400/20 object-cover"
                           onLoad={() => console.log('Image rendered successfully')}
                           onError={(e) => {
                             console.error('Image load error');
                             setGeneratedImage(null);
                           }}
                         />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-[3rem] flex items-end p-8">
                            <button onClick={() => handleSpeak(visualizingWord?.english || "")} className="bg-white/10 backdrop-blur-md p-4 rounded-2xl text-white hover:bg-white/20 transition-all">
                              <Volume2 size={24} />
                            </button>
                         </div>
                       </div>
                       <div className="text-center space-y-6 w-full">
                          <div className="space-y-1">
                            <span className="text-[10px] font-black text-cyan-500 uppercase tracking-[0.4em]">Academic Term</span>
                            <h4 className="text-5xl font-black text-white italic uppercase tracking-tighter">{visualizingWord?.english}</h4>
                          </div>
                          
                          <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 shadow-inner relative overflow-hidden group">
                             <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500"></div>
                             <div className="flex items-start gap-4 text-left">
                                <HelpCircle size={20} className="text-cyan-500 mt-1 shrink-0" />
                                <div className="space-y-3">
                                   <p className="text-[10px] font-black text-cyan-400/60 uppercase tracking-widest">Formal English Definition</p>
                                   <p className="text-lg text-slate-200 font-medium leading-relaxed italic">
                                     "{currentDefinition || 'Analyzing definition...'}"
                                   </p>
                                   <p className="text-sm text-slate-500 leading-relaxed font-normal" onClick={() => handleSpeak(visualizingWord?.example || "")}>
                                     <span className="font-black text-cyan-800 uppercase text-[9px] mr-2">Usage:</span>
                                     "{visualizingWord?.example}"
                                   </p>
                                </div>
                             </div>
                          </div>
                       </div>
                    </div>
                  ) : (
                    <div className="text-center space-y-6 max-w-sm">
                       <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto border-2 border-dashed border-white/10">
                          <ImageIcon size={40} className="text-slate-700" />
                       </div>
                       <div className="space-y-2">
                         <p className="text-base font-black text-slate-500 uppercase tracking-widest italic">Visualization Lab</p>
                         <p className="text-sm text-slate-600 font-medium leading-relaxed">Select a word from the left to generate an AI-powered visual anchor and English definition.</p>
                       </div>
                    </div>
                  )}
               </div>
            </div>
          </div>
        )}

        {view === 'word_forms' && <WordFormsView data={wordFormsData} />}
        
        {view === 'game' && (
          <div className="animate-fadeIn space-y-10">
            <div className="flex justify-between items-center bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100">
              <div className="flex items-center space-x-12">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Total Moves</p>
                  <p className="text-4xl font-black text-amber-600">{moves}</p>
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Timer</p>
                  <p className="text-4xl font-black text-slate-800">{time}s</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {cards.map((card, index) => (
                <div key={card.id} onClick={() => handleMemoryClick(index)} className={`aspect-[5/4] perspective-1000 ${isGameOver ? 'cursor-default' : 'cursor-pointer active:scale-95 transition-transform'}`}>
                  {/* CSS_3D_Flip_Secure: Initial state is FACE_DOWN_MANDATORY. content-preview is disabled by hiding DOM content when not active */}
                  <div className={`relative w-full h-full duration-500 transform-style-preserve-3d transition-transform ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}`}>
                    {/* BACK SIDE (Face-Down) - Mandatory Initial View */}
                    <div className="absolute inset-0 backface-hidden bg-amber-600 rounded-[2rem] flex flex-col items-center justify-center border-4 border-white shadow-xl z-20">
                       <Brain size={48} className="text-white/20 mb-2" />
                       <div className="w-12 h-1 bg-white/10 rounded-full"></div>
                    </div>
                    {/* FRONT SIDE (Content) - Only visible on flip/match */}
                    <div className={`absolute inset-0 backface-hidden rotate-y-180 bg-white rounded-[2rem] flex items-center justify-center p-6 text-center border-2 z-10 ${card.isMatched ? 'border-green-500 bg-green-50 shadow-[0_0_20px_rgba(34,197,94,0.2)]' : 'border-amber-100 shadow-inner'}`}>
                      {/* Secure Content Strategy: Content only rendered if active or matched to prevent pre-load leak */}
                      {(card.isFlipped || card.isMatched) && (
                        <p className={`font-black text-sm leading-tight uppercase ${card.isMatched ? 'text-green-700' : 'text-slate-800'}`}>
                          {card.content}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'escape' && <VocabularyEscapeRoom unitId={unitPrefix} onComplete={(score) => onGameComplete(escapeRoomId, score)} onReturn={onReturn} />}
      </div>

      {isGameOver && view === 'game' && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl z-[100] flex items-center justify-center p-4">
          <div className="bg-white rounded-[3rem] p-12 max-w-md w-full text-center shadow-2xl animate-bounceIn">
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 text-4xl"><Sparkles size={48} /></div>
            <h2 className="text-3xl font-black text-slate-800 mb-2">Memory Master!</h2>
            <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100 mb-10">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Proficiency Score</p>
               <p className="text-5xl font-black text-amber-600">{Math.max(0, 100 - (moves - 8) * 5)}%</p>
            </div>
            <div className="flex flex-col gap-4">
              <button onClick={initGame} className="w-full bg-amber-600 text-white py-5 rounded-2xl font-black shadow-lg hover:bg-amber-500 transition-all flex items-center justify-center">
                <RotateCcw size={16} className="mr-3" /> Try Again
              </button>
              <button onClick={() => setView('visualizer')} className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black shadow-lg hover:bg-black transition-all flex items-center justify-center">
                AI Visualizer <ChevronRight size={16} className="ml-3" />
              </button>
            </div>
          </div>
        </div>
      )}
      
      <style>{`
        @keyframes progress {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
        .animate-progress {
          animation: progress 2s infinite linear;
        }
      `}</style>
    </div>
  );
};

export default VocabularyModule;

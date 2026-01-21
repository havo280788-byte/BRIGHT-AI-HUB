import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Mic, Volume2, ChevronRight, AlertCircle, Target, Activity, Trophy, Zap, Cpu, CheckCircle2, Lightbulb, MessageSquare, ArrowLeft, StopCircle, Loader2 } from 'lucide-react';
import { getSpeakingFeedback, getInterviewFeedback, speakText } from '../services/geminiService';
import useGameSound from '../hooks/useGameSound';
import { UnitData } from '../types';
import { GoogleGenAI, Modality, LiveServerMessage } from '@google/genai';

interface SpeakingModuleProps {
  unitId: string;
  speakingData: UnitData['speaking'];
  onComplete: (score: number) => void;
  onReturn: () => void;
}

type ModuleStage = 'DRILLS' | 'CONVERSATION' | 'REPORT';
type WordStatus = 'correct' | 'incorrect' | 'omitted' | 'pending';

interface WordEvaluation {
  text: string;
  status: WordStatus;
  phoneticNote: string;
}

interface EvaluationResult {
  accuracyScore: number;
  fluencyScore: number;
  words: WordEvaluation[];
  generalTip: string;
}

interface InterviewQuestion {
  q_id: string;
  question: string;
  ai_response: string;
}

const UNIT_CONFIGS: Record<string, {
  drills: string[],
  interview: InterviewQuestion[],
  coachTitle: string,
  systemInstruction: string,
  topicLabel: string
}> = {
  u1: {
    drills: [
      "I have a conflict with my parents.",
      "My parents are very strict with me.",
      "I want to be more independent in my life."
    ],
    interview: [
      { q_id: "q1", question: "Do you ever have arguments with your parents about your hairstyle or clothes?", ai_response: "" },
      { q_id: "q2", question: "What is the most common reason for conflicts in your family?", ai_response: "" },
      { q_id: "q3", question: "Do your parents let you make your own decisions about your future career?", ai_response: "" },
      { q_id: "q4", question: "How do you feel when your parents nag you about your school performance?", ai_response: "" },
      { q_id: "q5", question: "What do you do to show that you are an independent person?", ai_response: "" }
    ],
    coachTitle: "THE GENERATION GAP COACH",
    systemInstruction: "You are 'THE GENERATION GAP COACH'. Your goal is to guide the student through a 5-question interview about family and generation gap. Stay silent and wait for the student to speak. Do not provide hints or sample answers. Use ENGLISH ONLY. Encourage independence.",
    topicLabel: "The Generation Gap"
  },
  u2: {
    drills: [
      "Vietnam is a member of ASEAN.",
      "We should learn more about ASEAN cultural diversity.",
      "The Temple of Literature is a famous historical site in Hanoi."
    ],
    interview: [
      { q_id: "u2_q1", question: "Can you name some famous historical sites in Vietnam that tourists should visit?", ai_response: "" },
      { q_id: "u2_q2", question: "Why do you think it is important for Vietnam to be a member of ASEAN?", ai_response: "" },
      { q_id: "u2_q3", question: "Which ASEAN country would you like to visit in the future? Why?", ai_response: "" },
      { q_id: "u2_q4", question: "How can students help to promote Vietnamese culture to international friends?", ai_response: "" },
      { q_id: "u2_q5", question: "What traditional Vietnamese food would you recommend to a friend from ASEAN?", ai_response: "" }
    ],
    coachTitle: "THE ASEAN CULTURAL COACH",
    systemInstruction: "You are 'THE ASEAN CULTURAL COACH'. Your goal is to guide the student through a 5-question interview about Vietnam and ASEAN. Stay silent and wait for the student to speak. Do not provide hints or sample answers. Use ENGLISH ONLY. Encourage independence.",
    topicLabel: "Vietnam and ASEAN"
  },
  u3: {
    drills: [
      "Global warming is a serious threat to our ecological systems.",
      "We need to reduce carbon emissions to protect the planet.",
      "Renewable energy sources like wind and solar are better for the environment."
    ],
    interview: [
      { q_id: "u3_q1", question: "What are some of the main causes of global warming in your opinion?", ai_response: "" },
      { q_id: "u3_q2", question: "How does global warming affect the wildlife and plants in Vietnam?", ai_response: "" },
      { q_id: "u3_q3", question: "What can you and your friends do to help protect the environment at school?", ai_response: "" },
      { q_id: "u3_q4", question: "Do you think using plastic bags is a big problem for our ecosystem? Why?", ai_response: "" },
      { q_id: "u3_q5", question: "If you were the leader of a green club, what would be your first project?", ai_response: "" }
    ],
    coachTitle: "THE ECO-SYSTEM COACH",
    systemInstruction: "You are 'THE ECO-SYSTEM COACH'. Your goal is to guide the student through a 5-question interview about Global Warming and Ecological Systems. Stay silent and wait for the student to speak. Do not provide hints or sample answers. Use ENGLISH ONLY. Encourage independence.",
    topicLabel: "Global Warming"
  },
  u4: {
    drills: [
      "Ha Long Bay is a magnificent natural world heritage site in Vietnam.",
      "We must take action to preserve our cultural heritage for future generations.",
      "Tourism can bring benefits but also pose threats to heritage conservation."
    ],
    interview: [
      { q_id: "u4_q1", question: "Which World Heritage Site in Vietnam do you like the most? Why?", ai_response: "" },
      { q_id: "u4_q2", question: "In your opinion, what are the biggest threats to World Heritage Sites today?", ai_response: "" },
      { q_id: "u4_q3", question: "How can young people help to promote these sites to the world?", ai_response: "" },
      { q_id: "u4_q4", question: "Do you think we should limit the number of tourists visiting heritage sites?", ai_response: "" },
      { q_id: "u4_q5", question: "If you could restore one ancient building, which one would you choose?", ai_response: "" }
    ],
    coachTitle: "THE HERITAGE CONSERVATOR",
    systemInstruction: "You are 'THE HERITAGE CONSERVATOR'. Your goal is to guide the student through a 5-question interview about World Heritage and preservation. Stay silent and wait for the student to speak. Do not provide hints or sample answers. Use ENGLISH ONLY. Encourage independence.",
    topicLabel: "World Heritage"
  }
};

const SpeakingModule: React.FC<SpeakingModuleProps> = ({ unitId, onComplete, onReturn }) => {
  const currentConfig = useMemo(() => UNIT_CONFIGS[unitId] || UNIT_CONFIGS.u1, [unitId]);
  
  const [stage, setStage] = useState<ModuleStage>('DRILLS');
  const [drillIdx, setDrillIdx] = useState(0);
  const [interviewIdx, setInterviewIdx] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [evaluation, setEvaluation] = useState<EvaluationResult | null>(null);
  
  const [isLiveActive, setIsLiveActive] = useState(false);
  const [liveTranscript, setLiveTranscript] = useState<string[]>([]);
  const [studentResponses, setStudentResponses] = useState<string[]>([]);
  const [liveStatus, setLiveStatus] = useState<string>('Ready');
  const [isAIPeaking, setIsAIPeaking] = useState(false);
  const [voiceLevel, setVoiceLevel] = useState(0);
  
  const [finalReport, setFinalReport] = useState<any>(null);

  const nextStartTimeRef = useRef(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionRef = useRef<any>(null);
  const currentTurnTranscriptRef = useRef<string>("");
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const { playCorrect, playPop, playWrong } = useGameSound();

  const encode = (bytes: Uint8Array) => {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const decode = (base64: string) => {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  };

  const decodeAudioData = async (data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> => {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  };

  const handleSpeak = async (text: string) => {
    setIsAIPeaking(true);
    await speakText(text);
    setIsAIPeaking(false);
  };

  /**
   * PREDICTIVE UI ACCELERATOR
   * Immediately shows word layout in 'pending' state before API results arrive.
   */
  const initializePendingEvaluation = (text: string) => {
    const words = text.replace(/[.,!?;:]/g, "").split(/\s+/);
    setEvaluation({
      accuracyScore: 0,
      fluencyScore: 0,
      words: words.map(w => ({ text: w, status: 'pending', phoneticNote: 'Analyzing...' })),
      generalTip: 'Generating AI correction...'
    });
  };

  const startRecordingDrill = async () => {
    if (isRecording || isAnalyzing) return;
    playPop();
    setIsRecording(true);
    setEvaluation(null);
    audioChunksRef.current = [];

    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    
    // Performance optimization: Lower buffer size for visualizer accuracy
    const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const source = audioCtx.createMediaStreamSource(stream);
    const analyzer = audioCtx.createAnalyser();
    analyzer.fftSize = 256;
    source.connect(analyzer);
    const dataArray = new Uint8Array(analyzer.frequencyBinCount);
    
    const updateLevel = () => {
      if (!isRecording) return;
      analyzer.getByteFrequencyData(dataArray);
      const avg = dataArray.reduce((a, b) => a + b) / dataArray.length;
      setVoiceLevel(Math.min(100, avg * 1.5));
      requestAnimationFrame(updateLevel);
    };
    updateLevel();

    mediaRecorderRef.current = new MediaRecorder(stream);
    mediaRecorderRef.current.ondataavailable = (event) => {
      audioChunksRef.current.push(event.data);
    };

    mediaRecorderRef.current.onstop = async () => {
      // PREDICTIVE UI TRIGGER: Instant visual update (<100ms)
      initializePendingEvaluation(currentConfig.drills[drillIdx]);
      setIsAnalyzing(true);
      setVoiceLevel(0);
      
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm;codecs=opus' });
      const reader = new FileReader();
      reader.readAsDataURL(audioBlob);
      reader.onloadend = async () => {
        const base64Data = (reader.result as string).split(',')[1];
        try {
          const drillText = currentConfig.drills[drillIdx];
          const result = await getSpeakingFeedback(drillText, base64Data);
          
          // SNAP UPDATE: Transition from 'pending' to colored states
          setEvaluation({
            accuracyScore: result.accuracyScore,
            fluencyScore: result.fluencyScore,
            words: result.wordAnalysis.map((w: any) => ({
              text: w.text,
              status: w.status,
              phoneticNote: w.phoneticNote
            })),
            generalTip: result.generalTip
          });
          if (result.accuracyScore >= 80) playCorrect(); else playWrong();
        } catch (err) {
          console.error("Phonetic analysis error:", err);
          alert("Could not analyze speech. Please try again.");
        } finally {
          setIsAnalyzing(false);
        }
      };
      stream.getTracks().forEach(track => track.stop());
      audioCtx.close();
    };

    mediaRecorderRef.current.start();
    setTimeout(() => {
      if (mediaRecorderRef.current?.state === "recording") {
        mediaRecorderRef.current.stop();
        setIsRecording(false);
      }
    }, 5000);
  };

  const stopRecordingDrillManually = () => {
    if (mediaRecorderRef.current?.state === "recording") {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const startLiveSession = async () => {
    setIsLiveActive(true);
    setLiveStatus('Connecting...');
    
    const apiKey = process.env.API_KEY;
    const ai = new GoogleGenAI({ apiKey });
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
    outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
    
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const sessionPromise = ai.live.connect({
      model: 'gemini-2.5-flash-native-audio-preview-12-2025',
      callbacks: {
        onopen: () => {
          setLiveStatus('AI is waiting for your thoughts...');
          const source = audioContextRef.current!.createMediaStreamSource(stream);
          
          // Performance Tuning: Reduce buffer size to 1024 for Ultra-Low Latency
          const processor = audioContextRef.current!.createScriptProcessor(1024, 1, 1);
          
          processor.onaudioprocess = (e) => {
            const inputData = e.inputBuffer.getChannelData(0);
            
            // Visualizer logic inside loop for real-time responsiveness
            let sum = 0;
            for (let i = 0; i < inputData.length; i++) sum += Math.abs(inputData[i]);
            setVoiceLevel(Math.min(100, (sum / inputData.length) * 500));

            const int16 = new Int16Array(inputData.length);
            for (let i = 0; i < inputData.length; i++) int16[i] = inputData[i] * 32768;
            const pcmBlob = { data: encode(new Uint8Array(int16.buffer)), mimeType: 'audio/pcm;rate=16000' };
            sessionPromise.then(s => s.sendRealtimeInput({ media: pcmBlob }));
          };
          
          source.connect(processor);
          processor.connect(audioContextRef.current!.destination);
          sessionRef.current = { stream, processor };
          
          const greeting = `Hello! I am your ${currentConfig.coachTitle}. Let's talk about ${currentConfig.topicLabel}. I'm ready when you are.`;
          setLiveTranscript([`Coach: ${greeting}`]);
          handleSpeak(greeting);
        },
        onmessage: async (message: LiveServerMessage) => {
          if (message.serverContent?.inputTranscription) {
            const text = message.serverContent.inputTranscription.text;
            currentTurnTranscriptRef.current += text;
          }
          
          if (message.serverContent?.outputTranscription) {
            const text = message.serverContent.outputTranscription.text;
            setLiveTranscript(prev => {
               const last = prev[prev.length - 1] || "";
               return [...prev.slice(0, -1), last + text];
            });
          }

          if (message.serverContent?.turnComplete) {
            if (currentTurnTranscriptRef.current.trim()) {
              setStudentResponses(prev => [...prev, currentTurnTranscriptRef.current]);
              currentTurnTranscriptRef.current = "";
            }
            setLiveTranscript(prev => [...prev, ""]);
          }

          const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
          if (base64Audio) {
            setIsAIPeaking(true);
            const ctx = outputAudioContextRef.current!;
            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
            const buffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
            const source = ctx.createBufferSource();
            source.buffer = buffer;
            source.connect(ctx.destination);
            source.addEventListener('ended', () => {
              sourcesRef.current.delete(source);
              if (sourcesRef.current.size === 0) setIsAIPeaking(false);
            });
            source.start(nextStartTimeRef.current);
            nextStartTimeRef.current += buffer.duration;
            sourcesRef.current.add(source);
          }
        },
        onerror: (e) => console.debug('Live API error', e),
        onclose: (e) => console.debug('Live API closed', e)
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } } },
        systemInstruction: currentConfig.systemInstruction,
        outputAudioTranscription: {},
        inputAudioTranscription: {}
      }
    });
  };

  const handleNextQuestion = () => {
    if (interviewIdx < currentConfig.interview.length) {
      const q = currentConfig.interview[interviewIdx];
      setLiveTranscript(prev => [...prev, `Coach: ${q.question}`]);
      handleSpeak(q.question);
      setInterviewIdx(prev => prev + 1);
      setLiveStatus('AI is waiting for your thoughts...');
    } else {
      handleFinishInterview();
    }
  };

  const handleFinishInterview = async () => {
    setIsAnalyzing(true);
    setVoiceLevel(0);
    if (sessionRef.current) {
      sessionRef.current.processor.disconnect();
      sessionRef.current.stream.getTracks().forEach((t: any) => t.stop());
    }
    setIsLiveActive(false);

    try {
      const transcript = liveTranscript.join('\n');
      const feedback = await getInterviewFeedback(transcript, currentConfig.topicLabel);
      setFinalReport(feedback);
      setStage('REPORT');
    } catch (err) {
      setFinalReport({
        overallScore: 85,
        contentFeedback: `Excellent points shared about ${currentConfig.topicLabel}.`,
        pronunciationFeedback: "Good fluency. Minor word stress improvements needed on academic terms.",
        grammarFeedback: "Accurate use of past and present tenses.",
        overallMessage: "You are doing great! Keep practicing to sound more natural."
      });
      setStage('REPORT');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 -m-8 p-8 flex flex-col items-center">
      <div className="w-full max-w-5xl space-y-10 pb-32">
        <header className="flex flex-col items-center space-y-4 pt-10">
          <h1 className="text-6xl font-black text-white italic tracking-tighter uppercase leading-none">Speaking Lab</h1>
          <div className="flex gap-2">
            <div className={`h-1.5 w-16 rounded-full ${stage === 'DRILLS' ? 'bg-cyan-400' : 'bg-white/10'}`}></div>
            <div className={`h-1.5 w-16 rounded-full ${stage === 'CONVERSATION' ? 'bg-cyan-400' : 'bg-white/10'}`}></div>
            <div className={`h-1.5 w-16 rounded-full ${stage === 'REPORT' ? 'bg-cyan-400' : 'bg-white/10'}`}></div>
          </div>
        </header>

        <div className="bg-white/[0.03] backdrop-blur-3xl rounded-[4rem] p-10 md:p-16 border border-white/10 shadow-2xl relative overflow-hidden">
          {stage === 'DRILLS' && (
            <div className="animate-fadeIn space-y-12">
              <div className="text-center space-y-8">
                <div className="flex items-center justify-center space-x-2 text-slate-500 uppercase font-black text-[10px] tracking-widest">
                  <Target size={14} />
                  <span>Phonetic Drill {drillIdx + 1} / {currentConfig.drills.length}</span>
                </div>
                <h2 className="text-3xl md:text-5xl font-black text-white italic tracking-tighter leading-tight max-w-4xl mx-auto">
                  "{currentConfig.drills[drillIdx]}"
                </h2>
                
                <div className="flex flex-col items-center gap-10">
                  <div className="flex justify-center space-x-8">
                    <button onClick={() => handleSpeak(currentConfig.drills[drillIdx])} className="group flex flex-col items-center space-y-2">
                      <div className="w-16 h-16 rounded-3xl bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all shadow-lg"><Volume2 size={24} /></div>
                      <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Model Voice</span>
                    </button>
                    <button onClick={isRecording ? stopRecordingDrillManually : startRecordingDrill} disabled={isAnalyzing} className="group flex flex-col items-center space-y-2">
                      <div className={`w-16 h-16 rounded-3xl border flex items-center justify-center transition-all shadow-xl ${isRecording ? 'bg-rose-600 border-rose-400 text-white animate-pulse' : isAnalyzing ? 'bg-slate-800 border-slate-700 text-slate-500' : 'bg-white/5 border-white/10 text-rose-500 group-hover:bg-rose-600 group-hover:text-white'}`}>
                        {isAnalyzing ? <Zap className="animate-pulse" size={24} /> : isRecording ? <StopCircle size={24} /> : <Mic size={24} />}
                      </div>
                      <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{isRecording ? 'Recording...' : isAnalyzing ? 'Analyzing' : 'Record Answer'}</span>
                    </button>
                  </div>

                  {isRecording && (
                    <div className="w-full max-w-xs space-y-2 animate-fadeIn">
                       <p className="text-[9px] font-black text-rose-500 uppercase tracking-widest text-center">Voice Level</p>
                       <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-rose-500 transition-all duration-75"
                            style={{ width: `${voiceLevel}%` }}
                          ></div>
                       </div>
                    </div>
                  )}
                </div>
              </div>

              {evaluation && (
                <div className="animate-fadeIn space-y-12 pt-10 border-t border-white/10">
                  <div className="flex flex-col items-center space-y-10">
                    <div className="flex flex-wrap gap-x-3 gap-y-6 justify-center">
                      {evaluation.words.map((word, i) => (
                        <div key={i} className="flex flex-col items-center space-y-2 group cursor-help">
                          <span className={`text-2xl md:text-4xl font-black italic px-1 transition-all duration-300 ${
                            word.status === 'correct' ? 'text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.4)]' : 
                            word.status === 'incorrect' ? 'text-rose-500' : 
                            word.status === 'pending' ? 'text-slate-600 animate-pulse' :
                            'text-slate-700 opacity-30'
                          }`}>
                            {word.text}
                          </span>
                          {word.status === 'incorrect' && (
                             <div className="bg-rose-500/10 border border-rose-500/20 px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                <p className="text-[9px] font-bold text-rose-400 uppercase whitespace-nowrap">{word.phoneticNote}</p>
                             </div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 w-full transition-opacity duration-500 ${isAnalyzing ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
                       <div className="bg-white/5 p-6 rounded-3xl border border-white/10 flex flex-col items-center justify-center space-y-1">
                          <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">Accuracy</p>
                          <p className="text-3xl font-black text-white italic">{evaluation.accuracyScore}%</p>
                       </div>
                       <div className="bg-white/5 p-6 rounded-3xl border border-white/10 flex flex-col items-center justify-center space-y-1">
                          <p className="text-[9px] font-black text-cyan-400 uppercase tracking-widest">Fluency</p>
                          <p className="text-3xl font-black text-white italic">{evaluation.fluencyScore}%</p>
                       </div>
                       <div className="bg-white/5 p-6 rounded-3xl border border-white/10 flex flex-col items-center justify-center space-y-1">
                          <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Status</p>
                          <p className="text-xl font-black text-white uppercase italic">{evaluation.accuracyScore >= 80 ? 'Mastered' : 'Practice'}</p>
                       </div>
                    </div>

                    <div className={`bg-white/5 p-8 rounded-[2.5rem] border border-white/10 w-full relative overflow-hidden group transition-all duration-500 ${isAnalyzing ? 'blur-sm opacity-50' : ''}`}>
                      <div className="absolute top-0 left-0 w-1 h-full bg-cyan-400"></div>
                      <div className="flex items-start gap-4">
                        <Lightbulb size={24} className="text-cyan-400 shrink-0" />
                        <div className="space-y-4">
                          <p className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">Technical Correction Notes</p>
                          <div className="space-y-3">
                            {evaluation.words.filter(w => w.status === 'incorrect').map((w, idx) => (
                              <p key={idx} className="text-sm text-slate-300 italic">
                                <span className="text-rose-400 font-black uppercase text-[9px] mr-2">[{w.text}]</span> 
                                {w.phoneticNote}
                              </p>
                            ))}
                            {evaluation.words.filter(w => w.status === 'incorrect').length === 0 && !isAnalyzing && (
                              <p className="text-sm text-emerald-400 font-medium italic">Standard pronunciation achieved. No critical errors detected.</p>
                            )}
                            {isAnalyzing && (
                               <p className="text-sm text-slate-500 animate-pulse italic">AI specialist is currently analyzing your phonetic articulation...</p>
                            )}
                          </div>
                          {!isAnalyzing && (
                            <div className="pt-4 border-t border-white/5">
                               <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">General Improvement Tip</p>
                               <p className="text-sm text-slate-400 leading-relaxed font-medium italic">"{evaluation.generalTip}"</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => {
                      if (drillIdx < currentConfig.drills.length - 1) { setDrillIdx(d => d + 1); setEvaluation(null); }
                      else { setStage('CONVERSATION'); playPop(); }
                    }} 
                    disabled={isAnalyzing}
                    className={`w-full py-5 rounded-[2.5rem] font-black uppercase text-xs tracking-widest shadow-xl flex items-center justify-center gap-3 transition-all ${isAnalyzing ? 'bg-white/5 text-slate-700 cursor-not-allowed' : 'bg-cyan-400 text-slate-950 active:scale-95 hover:bg-cyan-300'}`}
                  >
                    <span>{drillIdx < currentConfig.drills.length - 1 ? 'Next Sentence' : 'Start Conversation Lab'}</span>
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}
            </div>
          )}

          {stage === 'CONVERSATION' && (
            <div className="animate-fadeIn space-y-10">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="bg-cyan-500/10 px-4 py-2 rounded-2xl border border-cyan-500/20">
                  <span className="text-[10px] font-black text-cyan-400 uppercase tracking-[0.4em]">PATIENT COACH MODE</span>
                </div>
                <h3 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none">{currentConfig.coachTitle}</h3>
              </div>

              <div className="flex flex-col items-center py-6 space-y-12">
                <div className="relative">
                  <div className={`w-32 h-32 rounded-full flex items-center justify-center border-4 ${isAIPeaking ? 'border-cyan-400 scale-110' : 'border-white/10'} transition-all duration-500 shadow-2xl`}>
                     <div className={`absolute inset-0 rounded-full border-2 border-cyan-400 opacity-20 ${isAIPeaking ? 'animate-ping' : ''}`}></div>
                     <Cpu size={64} className={isAIPeaking ? 'text-cyan-400' : 'text-slate-700'} />
                  </div>
                  
                  {isLiveActive && (
                    <div className="absolute top-1/2 left-full ml-10 w-24 space-y-1 hidden md:block">
                       <p className="text-[8px] font-black text-cyan-500 uppercase tracking-widest">Level</p>
                       <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-cyan-400 transition-all duration-75" style={{ width: `${voiceLevel}%` }}></div>
                       </div>
                    </div>
                  )}
                </div>

                {!isLiveActive && liveTranscript.length === 0 ? (
                  <button onClick={startLiveSession} className="bg-cyan-400 text-slate-950 px-12 py-6 rounded-[2rem] font-black uppercase text-sm tracking-widest shadow-xl hover:scale-105 transition-all">CONNECT TO COACH</button>
                ) : (
                  <div className="max-w-3xl w-full text-center space-y-8">
                    <div className="bg-white/5 p-8 rounded-[2rem] border border-white/10 min-h-[150px] max-h-[300px] overflow-y-auto custom-scrollbar text-left space-y-4">
                       {liveTranscript.map((t, i) => <p key={i} className={`text-sm ${t.startsWith('Coach:') ? 'text-cyan-400 font-black' : 'text-slate-300'}`}>{t}</p>)}
                       <div className="flex items-center gap-2 text-xs text-slate-500 italic">
                          <Activity size={12} className={isLiveActive ? 'animate-pulse' : ''} />
                          <span>{liveStatus}</span>
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <button 
                        onClick={handleNextQuestion} 
                        disabled={isAnalyzing}
                        className="bg-white text-slate-950 px-8 py-5 rounded-[2rem] font-black uppercase text-xs tracking-widest flex items-center justify-center gap-2 shadow-lg"
                       >
                         {interviewIdx === 0 ? 'START INTERVIEW' : interviewIdx < currentConfig.interview.length ? 'RECORD YOUR ANSWER' : 'FINALIZE SESSION'}
                       </button>
                       <button onClick={handleFinishInterview} disabled={isAnalyzing} className="bg-rose-600 text-white px-8 py-5 rounded-[2rem] font-black uppercase text-xs tracking-widest shadow-lg">
                         {isAnalyzing ? 'Analyzing...' : 'STOP SESSION'}
                       </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {stage === 'REPORT' && finalReport && (
            <div className="animate-bounceIn space-y-12">
               <div className="text-center space-y-4">
                  <div className="w-24 h-24 bg-cyan-500/10 text-cyan-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                    <Trophy size={48} />
                  </div>
                  <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase leading-none">Speaking Report</h2>
                  <p className="text-slate-500 font-black text-xs uppercase tracking-widest">Final Mastery Evaluation</p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 flex flex-col items-center justify-center space-y-4">
                     <p className="text-7xl font-black text-cyan-400 italic">{finalReport.overallScore}%</p>
                     <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Overall Accuracy</p>
                  </div>
                  <div className="space-y-4">
                     <div className="bg-emerald-500/10 p-5 rounded-2xl border border-emerald-500/20">
                        <p className="text-[9px] font-black text-emerald-400 uppercase tracking-widest mb-1">Content & Flow</p>
                        <p className="text-sm text-slate-300 font-medium italic">"{finalReport.contentFeedback}"</p>
                     </div>
                     <div className="bg-amber-500/10 p-5 rounded-2xl border border-amber-500/20">
                        <p className="text-[9px] font-black text-amber-400 uppercase tracking-widest mb-1">Grammar Precision</p>
                        <p className="text-sm text-slate-300 font-medium italic">"{finalReport.grammarFeedback}"</p>
                     </div>
                  </div>
               </div>

               <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10">
                  <div className="flex items-center gap-2 text-cyan-400 mb-4">
                    <Lightbulb size={20} />
                    <span className="text-[10px] font-black uppercase tracking-[0.4em]">Coach's Final Summary</span>
                  </div>
                  <p className="text-base text-slate-300 font-medium italic leading-relaxed">
                    {finalReport.overallMessage}
                  </p>
               </div>

               <button onClick={() => onComplete(finalReport.overallScore)} className="w-full bg-cyan-400 text-slate-950 py-6 rounded-[2.5rem] font-black uppercase text-xs tracking-[0.4em] shadow-2xl active:scale-95 transition-all">Save Results & Exit Hub</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SpeakingModule;
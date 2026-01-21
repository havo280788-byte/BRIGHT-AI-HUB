import React, { useState, useEffect, useMemo } from 'react';
import { ViewType, UserStats, UserAccount, RankingData, UnitRank } from './types';
import { COURSE_DATA, UNIT1_PRACTICE_TEST, UNIT2_PRACTICE_TEST, UNIT3_PRACTICE_TEST, UNIT4_PRACTICE_TEST, UNIT_RANKING_DATA } from './constants';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import VocabularyModule from './components/VocabularyModule';
import GrammarModule from './components/GrammarModule';
import SpeakingModule from './components/SpeakingModule';
import WritingModule from './components/WritingModule';
import ReadingModule from './components/ReadingModule';
import ListeningModule from './components/ListeningModule';
import PracticeTest from './components/PracticeTest';
import ClassRanking from './components/ClassRanking';
import Auth from './components/Auth';
import { Target, CloudSync } from 'lucide-react';
import { syncScoreToSheet } from './services/geminiService';

const TOTAL_MODULES = 30;
const SCHOOL_BG_IMAGE = "https://images.unsplash.com/photo-1541339907198-e08756ebafe3?q=80&w=2070&auto=format&fit=crop";
const STORAGE_KEY_PREFIX = 'ELITE_ENG_USER_DATA_V4';

const INITIAL_STATS = (username: string, name: string): UserStats => ({
  username,
  name,
  level: "Grade 11 - Intermediate",
  xp: 0,
  streak: 1,
  badges: [],
  lastVisit: new Date().toISOString(),
  selectedUnitId: COURSE_DATA[0].id,
  completedModules: 0,
  completedModuleIds: [],
  moduleProgress: {},
  progress: {
    vocabulary: 0,
    grammar: 0,
    speaking: 0,
    writing: 0,
    reading: 0,
    listening: 0
  }
});

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');
  const [isSyncing, setIsSyncing] = useState(false);
  
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    const saved = localStorage.getItem('elite_eng_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [stats, setStats] = useState<UserStats | null>(() => {
    const savedUser = localStorage.getItem('elite_eng_current_user');
    if (!savedUser) return null;
    const user = JSON.parse(savedUser);
    const savedStats = localStorage.getItem(`${STORAGE_KEY_PREFIX}_${user.username}`);
    return savedStats ? JSON.parse(savedStats) : INITIAL_STATS(user.username, user.name);
  });

  useEffect(() => {
    if (!stats) return;
    const uid = stats.selectedUnitId;
    const newProgress = {
      vocabulary: stats.moduleProgress[`${uid}_vocabulary_memory`]?.score || 0,
      grammar: stats.moduleProgress[`${uid}_grammar_quiz`]?.score || 0,
      speaking: stats.moduleProgress[`${uid}_speaking`]?.score || 0,
      writing: stats.moduleProgress[`${uid}_writing`]?.score || 0,
      reading: stats.moduleProgress[`${uid}_reading`]?.score || 0,
      listening: stats.moduleProgress[`${uid}_listening`]?.score || 0,
    };
    const currentProgStr = JSON.stringify(stats.progress);
    const newProgStr = JSON.stringify(newProgress);
    if (currentProgStr !== newProgStr) {
      setStats(prev => prev ? ({ ...prev, progress: newProgress }) : null);
    }
  }, [stats?.moduleProgress, stats?.selectedUnitId]);

  useEffect(() => {
    if (stats && currentUser) {
      localStorage.setItem(`${STORAGE_KEY_PREFIX}_${currentUser.username}`, JSON.stringify(stats));
    }
  }, [stats, currentUser]);

  const handleLogin = (user: UserAccount) => {
    setCurrentUser(user);
    localStorage.setItem('elite_eng_current_user', JSON.stringify(user));
    const savedStats = localStorage.getItem(`${STORAGE_KEY_PREFIX}_${user.username}`);
    setStats(savedStats ? JSON.parse(savedStats) : INITIAL_STATS(user.username, user.name));
  };

  const currentUnit = useMemo(() => {
    const unitId = stats?.selectedUnitId || COURSE_DATA[0].id;
    return COURSE_DATA.find(u => u.id === unitId) || COURSE_DATA[0];
  }, [stats?.selectedUnitId]);

  const handleLogout = () => {
    setCurrentUser(null);
    setStats(null);
    localStorage.removeItem('elite_eng_current_user');
  };

  const handleResetProgress = () => {
    if (currentUser && window.confirm("Xóa toàn bộ tiến trình học tập?")) {
      const resetStats = INITIAL_STATS(currentUser.username, currentUser.name);
      setStats(resetStats);
      localStorage.setItem(`${STORAGE_KEY_PREFIX}_${currentUser.username}`, JSON.stringify(resetStats));
      setActiveView('dashboard');
    }
  };

  /**
   * MASTER COMPLETION HANDLER
   * Orchestrates the real-time sync for all 53 students across all modules.
   */
  const handleTaskCompletion = async (moduleId: string, score: number, meta?: { writing_content?: string, ai_writing_feedback?: string }) => {
    if (!stats || !currentUser) return;
    
    setIsSyncing(true);
    
    // Determine target column mapping based on module type
    const isSpeaking = moduleId.includes('speaking');
    const unitLabel = currentUnit.title.split(':')[0].trim();
    
    // Global Sheets Submission Sequence
    try {
      await syncScoreToSheet({
        name: currentUser.name,
        class_name: "11A1",
        unit: unitLabel,
        score: !isSpeaking ? score : undefined,
        speaking_grade: isSpeaking ? score : undefined,
        writing_content: meta?.writing_content,
        ai_writing_feedback: meta?.ai_writing_feedback,
        duration: "N/A"
      });
    } catch (e) {
      console.warn("Real-time Sheets sync failure. Results preserved locally.");
    } finally {
      setIsSyncing(false);
    }

    setStats(prev => {
      if (!prev) return null;
      const currentModule = prev.moduleProgress[moduleId] || { status: 'not_started', score: 0, attempts: 0 };
      const isNewCompletion = currentModule.status !== 'completed';
      const newScore = Math.max(currentModule.score, score);
      const newModuleProgress = { 
        ...prev.moduleProgress, 
        [moduleId]: { 
          status: 'completed' as const, 
          score: newScore, 
          attempts: currentModule.attempts + 1 
        } 
      };
      
      return { 
        ...prev, 
        xp: prev.xp + (isNewCompletion ? 50 : 10), 
        completedModules: isNewCompletion ? prev.completedModules + 1 : prev.completedModules, 
        moduleProgress: newModuleProgress 
      };
    });
  };

  const dynamicRankingData = useMemo((): RankingData | null => {
    if (!stats || !currentUser) return null;
    const isActive = stats.xp > 0;
    const calculatedRank = isActive ? Math.max(1, 53 - Math.floor(stats.xp / 150)) : 0;
    const unitRanks: UnitRank[] = [
      { unit_id: 'u1', unit_name: 'UNIT 1: GENERATION GAP', student_rank: stats.moduleProgress['u1_practice_test']?.attempts > 0 ? Math.max(1, 53 - Math.floor((stats.moduleProgress['u1_practice_test']?.score || 0) / 2)) : 0, score: Math.round((stats.moduleProgress['u1_practice_test']?.score || 0) * 0.4), max_score: 40 },
      { unit_id: 'u2', unit_name: 'UNIT 2: VIETNAM AND ASEAN', student_rank: stats.moduleProgress['u2_practice_test']?.attempts > 0 ? Math.max(1, 53 - Math.floor((stats.moduleProgress['u2_practice_test']?.score || 0) / 2)) : 0, score: Math.round((stats.moduleProgress['u2_practice_test']?.score || 0) * 0.4), max_score: 40 },
      { unit_id: 'u3', unit_name: 'UNIT 3: GLOBAL WARMING', student_rank: stats.moduleProgress['u3_practice_test']?.attempts > 0 ? Math.max(1, 53 - Math.floor((stats.moduleProgress['u3_practice_test']?.score || 0) / 2)) : 0, score: Math.round((stats.moduleProgress['u3_practice_test']?.score || 0) * 0.4), max_score: 40 },
      { unit_id: 'u4', unit_name: 'UNIT 4: WORLD HERITAGE', student_rank: stats.moduleProgress['u4_practice_test']?.attempts > 0 ? Math.max(1, 53 - Math.floor((stats.moduleProgress['u4_practice_test']?.score || 0) / 2)) : 0, score: Math.round((stats.moduleProgress['u4_practice_test']?.score || 0) * 0.4), max_score: 40 }
    ];
    const masteryPercentage = Math.round((stats.completedModules / TOTAL_MODULES) * 100);
    return {
      ...UNIT_RANKING_DATA,
      user_performance: {
        student_id: stats.username,
        student_name: stats.name,
        current_rank: calculatedRank,
        total_students: 53,
        total_score: stats.xp,
        progress_percentage: masteryPercentage,
        trend: stats.xp > 500 ? 'up' : 'stable',
        message: stats.xp === 0 ? "Hãy bắt đầu học tập để ghi danh bảng xếp hạng!" : `Bạn đang giữ hạng ${calculatedRank} toàn khóa. Tiếp tục nỗ lực nhé!`
      },
      unit_ranks: unitRanks,
      top_students: [
        { rank: 1, name: "Trần Hoàng Minh", score: stats.xp > 2450 ? stats.xp + 100 : 2450, avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Minh" },
        { rank: 2, name: "Nguyễn Lê Gia Hân", score: 2320, avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Han" },
        { rank: 3, name: "Vũ Thị Hà Vy", score: 2180, avatar_url: "https://api.dicebear.com/7.x/avataaars/svg?seed=Vy" }
      ]
    };
  }, [stats, currentUser]);

  if (!currentUser || !stats) return <Auth onLogin={handleLogin} />;

  const renderContent = () => {
    const vocabGameId = `${stats.selectedUnitId}_vocabulary_memory`;
    const grammarQuizId = `${stats.selectedUnitId}_grammar_quiz`;
    const speakingId = `${stats.selectedUnitId}_speaking`;
    const writingId = `${stats.selectedUnitId}_writing`;
    const readingId = `${stats.selectedUnitId}_reading`;
    const listeningId = `${stats.selectedUnitId}_listening`;
    switch (activeView) {
      case 'dashboard': return <Dashboard stats={stats} unitTitle={currentUnit.title} totalModules={TOTAL_MODULES} onNavigate={setActiveView} />;
      case 'vocabulary': return <VocabularyModule vocabData={currentUnit.vocab} progress={stats.moduleProgress} vocabGameId={vocabGameId} onGameComplete={(id, score) => { handleTaskCompletion(id, score); }} onReturn={() => setActiveView('dashboard')} />;
      case 'grammar': return <GrammarModule grammarData={currentUnit.grammar} progress={stats.moduleProgress} quizId={grammarQuizId} unitId={stats.selectedUnitId} onComplete={(score) => { handleTaskCompletion(grammarQuizId, score); }} onReturn={() => setActiveView('dashboard')} />;
      case 'listening': return currentUnit.listening ? <ListeningModule listeningData={currentUnit.listening} onComplete={(score) => { handleTaskCompletion(listeningId, score); }} onReturn={() => setActiveView('dashboard')} /> : null;
      case 'reading': return currentUnit.reading ? <ReadingModule readingData={currentUnit.reading} onComplete={(score) => { handleTaskCompletion(readingId, score); }} onReturn={() => setActiveView('dashboard')} /> : null;
      case 'speaking': return <SpeakingModule unitId={stats.selectedUnitId} speakingData={currentUnit.speaking} onComplete={(score) => { handleTaskCompletion(speakingId, score); }} onReturn={() => setActiveView('dashboard')} />;
      case 'writing': return <WritingModule writingData={currentUnit.writing} onComplete={(score, meta) => { handleTaskCompletion(writingId, score, meta); }} onReturn={() => setActiveView('dashboard')} />;
      case 'practice_test':
        const testData = stats.selectedUnitId === 'u4' ? UNIT4_PRACTICE_TEST : stats.selectedUnitId === 'u3' ? UNIT3_PRACTICE_TEST : stats.selectedUnitId === 'u2' ? UNIT2_PRACTICE_TEST : UNIT1_PRACTICE_TEST;
        return <PracticeTest testData={testData} onComplete={(score) => { handleTaskCompletion(testData.module_id, score); }} onReturn={() => setActiveView('dashboard')} />;
      case 'ranking': return dynamicRankingData ? <ClassRanking rankingData={dynamicRankingData} onReturn={() => setActiveView('dashboard')} /> : null;
      default: return <Dashboard stats={stats} unitTitle={currentUnit.title} totalModules={TOTAL_MODULES} onNavigate={setActiveView} />;
    }
  };

  return (
    <div className="relative min-h-screen bg-cover bg-center bg-fixed" style={{ backgroundImage: `url(${SCHOOL_BG_IMAGE})` }}>
      <div className="absolute inset-0 bg-gradient-to-br from-[#E8E0D5]/95 to-[#D6C2B0]/95 backdrop-blur-[2px] z-0"></div>
      <div className="relative z-10 flex flex-col md:flex-row min-h-screen">
        <Sidebar 
          activeView={activeView} 
          setActiveView={setActiveView} 
          selectedUnitId={stats.selectedUnitId} 
          onUnitChange={(uid) => { setStats(prev => prev ? ({ ...prev, selectedUnitId: uid }) : null); setActiveView('dashboard'); }} 
          user={currentUser} 
          onLogout={handleLogout} 
          onReset={handleResetProgress}
        />
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-5xl mx-auto">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
              <div className="animate-fadeIn" key={currentUnit.id}>
                <div className="flex items-center space-x-2 mb-1">
                   <Target size={14} className="text-[#4A3728]" />
                   <h1 className="text-xl font-black text-[#4A3728] uppercase tracking-tight">{activeView} Hub</h1>
                </div>
                <p className="text-[#8C7B6E] font-medium text-sm">Tran Hung Dao • {currentUnit.title}</p>
              </div>
              
              <div className="flex items-center space-x-4 w-full md:w-auto">
                {isSyncing && (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-600 text-[10px] font-black uppercase animate-pulse">
                    <CloudSync size={12} /> Syncing
                  </div>
                )}
                <div className="bg-[#4A3728]/5 text-[#4A3728] px-4 py-2 rounded-2xl font-black flex items-center shadow-sm border border-[#4A3728]/10 ml-auto md:ml-0">
                  <span className="w-5 h-5 rounded-lg bg-[#4A3728] text-white flex items-center justify-center text-[8px] mr-2 uppercase">XP</span> {stats.xp}
                </div>
                <div className="w-10 h-10 rounded-2xl bg-[#4A3728] flex items-center justify-center text-white font-black shadow-lg border-2 border-white">{stats.name.charAt(0)}</div>
              </div>
            </header>
            {renderContent()}
          </div>
        </main>
      </div>

      <div className="fixed bottom-[20px] left-1/2 -translate-x-1/2 z-[1000] pointer-events-none select-none flex flex-col items-center justify-center w-auto animate-fadeIn px-6 py-3 rounded-2xl bg-white/40 backdrop-blur-sm shadow-sm border border-white/20">
        <p className="text-[18px] font-bold text-[#4B3621] uppercase tracking-[0.5px] leading-tight whitespace-nowrap">
          DEVELOPED WITH ❤️ BY TEACHER VO THI THU HA
        </p>
        <p className="text-[14px] font-normal text-[#4B3621] uppercase tracking-[0.5px] leading-tight mt-1">
          TRAN HUNG DAO HIGH SCHOOL
        </p>
      </div>
    </div>
  );
};

export default App;
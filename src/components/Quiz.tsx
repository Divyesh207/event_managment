import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { quizData } from '../data/quizData';
import { 
  Target, 
  RotateCcw, 
  Trophy, 
  Timer as TimerIcon, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  XCircle, 
  Eye,
  LayoutDashboard,
  BrainCircuit,
  Award
} from 'lucide-react';

interface Question {
  q: string;
  options: string[];
  ans: number;
  originalIndex: number;
}

const Quiz = () => {
  const [isTestStarted, setIsTestStarted] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(number | null)[]>([]);
  const [timeLeft, setTimeLeft] = useState(20 * 60); // 20 minutes
  const [timerActive, setTimerActive] = useState(false);

  const [testType, setTestType] = useState<'MSQ' | 'MCQ'>('MCQ');

  // Shuffle Logic
  const initTest = useCallback((count: number, type: 'MSQ' | 'MCQ') => {
    const shuffled = [...quizData]
      .sort(() => Math.random() - 0.5)
      .slice(0, count)
      .map((q, idx) => {
        const options = [...q.options].sort(() => Math.random() - 0.5);
        const ans = options.indexOf(q.options[q.ans]);
        return { ...q, options, ans, originalIndex: idx };
      });
    
    setQuestions(shuffled);
    setUserAnswers(new Array(shuffled.length).fill(null));
    setCurrentIdx(0);
    setTimeLeft(count === 30 ? 10 * 60 : 20 * 60);
    setIsTestStarted(true);
    setShowResult(false);
    setReviewMode(false);
    setTimerActive(true);
    setTestType(type);
  }, []);

  // Timer Effect
  useEffect(() => {
    let timer: any;
    if (timerActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && timerActive) {
      submitTest();
    }
    return () => clearInterval(timer);
  }, [timerActive, timeLeft]);

  const submitTest = () => {
    setTimerActive(false);
    setShowResult(true);
  };

  const handleSelect = (optionIdx: number) => {
    if (showResult && !reviewMode) return;
    const newAnswers = [...userAnswers];
    newAnswers[currentIdx] = optionIdx;
    setUserAnswers(newAnswers);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const calculateResults = () => {
    let correct = 0;
    userAnswers.forEach((ans, idx) => {
      if (ans === questions[idx]?.ans) correct++;
    });
    const percentage = questions.length > 0 ? ((correct / questions.length) * 100).toFixed(1) : "0";
    const wrong = questions.length - correct - userAnswers.filter(a => a === null).length;
    const skipped = userAnswers.filter(a => a === null).length;
    return { correct, wrong, skipped, percentage };
  };

  const { correct, wrong, skipped, percentage } = calculateResults();

  const progress = questions.length > 0 ? ((currentIdx + 1) / questions.length) * 100 : 0;

  if (!isTestStarted) {
    return (
      <section id="quiz" className="py-24 relative overflow-hidden flex items-center justify-center min-h-[80vh]">
        <div className="container mx-auto px-6 max-w-4xl relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
             <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">
               Professional <span className="text-gradient">Examination</span>
             </h2>
             <p className="text-gray-400 max-w-xl mx-auto">
               Select your test mode to begin. The exam will be randomized and auto-submitted when the timer ends.
             </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Quick Test Card */}
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-panel p-8 text-center border-neon-blue/20 hover:border-neon-blue/50 transition-all cursor-pointer group"
              onClick={() => initTest(30, 'MSQ')}
            >
              <div className="w-16 h-16 rounded-2xl bg-neon-blue/10 flex items-center justify-center mx-auto mb-6 group-hover:shadow-[0_0_20px_rgba(0,243,255,0.3)] transition-all">
                <BrainCircuit className="w-8 h-8 text-neon-blue" />
              </div>
              <h3 className="text-2xl font-bold mb-2">30 MSQ Test</h3>
              <p className="text-gray-400 text-sm mb-6">A faster-paced knowledge check for experienced users.</p>
              <div className="flex justify-center gap-3 mb-8">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider">10 Minutes</span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-neon-blue">Quick Check</span>
              </div>
              <button className="w-full py-4 rounded-xl bg-neon-blue/20 border border-neon-blue/40 text-neon-blue font-bold tracking-widest uppercase group-hover:bg-neon-blue group-hover:text-white transition-all">
                Select Mode
              </button>
            </motion.div>

            {/* Full Exam Card */}
            <motion.div
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-panel p-8 text-center border-neon-purple/20 hover:border-neon-purple/50 transition-all cursor-pointer group"
              onClick={() => initTest(60, 'MCQ')}
            >
              <div className="w-16 h-16 rounded-2xl bg-neon-purple/10 flex items-center justify-center mx-auto mb-6 group-hover:shadow-[0_0_20px_rgba(188,19,254,0.3)] transition-all">
                <Award className="w-8 h-8 text-neon-purple" />
              </div>
              <h3 className="text-2xl font-bold mb-2">60 MCQ Test</h3>
              <p className="text-gray-400 text-sm mb-6">Full comprehensive examination covering all modules.</p>
              <div className="flex justify-center gap-3 mb-8">
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider">20 Minutes</span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-neon-purple">Full Certification</span>
              </div>
              <button className="w-full py-4 rounded-xl bg-neon-purple/20 border border-neon-purple/40 text-neon-purple font-bold tracking-widest uppercase group-hover:bg-neon-purple group-hover:text-white transition-all">
                Select Mode
              </button>
            </motion.div>
          </div>
        </div>
      </section>
    );
  }


  return (
    <section id="quiz" className="py-24 relative overflow-hidden bg-black">
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <AnimatePresence mode="wait">
          {!showResult ? (
            <motion.div
              key="test-view"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-8"
            >
              {/* Header Stats */}
              <div className="flex flex-wrap items-center justify-between gap-6 glass-panel p-6 border-white/10">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-neon-blue/10 border border-neon-blue/20">
                    <TimerIcon className={`w-6 h-6 ${timeLeft < 60 ? 'text-red-500 animate-pulse' : 'text-neon-blue'}`} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest font-bold">Time Remaining</div>
                    <div className={`text-2xl font-mono font-bold ${timeLeft < 60 ? 'text-red-500' : 'text-white'}`}>
                      {formatTime(timeLeft)}
                    </div>
                  </div>
                </div>

                <div className="flex-1 max-w-md hidden md:block">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-wider mb-2">
                    <span className="text-gray-400">Progress</span>
                    <span className="text-neon-blue">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-neon-blue to-neon-purple"
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                      style={{ boxShadow: '0 0 10px rgba(0,243,255,0.5)' }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                   <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold uppercase tracking-wider text-neon-blue">
                      {questions.length} {testType}
                   </div>
                   <span className="text-2xl font-display font-bold text-white">
                      {currentIdx + 1} <span className="text-gray-600 text-lg">/ {questions.length}</span>
                   </span>
                </div>
              </div>

              {/* Question Card */}
              <div className="glass-panel p-8 md:p-12 border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                   <BrainCircuit className="w-32 h-32" />
                </div>
                
                <h3 className="text-2xl md:text-3xl font-display font-medium text-white mb-10 leading-tight relative z-10">
                  {questions[currentIdx].q}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
                  {questions[currentIdx].options.map((opt, idx) => {
                    const isSelected = userAnswers[currentIdx] === idx;
                    return (
                      <motion.button
                        key={idx}
                        onClick={() => handleSelect(idx)}
                        whileHover={{ 
                          scale: 1.02, 
                          translateZ: 20,
                          boxShadow: "0 0 20px rgba(0, 243, 255, 0.2)" 
                        }}
                        whileTap={{ scale: 0.98 }}
                        className={`w-full text-left p-6 rounded-xl border transition-all duration-300 flex items-center justify-between group perspective-1000
                          ${isSelected 
                            ? 'border-neon-blue bg-neon-blue/10 text-white' 
                            : 'border-white/10 hover:border-neon-blue/40 hover:bg-white/5 text-gray-400'
                          }`}
                      >
                        <span className="font-medium text-lg">{opt}</span>
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-300
                          ${isSelected 
                            ? 'border-neon-blue bg-neon-blue shadow-[0_0_10px_#00f3ff]' 
                            : 'border-white/20 group-hover:border-neon-blue'
                          }`}>
                          {isSelected && <div className="w-2. h-2 bg-white rounded-full shadow-inner" />}
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-4">
                <button
                  onClick={() => setCurrentIdx(prev => Math.max(0, prev - 1))}
                  disabled={currentIdx === 0}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-white/20 transition-all disabled:opacity-30"
                >
                  <ChevronLeft className="w-5 h-5" /> Previous
                </button>
                
                <div className="flex gap-4">
                  {currentIdx === questions.length - 1 ? (
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={submitTest}
                      className="px-8 py-3 rounded-xl bg-neon-green/20 border border-neon-green/50 text-neon-green font-bold uppercase tracking-widest hover:bg-neon-green/30 transition-all shadow-[0_0_20px_rgba(0,255,135,0.2)]"
                    >
                      Submit Exam
                    </motion.button>
                  ) : (
                    <button
                      onClick={() => setCurrentIdx(prev => Math.min(questions.length - 1, prev + 1))}
                      className="flex items-center gap-2 px-8 py-3 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20 transition-all"
                    >
                      Next Question <ChevronRight className="w-5 h-5" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result-view"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-4xl mx-auto"
            >
              {reviewMode ? (
                <div className="space-y-6">
                  <div className="flex items-center justify-between mb-8 glass-panel p-6 border-white/10">
                    <h2 className="text-2xl font-display font-bold">Review Your Answers</h2>
                    <button 
                      onClick={() => setReviewMode(false)}
                      className="px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all text-sm font-bold flex items-center gap-2"
                    >
                      <LayoutDashboard className="w-4 h-4" /> Back to Summary
                    </button>
                  </div>
                  
                  <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-4 custom-scrollbar">
                    {questions.map((q, qIdx) => {
                      const userAns = userAnswers[qIdx];
                      const isCorrect = userAns === q.ans;
                      return (
                        <div key={qIdx} className={`glass-panel p-6 border-l-4 ${isCorrect ? 'border-l-neon-green' : 'border-l-red-500'} border-white/5`}>
                          <div className="flex justify-between items-start gap-4 mb-4">
                            <h4 className="text-lg font-medium text-white">{qIdx + 1}. {q.q}</h4>
                            {isCorrect ? <CheckCircle2 className="w-6 h-6 text-neon-green shrink-0" /> : <XCircle className="w-6 h-6 text-red-500 shrink-0" />}
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {q.options.map((opt, oIdx) => {
                              let style = "border-white/5 text-gray-500";
                              if (oIdx === q.ans) style = "border-neon-green/30 bg-neon-green/10 text-neon-green";
                              if (userAns === oIdx && !isCorrect) style = "border-red-500/30 bg-red-500/10 text-red-500";
                              
                              return (
                                <div key={oIdx} className={`p-3 rounded-lg border text-sm ${style}`}>
                                  {opt}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 glass-panel p-10 text-center border-neon-blue/20">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", damping: 10, stiffness: 100 }}
                      className="w-32 h-32 rounded-full bg-gradient-to-tr from-neon-blue to-neon-purple p-1 mx-auto mb-8 shadow-[0_0_30px_rgba(188,19,254,0.4)]"
                    >
                      <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                        <Trophy className="w-16 h-16 text-white" />
                      </div>
                    </motion.div>
                    
                    <h2 className="text-5xl font-display font-black mb-2 uppercase tracking-tighter">Exam Results</h2>
                    <p className="text-gray-400 mb-10 text-lg uppercase tracking-widest font-bold">Certification Status: {Number(percentage) >= 70 ? <span className="text-neon-green">Certified</span> : <span className="text-red-500">Failed</span>}</p>
                    
                    <div className="grid grid-cols-3 gap-4 mb-10">
                      <div className="glass-panel p-6 border-white/5">
                        <div className="text-3xl font-bold text-neon-green">{correct}</div>
                        <div className="text-xs text-gray-500 uppercase font-bold mt-1">Correct</div>
                      </div>
                      <div className="glass-panel p-6 border-white/5">
                        <div className="text-3xl font-bold text-red-500">{wrong}</div>
                        <div className="text-xs text-gray-500 uppercase font-bold mt-1">Wrong</div>
                      </div>
                      <div className="glass-panel p-6 border-white/5">
                        <div className="text-3xl font-bold text-gray-400">{skipped}</div>
                        <div className="text-xs text-gray-500 uppercase font-bold mt-1">Skipped</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-center gap-6">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setReviewMode(true)}
                        className="flex items-center gap-2 px-8 py-4 rounded-full border border-white/10 hover:bg-white/5 transition-all font-bold uppercase tracking-widest"
                      >
                        <Eye className="w-5 h-5" /> Review Answers
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => initTest(questions.length, testType)}
                        className="flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(0,243,255,0.3)]"
                      >
                        <RotateCcw className="w-5 h-5" /> Restart Test
                      </motion.button>
                    </div>
                  </div>

                  <div className="glass-panel p-8 border-white/5 flex flex-col items-center justify-center text-center">
                     <div className="text-sm text-gray-500 uppercase tracking-widest font-bold mb-4">Overall Score</div>
                     <div className="relative w-48 h-48 mb-8">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle
                            cx="96" cy="96" r="88"
                            stroke="currentColor" strokeWidth="8"
                            fill="transparent"
                            className="text-white/5"
                          />
                          <motion.circle
                            cx="96" cy="96" r="88"
                            stroke="currentColor" strokeWidth="8"
                            fill="transparent"
                            strokeDasharray={2 * Math.PI * 88}
                            initial={{ strokeDashoffset: 2 * Math.PI * 88 }}
                            animate={{ strokeDashoffset: (2 * Math.PI * 88) * (1 - Number(percentage) / 100) }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="text-neon-blue"
                            style={{ filter: "drop-shadow(0 0 8px #00f3ff)" }}
                          />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className="text-5xl font-black">{Math.round(Number(percentage))}</span>
                          <span className="text-xl text-gray-500">%</span>
                        </div>
                     </div>
                     <div className="space-y-4 w-full">
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5">
                           <Award className="w-5 h-5 text-neon-purple" />
                           <span className="text-sm font-bold text-gray-400">Expert Level Status</span>
                        </div>
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/5">
                           <Target className="w-5 h-5 text-neon-blue" />
                           <span className="text-sm font-bold text-gray-400">Knowledge Depth: 100%</span>
                        </div>
                     </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Quiz;


import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { quizData } from '../data/quizData';
import { Target, CheckCircle2, XCircle, RotateCcw, Trophy } from 'lucide-react';

const Quiz = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleSelect = (idx: number) => {
    if (selected !== null) return; // prevent multiple clicks
    setSelected(idx);
    const correct = idx === quizData[currentQ].ans;
    setIsCorrect(correct);
    if (correct) setScore(prev => prev + 1);

    setTimeout(() => {
      if (currentQ < quizData.length - 1) {
        setCurrentQ(prev => prev + 1);
        setSelected(null);
        setIsCorrect(null);
      } else {
        setShowResult(true);
      }
    }, 1500); // Wait 1.5s to show result glow before moving to next
  };

  const restartQuiz = () => {
    setCurrentQ(0);
    setSelected(null);
    setIsCorrect(null);
    setScore(0);
    setShowResult(false);
  };

  const getPerformanceMsg = () => {
    const percent = (score / quizData.length) * 100;
    if (percent >= 80) return { msg: "Excellent!", color: "text-neon-blue", shadow: "drop-shadow-[0_0_15px_rgba(0,243,255,0.8)]" };
    if (percent >= 50) return { msg: "Good Job!", color: "text-neon-purple", shadow: "drop-shadow-[0_0_15px_rgba(188,19,254,0.8)]" };
    return { msg: "Needs Improvement", color: "text-red-400", shadow: "drop-shadow-[0_0_15px_rgba(248,113,113,0.8)]" };
  };

  const progress = ((currentQ + 1) / quizData.length) * 100;

  return (
    <section id="quiz" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel text-[#00ff87] mb-4 text-sm font-bold tracking-widest uppercase border-[#00ff87]/30 shadow-[0_0_15px_rgba(0,255,135,0.2)]">
            <Target className="w-4 h-4" /> Professional Certification Test
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold">
            Event Management <span className="text-gradient">Knowledge Check</span>
          </h2>
        </motion.div>

        <div className="glass-panel p-8 md:p-12 min-h-[450px] relative">
          <AnimatePresence mode="wait">
            {!showResult ? (
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                {/* Progress Bar */}
                <div className="mb-8">
                  <div className="flex justify-between text-sm text-gray-400 font-bold mb-2">
                    <span>Question {currentQ + 1} of {quizData.length}</span>
                    <span className="text-neon-blue">{Math.round(progress)}% Completed</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-neon-blue to-neon-purple"
                      initial={{ width: `${(currentQ / quizData.length) * 100}%` }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.3 }}
                      style={{ boxShadow: '0 0 10px #00f3ff' }}
                    />
                  </div>
                </div>

                {/* Question */}
                <h3 className="text-2xl md:text-3xl font-display font-medium text-white mb-8 leading-tight">
                  {quizData[currentQ].q}
                </h3>

                {/* Options */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quizData[currentQ].options.map((opt, idx) => {
                    let btnClass = "border-white/10 hover:border-neon-blue/50 hover:bg-white/5";
                    let icon = null;
                    let shadow = "";

                    if (selected !== null) {
                      if (idx === quizData[currentQ].ans) {
                        btnClass = "border-green-500 bg-green-500/20 text-green-300";
                        shadow = "shadow-[0_0_20px_rgba(34,197,94,0.3)]";
                        icon = <CheckCircle2 className="w-5 h-5" />;
                      } else if (idx === selected && !isCorrect) {
                        btnClass = "border-red-500 bg-red-500/20 text-red-300";
                        shadow = "shadow-[0_0_20px_rgba(239,68,68,0.3)]";
                        icon = <XCircle className="w-5 h-5" />;
                      } else {
                        btnClass = "border-white/5 opacity-50";
                      }
                    }

                    return (
                      <motion.button
                        key={idx}
                        onClick={() => handleSelect(idx)}
                        disabled={selected !== null}
                        whileHover={selected === null ? { scale: 1.02 } : {}}
                        whileTap={selected === null ? { scale: 0.98 } : {}}
                        className={`w-full text-left p-4 md:p-5 rounded-xl border transition-all duration-300 flex items-center justify-between ${btnClass} ${shadow} hover-target group`}
                      >
                        <span className="font-medium">{opt}</span>
                        {icon && (
                          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                            {icon}
                          </motion.div>
                        )}
                        {selected === null && (
                          <div className="w-4 h-4 rounded-full border border-white/30 group-hover:border-neon-blue"></div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center h-full sm:pt-10"
              >
                <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6">
                  <Trophy className={`w-12 h-12 ${getPerformanceMsg().color} ${getPerformanceMsg().shadow}`} />
                </div>
                <h2 className="text-4xl font-display font-bold mb-2">Quiz Completed!</h2>
                <div className="text-6xl font-black mb-6 mt-4">
                  {score} <span className="text-2xl text-gray-500 font-normal">/ {quizData.length}</span>
                </div>
                <p className={`text-2xl font-bold uppercase tracking-widest ${getPerformanceMsg().color} ${getPerformanceMsg().shadow} mb-10`}>
                  {getPerformanceMsg().msg}
                </p>
                <motion.button
                  onClick={restartQuiz}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-3 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold tracking-wide flex items-center gap-2 hover-target shadow-[0_0_20px_rgba(188,19,254,0.4)]"
                >
                  <RotateCcw className="w-5 h-5" /> RESTART QUIZ
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Quiz;

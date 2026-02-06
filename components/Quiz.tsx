import React, { useState } from 'react';
import { QUESTIONS } from '../constants';
import { UserAnswers, Option } from '../types';

interface QuizProps {
  onComplete: (answers: UserAnswers) => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [isFading, setIsFading] = useState(false);

  const currentQuestion = QUESTIONS[currentIdx];
  const progress = ((currentIdx + 1) / QUESTIONS.length) * 100;

  const handleAnswer = (option: Option) => {
    setIsFading(true);
    
    // Delay for animation
    setTimeout(() => {
      const newAnswers = { ...answers, [currentQuestion.id]: option.score };
      setAnswers(newAnswers);

      if (currentIdx < QUESTIONS.length - 1) {
        setCurrentIdx(prev => prev + 1);
        setIsFading(false);
      } else {
        onComplete(newAnswers);
      }
    }, 400);
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#0a0a0c] text-white relative overflow-hidden font-serif-sc">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] mix-blend-screen"></div>
      </div>

      {/* Progress Line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-white/5 z-20">
        <div 
          className="h-full bg-gradient-to-r from-transparent via-white/40 to-white/80 transition-all duration-700 ease-out shadow-[0_0_10px_rgba(255,255,255,0.5)]"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 z-10 w-full max-w-2xl mx-auto">
        <div className="text-white/20 text-xs tracking-[0.3em] mb-8 font-sans">
          SCENARIO {String(currentIdx + 1).padStart(2, '0')} <span className="mx-2">/</span> {QUESTIONS.length}
        </div>

        <div className={`w-full transition-all duration-500 ease-in-out transform ${isFading ? 'opacity-0 scale-95 translate-y-4' : 'opacity-100 scale-100 translate-y-0'}`}>
          
          {/* Scenario Text */}
          <h2 className="text-xl md:text-3xl text-left md:text-center leading-relaxed mb-10 text-transparent bg-clip-text bg-gradient-to-br from-white via-gray-100 to-gray-400 font-bold tracking-wide min-h-[80px] flex items-center justify-center">
            {currentQuestion.text}
          </h2>

          {/* Answer Options Grid */}
          <div className="grid grid-cols-1 gap-4 w-full">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                className="group relative w-full p-[1px] rounded-xl overflow-hidden active:scale-[0.98] transition-all duration-300"
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/10 rounded-xl px-6 py-5 text-left transition-all duration-300 group-hover:border-white/30 flex items-start gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full border border-white/20 group-hover:border-white/60 flex items-center justify-center mt-1 text-[10px] font-sans text-white/40 group-hover:text-white">
                    {option.label}
                  </div>
                  <span className="text-base md:text-lg text-white/80 group-hover:text-white font-light leading-snug">
                    {option.text}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
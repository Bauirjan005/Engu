"use client";

import { Heart, MessageCircle, Send, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onComplete?: () => void;
  content?: any;
}

export function ReadingModule({ onComplete, content }: Props) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  // Fallback content if none provided
  const data = content || {
    author: "mario_pizza", location: "Rome, Italy", emoji: "🍕",
    textParts: ["This is the best pizza in the city! The crust is so ", "crispy", " and the cheese is perfectly melted. You have to try it."],
    question: "What does \"crispy\" mean here?",
    options: ["Soft and mushy", "Hard and breaking easily", "Cold and wet", "Sweet and delicious"],
    correctIndex: 1,
    explanation: "Crispy means hard and breaking easily."
  };

  const handleSelect = (idx: number) => {
    if (isCorrect) return; // Prevent changing after correct
    setSelectedOption(idx);
    setIsCorrect(idx === data.correctIndex);
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row">
      
      {/* Left Column: The Post */}
      <div className="w-full md:w-1/2 flex flex-col border-b md:border-b-0 md:border-r border-slate-200 bg-slate-50">
        {/* Post Header */}
        <div className="p-4 flex items-center gap-3 bg-white">
          <div className="w-12 h-12 bg-gradient-to-tr from-accent-yellow to-accent-orange rounded-full p-0.5">
            <div className="w-full h-full bg-white rounded-full flex items-center justify-center font-bold text-slate-800 text-lg shadow-sm">
              {data.emoji}
            </div>
          </div>
          <div>
            <h4 className="font-bold text-slate-900">{data.author}</h4>
            <p className="text-sm text-slate-500">{data.location}</p>
          </div>
        </div>

        {/* Post Image */}
        <div className="aspect-square bg-slate-200 relative flex-1 flex items-center justify-center">
          <div className="absolute inset-0 flex items-center justify-center text-8xl md:text-9xl drop-shadow-xl hover:scale-110 transition-transform duration-500 cursor-pointer">
            {data.emoji}
          </div>
        </div>

        {/* Post Actions & Content */}
        <div className="bg-white">
          <div className="p-4 flex items-center gap-6">
            <button className="text-slate-900 hover:text-error transition-colors">
              <Heart size={28} />
            </button>
            <button className="text-slate-900 hover:text-primary transition-colors">
              <MessageCircle size={28} />
            </button>
            <button className="text-slate-900 hover:text-primary transition-colors">
              <Send size={28} />
            </button>
          </div>
          <div className="px-4 pb-6">
            <p className="text-base text-slate-900 leading-relaxed">
              <span className="font-bold mr-2">{data.author}</span>
              {data.textParts[0]}
              {data.textParts[1] && <span className="text-primary font-bold bg-primary/10 px-1.5 py-0.5 rounded-md">{data.textParts[1]}</span>}
              {data.textParts[2]}
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Question / Quiz */}
      <div className="w-full md:w-1/2 p-6 md:p-10 bg-white flex flex-col justify-center">
        <h3 className="text-2xl font-bold text-slate-900 mb-8">{data.question}</h3>
        
        <div className="space-y-4">
          {data.options.map((option: string, idx: number) => {
            let stateClass = "bg-white text-slate-700 border-slate-200 hover:border-primary/50";
            if (selectedOption === idx) {
              if (isCorrect === true) stateClass = "bg-success text-white border-success";
              else if (isCorrect === false) stateClass = "bg-error text-white border-error";
            } else if (isCorrect) {
              stateClass = "bg-white text-slate-400 border-slate-200 opacity-50";
            }

            return (
              <motion.button
                whileHover={!isCorrect ? { scale: 1.02 } : {}}
                whileTap={!isCorrect ? { scale: 0.98 } : {}}
                key={idx}
                onClick={() => handleSelect(idx)}
                className={cn(
                  "w-full text-left px-6 py-4 rounded-2xl border-2 text-lg font-medium transition-colors shadow-sm",
                  stateClass
                )}
              >
                {option}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {isCorrect && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8"
            >
              <div className="flex items-start gap-4 bg-success/10 p-5 rounded-2xl mb-6 border border-success/20">
                <CheckCircle2 className="text-success shrink-0 mt-1" size={28} />
                <div>
                  <p className="font-bold text-success text-lg">Correct!</p>
                  <p className="text-slate-700 mt-1 leading-relaxed">{data.explanation}</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={onComplete}
                className="w-full bg-primary text-white font-bold py-4 rounded-2xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 text-lg"
              >
                Continue Learning
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
    </div>
  );
}

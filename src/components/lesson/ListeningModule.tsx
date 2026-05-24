"use client";

import { Play, SkipBack, SkipForward, Volume2, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  onComplete?: () => void;
  content?: any;
}

export function ListeningModule({ onComplete, content }: Props) {
  const [inputValue, setInputValue] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);

  const data = content || {
    prefix: "I would like to ", suffix: " a pizza, please.",
    expected: "order"
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    if (val.toLowerCase().trim() === data.expected.toLowerCase()) {
      setIsCorrect(true);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl text-white flex flex-col md:flex-row h-auto min-h-[500px]">
      
      {/* Album Art Area (Left on Desktop) */}
      <div className="w-full md:w-5/12 aspect-square md:aspect-auto p-8 relative flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-white/10 bg-slate-950/50">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent-yellow/20 opacity-60" />
        
        {/* Mock Audio Waveform visualization */}
        <div className="relative z-10 w-56 h-56 md:w-64 md:h-64 rounded-full bg-white/5 flex items-center justify-center shadow-2xl backdrop-blur-md border border-white/10">
          <div className="w-36 h-36 md:w-44 md:h-44 rounded-full bg-gradient-to-tr from-primary to-primary/60 flex items-center justify-center shadow-inner relative overflow-hidden">
            <div className="absolute inset-0 bg-white/10 opacity-50 mix-blend-overlay"></div>
            <Volume2 size={56} className="text-white drop-shadow-lg" />
          </div>
          
          {/* Decorative rings */}
          <div className="absolute inset-0 rounded-full border border-white/20 animate-[spin_12s_linear_infinite]" />
          <div className="absolute inset-[-24px] rounded-full border border-white/10 animate-[spin_18s_linear_infinite_reverse]" />
          <div className="absolute inset-[-48px] rounded-full border border-white/5 animate-[spin_24s_linear_infinite]" />
        </div>
      </div>

      {/* Controls & Interaction (Right on Desktop) */}
      <div className="flex-1 bg-slate-950 p-8 md:p-12 flex flex-col justify-center relative">
        
        <h2 className="text-2xl font-bold text-white mb-2">Listen & Fill</h2>
        <p className="text-slate-400 mb-10">Type what you hear to complete the sentence.</p>

        {/* Playback controls */}
        <div className="flex items-center gap-10 mb-12 bg-white/5 p-6 rounded-3xl border border-white/5 backdrop-blur-sm self-start">
          <button className="text-slate-400 hover:text-white hover:scale-110 transition-all">
            <SkipBack size={28} />
          </button>
          <button className="w-20 h-20 bg-white text-slate-900 rounded-full flex items-center justify-center hover:scale-105 transition-transform shadow-xl shadow-white/10 group">
            <Play size={40} className="ml-2 text-primary group-hover:text-slate-900 transition-colors" fill="currentColor" />
          </button>
          <button className="text-slate-400 hover:text-white hover:scale-110 transition-all">
            <SkipForward size={28} />
          </button>
        </div>

        {/* Fill in the blanks exercise */}
        <div className="bg-slate-900 rounded-2xl p-6 border border-white/10 mb-8 shadow-inner">
          <p className="text-2xl md:text-3xl leading-relaxed flex items-center flex-wrap gap-3 font-medium">
            <span className="text-slate-300">{data.prefix}</span>
            <input 
              type="text" 
              value={inputValue}
              onChange={handleInputChange}
              disabled={isCorrect}
              className={cn(
                "bg-transparent border-b-4 w-32 md:w-40 px-2 text-center focus:outline-none transition-all placeholder:text-slate-700",
                isCorrect ? "border-success text-success" : "border-primary text-primary focus:border-white"
              )} 
              placeholder="type here" 
            /> 
            <span className="text-slate-300">{data.suffix}</span>
          </p>
        </div>

        <AnimatePresence mode="wait">
          {isCorrect && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row items-center gap-4 mt-auto"
            >
              <div className="flex-1 flex items-center gap-4 bg-success/20 p-5 rounded-2xl border border-success/30 w-full sm:w-auto">
                <CheckCircle2 className="text-success" size={28} />
                <p className="font-bold text-success text-lg">Perfect! You got it.</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onComplete}
                className="w-full sm:w-auto px-10 bg-primary text-white font-bold py-5 rounded-2xl hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20 text-lg whitespace-nowrap"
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

"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Flame, Trophy, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useAppStore } from "@/store/useAppStore";
import { useParams } from "next/navigation";

export default function LessonCompletePage() {
  const [displayPoints, setDisplayPoints] = useState(0);
  const { addPoints, unlockNextLesson, lessons } = useAppStore();
  const params = useParams();
  const lessonId = parseInt(params.id as string, 10);
  
  const lesson = lessons.find(l => l.id === lessonId);

  useEffect(() => {
    // Only add points once
    addPoints(20);
    unlockNextLesson();

    // Animate points counting up
    const duration = 1500;
    const steps = 20;
    const stepTime = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += 1;
      setDisplayPoints(current);
      if (current >= 20) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center p-6 text-center max-w-md mx-auto">
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", bounce: 0.5, duration: 0.8 }}
        className="relative mb-8"
      >
        <div className="absolute inset-0 bg-accent-yellow/20 rounded-full blur-3xl" />
        <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-2xl border-8 border-slate-50 relative z-10">
          <Trophy size={64} className="text-accent-yellow" fill="currentColor" />
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Lesson Complete!</h1>
        <p className="text-slate-500 font-medium mb-8">
          You finished <span className="text-primary font-bold">{lesson?.title || "the lesson"}</span>
        </p>

        <div className="grid grid-cols-2 gap-4 mb-12">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm"
          >
            <div className="text-accent-yellow mb-2 flex justify-center">
              <Star size={32} fill="currentColor" />
            </div>
            <p className="text-3xl font-extrabold text-slate-900">+{displayPoints}</p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">XP Earned</p>
          </motion.div>

          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm"
          >
            <div className="text-accent-orange mb-2 flex justify-center">
              <Flame size={32} fill="currentColor" />
            </div>
            <p className="text-3xl font-extrabold text-slate-900">1</p>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Day Streak</p>
          </motion.div>
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <Link 
            href="/lessons"
            className="w-full bg-primary text-white font-bold py-4 px-8 rounded-2xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-xl shadow-primary/25 text-lg group"
          >
            Continue
            <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}

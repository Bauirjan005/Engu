"use client";

import { useAppStore } from "@/store/useAppStore";
import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen, Book, PenTool, Headphones, Mic, ChevronRight, Target, Flame, Star, Zap, Lock, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const skillCards = [
  { name: "Изучение", icon: BookOpen, color: "bg-blue-500", type: "lesson", desc: "Start learning" },
  { name: "Чтение", icon: Book, color: "bg-purple-500", type: "reading", desc: "Improve vocabulary" },
  { name: "Письмо", icon: PenTool, color: "bg-pink-500", type: "writing", desc: "Practice grammar" },
  { name: "Аудирование", icon: Headphones, color: "bg-orange-500", type: "listening", desc: "Train your ears" },
  { name: "Говорение", icon: Mic, color: "bg-green-500", type: "speaking", desc: "Perfect accent" },
];

export default function HomePage() {
  const { user, streak, points, dailyGoal, lessons, language, dictionary } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const activeLesson = lessons.find(l => l.status === "in-progress") || lessons[0];
  const upcomingLessons = lessons.filter(l => l.status === "locked").slice(0, 3);
  const learnedWords = dictionary.filter(d => d.isLearned).length;

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-10">
      
      {/* Welcome Banner */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#5D3FD3] rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8"
      >
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-overlay pointer-events-none"></div>
        
        {/* Animated Background Orbs */}
        <div className="absolute -top-24 -left-24 w-64 h-64 bg-accent-yellow/20 rounded-full blur-3xl mix-blend-screen pointer-events-none"></div>
        <div className="absolute -bottom-24 right-20 w-80 h-80 bg-primary/40 rounded-full blur-3xl mix-blend-screen pointer-events-none"></div>

        <div className="relative z-10 max-w-xl">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-bold tracking-wide mb-6">
            🎉 Welcome back to Engu
          </div>
          
          {mounted && language === "EN" ? (
            <>
              <h1 className="text-3xl font-extrabold text-white mb-2">
                Hello, {user?.name || "Student"}!
              </h1>
              <p className="text-white/80 max-w-sm mb-8">
                Let's learn English step by step with Engu. You're doing great!
              </p>
            </>
          ) : (
            <>
              <h1 className="text-3xl font-extrabold text-white mb-2">
                Привет, {mounted && user ? user.name : "Студент"}!
              </h1>
              <p className="text-white/80 max-w-sm mb-8">
                Давай изучать английский шаг за шагом с Engu. У тебя отлично получается!
              </p>
            </>
          )}

          <div className="bg-black/20 rounded-2xl p-6 border border-white/10 backdrop-blur-md max-w-md shadow-inner">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Target size={24} className="text-accent-yellow" />
                <span className="font-bold text-lg">Daily Goal</span>
              </div>
              <span className="text-sm font-bold bg-white/20 px-3 py-1 rounded-full flex items-center gap-1">
                <Zap size={14} className="text-accent-yellow" />
                {mounted ? dailyGoal.current : 0} / {mounted ? dailyGoal.target : 0} XP
              </span>
            </div>
            <div className="w-full bg-white/10 h-3 rounded-full overflow-hidden mt-3 shadow-inner">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${mounted ? (dailyGoal.current / dailyGoal.target) * 100 : 0}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-accent-yellow to-accent-orange rounded-full relative"
              >
                <div className="absolute inset-0 bg-white/30 w-full h-full animate-[shimmer_2s_infinite]"></div>
              </motion.div>
            </div>
            {mounted && dailyGoal.current >= dailyGoal.target && (
              <p className="text-success text-sm font-bold mt-3 flex items-center gap-1.5">
                <CheckCircle2 size={16} /> Goal Achieved! Great job.
              </p>
            )}
          </div>
        </div>

        {/* Mascot */}
        <div className="relative z-10 shrink-0 hidden md:block">
          <motion.div 
            animate={{ y: [-10, 10, -10] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="w-64 h-64 bg-gradient-to-tr from-white/5 to-white/20 rounded-full flex items-center justify-center border border-white/20 shadow-2xl backdrop-blur-sm relative"
          >
            <img 
              src="/logo.jpg" 
              alt="Pengu Mascot"
              className="w-56 h-56 object-cover rounded-full mix-blend-luminosity hover:mix-blend-normal transition-all duration-500 shadow-inner"
            />
            
            {/* Floating badges */}
            <motion.div 
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="absolute -top-4 -right-4 bg-accent-yellow text-slate-900 font-extrabold px-4 py-2 rounded-2xl shadow-xl text-sm border-2 border-white flex items-center gap-2 transform rotate-12"
            >
              <Flame size={16} className="text-error" fill="currentColor" /> {mounted ? streak : 0} Days
            </motion.div>
            
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-white text-primary font-bold px-6 py-2 rounded-full shadow-xl text-sm border-2 border-primary/20">
              Pengu
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Quick Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Day Streak", value: streak, icon: Flame, color: "text-error", bg: "bg-error/10" },
          { label: "Total Points", value: points, icon: Star, color: "text-accent-yellow", bg: "bg-accent-yellow/10" },
          { label: "Words Learned", value: learnedWords, icon: Book, color: "text-primary", bg: "bg-primary/10" },
          { label: "Lessons Done", value: lessons.filter(l => l.status === "completed").length, icon: CheckCircle2, color: "text-success", bg: "bg-success/10" },
        ].map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={i} 
            className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow"
          >
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center shrink-0", stat.bg, stat.color)}>
              <stat.icon size={28} fill={stat.icon === Star || stat.icon === Flame ? "currentColor" : "none"} />
            </div>
            <div>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-extrabold text-slate-900">{mounted ? stat.value : 0}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Skills */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-900">
                {mounted && language === "EN" ? "Today's Skills" : "Навыки на сегодня"}
              </h2>
              <Link href="/lessons" className="text-primary font-bold hover:underline flex items-center gap-1 text-sm">
                {mounted && language === "EN" ? "View All" : "Все уроки"} <ChevronRight size={16} />
              </Link>
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {skillCards.map((skill, idx) => (
                <Link 
                  href={activeLesson ? (skill.type === 'lesson' ? `/lessons/${activeLesson.id}` : `/lessons/${activeLesson.id}/${skill.type}`) : "/lessons"} 
                  key={idx}
                  className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-2 hover:border-primary/40 transition-all duration-300 group flex flex-col items-center justify-center relative overflow-hidden"
                >
                  <div className="absolute -right-6 -top-6 w-24 h-24 bg-slate-50 rounded-full group-hover:bg-primary/5 transition-colors duration-500"></div>
                  
                  <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-4 shadow-md mx-auto group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 relative z-10", skill.color)}>
                    <skill.icon size={28} />
                  </div>
                  <h3 className="font-bold text-slate-900 text-center group-hover:text-primary transition-colors text-lg relative z-10">{skill.name}</h3>
                  <p className="text-xs text-slate-500 mt-1 relative z-10">{skill.desc}</p>
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Lessons */}
        <div className="space-y-8">
          
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Continue Learning</h2>
            {mounted && activeLesson && (
              <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
                <div className="h-40 bg-slate-100 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#2A1B88] to-primary flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                    <BookOpen size={64} className="text-white opacity-20" />
                  </div>
                  <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold border border-white/20 flex items-center gap-1.5">
                    <Star size={14} fill="currentColor" className="text-accent-yellow" /> Unit {activeLesson.id}
                  </div>
                </div>
                <div className="p-6 relative">
                  
                  {/* Floating Play Button */}
                  <Link href={`/lessons/${activeLesson.id}`} className="absolute -top-8 right-6 w-16 h-16 bg-accent-yellow text-slate-900 rounded-full flex items-center justify-center shadow-lg hover:scale-110 hover:shadow-accent-yellow/40 transition-all duration-300 z-10 border-4 border-white">
                    <ChevronRight size={32} strokeWidth={3} className="ml-1" />
                  </Link>

                  <h3 className="text-xl font-bold text-slate-900 mb-2 pr-12">{activeLesson.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 line-clamp-2">{activeLesson.description}</p>
                  
                  <div className="space-y-2 mb-2">
                    <div className="flex justify-between text-sm font-bold">
                      <span className="text-slate-700">Course Progress</span>
                      <span className="text-primary">{activeLesson.completedSteps}/{activeLesson.totalSteps}</span>
                    </div>
                    <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden shadow-inner">
                      <div 
                        className="h-full bg-primary rounded-full transition-all duration-1000 relative"
                        style={{ width: `${activeLesson.progress}%` }}
                      >
                        <div className="absolute inset-0 bg-white/20 w-full h-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          {mounted && upcomingLessons.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Up Next</h2>
              <div className="space-y-3">
                {upcomingLessons.map(lesson => (
                  <div key={lesson.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4 opacity-75 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                    <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center shrink-0">
                      <Lock size={20} className="text-slate-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold text-slate-400 mb-0.5">UNIT {lesson.id}</p>
                      <h4 className="font-bold text-slate-800 text-sm">{lesson.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

        </div>

      </div>
    </div>
  );
}

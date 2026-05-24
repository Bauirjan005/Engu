"use client";

import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { Award, Target, Zap, Book } from "lucide-react";
import { motion } from "framer-motion";
import { useAppStore } from "@/store/useAppStore";

const skillData = [
  { name: "Vocabulary", score: 85, color: "#5D3FD3" },
  { name: "Reading", score: 70, color: "#2A1B88" },
  { name: "Writing", score: 45, color: "#f97316" },
  { name: "Listening", score: 60, color: "#eab308" },
  { name: "Speaking", score: 55, color: "#22c55e" },
];

export default function ProgressPage() {
  const [mounted, setMounted] = useState(false);
  const { lessons, points, dictionary } = useAppStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const completedLessons = lessons.filter(l => l.status === "completed").length;
  const overallProgress = Math.round((completedLessons / lessons.length) * 100) || 0;
  const learnedWords = dictionary.filter(w => w.isLearned).length;

  const currentLevel = completedLessons >= 10 ? "Advanced" : completedLessons >= 5 ? "Intermediate" : "Beginner";

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Ваш Прогресс</h1>
        <p className="text-slate-500 mt-1">Аналитика вашего обучения и навыки.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Overall Progress Circular Indicator */}
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm flex flex-col items-center justify-center text-center">
          <h2 className="text-lg font-bold text-slate-900 mb-6 w-full text-left">Общий прогресс</h2>
          
          <div className="relative w-48 h-48 flex items-center justify-center">
            {/* Background Circle */}
            <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
              <circle
                className="text-slate-100 stroke-current"
                strokeWidth="10"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
              ></circle>
              {/* Progress Circle */}
              <motion.circle
                className="text-primary stroke-current"
                strokeWidth="10"
                strokeLinecap="round"
                cx="50"
                cy="50"
                r="40"
                fill="transparent"
                initial={{ strokeDasharray: "0 251.2" }}
                animate={mounted ? { strokeDasharray: `${(overallProgress / 100) * 251.2} 251.2` } : {}}
                transition={{ duration: 1.5, ease: "easeOut" }}
              ></motion.circle>
            </svg>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold text-slate-900">{mounted ? overallProgress : 0}%</span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{mounted ? currentLevel : "Beginner"}</span>
            </div>
          </div>
          
          <p className="text-sm text-slate-500 mt-6">
            {overallProgress === 0 ? "Начните свой первый урок, чтобы увидеть прогресс!" : 
             overallProgress < 30 ? "Отличный старт! Продолжайте в том же духе." :
             overallProgress < 70 ? "Отличная работа! Вы освоили значительную часть курса." : 
             "Вы почти закончили! Потрясающий результат."}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-sidebar-bg text-white rounded-3xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 text-white/10 group-hover:scale-110 transition-transform">
              <Target size={120} />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <Target size={24} className="text-white" />
              </div>
              <h3 className="text-3xl font-extrabold mb-1">{mounted ? completedLessons : 0}</h3>
              <p className="text-white/80 text-sm font-medium">Завершено уроков</p>
            </div>
          </div>

          <div className="bg-primary text-white rounded-3xl p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 text-white/10 group-hover:scale-110 transition-transform">
              <Zap size={120} />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                <Zap size={24} className="text-accent-yellow fill-accent-yellow" />
              </div>
              <h3 className="text-3xl font-extrabold mb-1">{mounted ? points : 0}</h3>
              <p className="text-white/80 text-sm font-medium">Всего XP</p>
            </div>
          </div>

          <div className="sm:col-span-2 bg-white border border-slate-200 rounded-3xl p-6 flex items-center gap-4 shadow-sm">
            <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center shrink-0">
              <Book size={28} />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-lg">Выучено {mounted ? learnedWords : 0} слов!</h3>
              <p className="text-sm text-slate-500">Ваш словарный запас постоянно растет. Продолжайте практиковаться!</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recharts Bar Chart */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 mb-8">Навыки</h2>
        <div className="w-full h-[300px]">
          {mounted && (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={skillData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  dx={-10}
                />
                <Tooltip 
                  cursor={{ fill: '#f1f5f9', radius: 8 }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar 
                  dataKey="score" 
                  radius={[6, 6, 6, 6]}
                  barSize={40}
                  animationDuration={1500}
                >
                  {skillData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
      
    </div>
  );
}

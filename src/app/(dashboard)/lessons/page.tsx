"use client";

import { useState, useEffect } from "react";
import { Lock, PlayCircle, CheckCircle2, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import Link from "next/link";

const levels = ["Beginner", "Intermediate", "Advanced"];

export default function LessonsPage() {
  const { lessons } = useAppStore();
  const [activeLevel, setActiveLevel] = useState("Beginner");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredLessons = lessons.filter(l => l.level === activeLevel);

  return (
    <div className="space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Lessons Catalog</h1>
        <p className="text-slate-500 mt-1">Choose a level and start your journey.</p>
      </div>

      {/* Tabs */}
      <div className="flex p-1 bg-slate-100 rounded-2xl w-full max-w-md">
        {levels.map((level) => (
          <button
            key={level}
            onClick={() => setActiveLevel(level)}
            className={cn(
              "flex-1 py-2.5 text-sm font-bold rounded-xl transition-all duration-200",
              activeLevel === level 
                ? "bg-white text-primary shadow-sm" 
                : "text-slate-500 hover:text-slate-700"
            )}
          >
            {level}
          </button>
        ))}
      </div>

      {/* Lessons List */}
      <div className="space-y-4">
        {mounted && filteredLessons.map((lesson, index) => (
          <div 
            key={lesson.id}
            className={cn(
              "bg-white rounded-3xl p-6 border shadow-sm transition-all",
              lesson.status === "locked" 
                ? "border-slate-100 opacity-50 grayscale pointer-events-none" 
                : "border-slate-200 hover:border-primary/30 hover:shadow-md cursor-pointer"
            )}
          >
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              {/* Icon/Status */}
              <div className="shrink-0">
                <div className={cn(
                  "w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-sm",
                  lesson.status === "completed" ? "bg-success" : 
                  lesson.status === "in-progress" ? "bg-primary" : "bg-slate-200 text-slate-400"
                )}>
                  {lesson.status === "completed" && <CheckCircle2 size={32} />}
                  {lesson.status === "in-progress" && <PlayCircle size={32} />}
                  {lesson.status === "locked" && <Lock size={32} />}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-sm font-bold text-slate-400">UNIT {index + 1}</span>
                  {lesson.status === "completed" && (
                    <span className="flex items-center gap-1 text-xs font-bold text-accent-yellow bg-accent-yellow/10 px-2 py-0.5 rounded-md">
                      <Star size={12} fill="currentColor" /> Mastery
                    </span>
                  )}
                </div>
                <h3 className={cn("text-xl font-bold mb-2", lesson.status === "locked" ? "text-slate-700" : "text-slate-900")}>
                  {lesson.title}
                </h3>
                <p className="text-slate-500 text-sm mb-4">{lesson.description}</p>
                
                {/* Progress Bar */}
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={cn("h-full rounded-full transition-all duration-500", lesson.status === "completed" ? "bg-success" : "bg-primary")} 
                      style={{ width: `${lesson.progress}%` }} 
                    />
                  </div>
                  <span className="text-sm font-bold text-slate-500 shrink-0">
                    {lesson.completedSteps} / {lesson.totalSteps}
                  </span>
                </div>
              </div>

              {/* Action Button */}
              {lesson.status !== "locked" && (
                <div className="shrink-0 pt-4 md:pt-0">
                  <Link 
                    href={`/lessons/${lesson.id}`}
                    className={cn(
                      "inline-flex items-center justify-center w-full md:w-auto px-6 py-3 rounded-xl font-bold transition-colors",
                      lesson.status === "completed" 
                        ? "bg-slate-100 text-slate-700 hover:bg-slate-200" 
                        : "bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20"
                    )}
                  >
                    {lesson.status === "completed" ? "Review" : "Continue"}
                  </Link>
                </div>
              )}
            </div>
          </div>
        ))}
        {mounted && filteredLessons.length === 0 && (
          <div className="bg-white rounded-3xl p-12 border border-slate-200 shadow-sm text-center">
            <h3 className="text-xl font-bold text-slate-900 mb-2">No lessons available yet</h3>
            <p className="text-slate-500">We are still working on adding {activeLevel} lessons. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}

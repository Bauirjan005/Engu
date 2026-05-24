"use client";

import { Award, ChevronRight, Settings, HelpCircle, LogOut, Shield, Flame, Star, BookOpen } from "lucide-react";
import Link from "next/link";
import { useAppStore } from "@/store/useAppStore";
import { useEffect, useState } from "react";

export default function ProfilePage() {
  const { user, points, streak, lessons, logout } = useAppStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const lessonsCompleted = lessons.filter(l => l.status === "completed").length;

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-10">
      {/* Profile Header */}
      <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-center">
        <div className="w-24 h-24 bg-primary/10 text-primary rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4 border-4 border-white shadow-lg">
          {mounted && user?.avatar ? user.avatar : "U"}
        </div>
        <h1 className="text-2xl font-bold text-slate-900 mb-1">{mounted && user?.name ? user.name : "Guest"}</h1>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-sm font-medium">
          <Award size={16} className="text-primary" />
          Beginner
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-100">
          <div>
            <div className="text-2xl font-bold text-slate-900 mb-1 flex justify-center items-center gap-1">
              <BookOpen size={20} className="text-primary" />
              {mounted ? lessonsCompleted : 0}
            </div>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Lessons</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 mb-1 flex justify-center items-center gap-1">
              <Flame size={20} className="text-accent-orange" />
              {mounted ? streak : 0}
            </div>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Day Streak</p>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 mb-1 flex justify-center items-center gap-1">
              <Star size={20} className="text-accent-yellow" />
              {mounted ? points.toLocaleString() : 0}
            </div>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Points</p>
          </div>
        </div>
      </div>

      {/* Links Menu */}
      <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
        <div className="divide-y divide-slate-100">
          <Link href="/achievements" className="flex items-center justify-between p-5 hover:bg-slate-50 transition-colors group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-accent-yellow/10 text-accent-yellow flex items-center justify-center group-hover:scale-110 transition-transform">
                <Award size={20} />
              </div>
              <span className="font-bold text-slate-700 group-hover:text-slate-900">Achievements</span>
            </div>
            <ChevronRight size={20} className="text-slate-400 group-hover:text-primary transition-colors" />
          </Link>
          
          <Link href="/settings" className="flex items-center justify-between p-5 hover:bg-slate-50 transition-colors group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Settings size={20} />
              </div>
              <span className="font-bold text-slate-700 group-hover:text-slate-900">Settings</span>
            </div>
            <ChevronRight size={20} className="text-slate-400 group-hover:text-primary transition-colors" />
          </Link>

          <Link href="/privacy" className="flex items-center justify-between p-5 hover:bg-slate-50 transition-colors group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Shield size={20} />
              </div>
              <span className="font-bold text-slate-700 group-hover:text-slate-900">Privacy & Security</span>
            </div>
            <ChevronRight size={20} className="text-slate-400 group-hover:text-primary transition-colors" />
          </Link>

          <Link href="/support" className="flex items-center justify-between p-5 hover:bg-slate-50 transition-colors group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                <HelpCircle size={20} />
              </div>
              <span className="font-bold text-slate-700 group-hover:text-slate-900">Help & Support</span>
            </div>
            <ChevronRight size={20} className="text-slate-400 group-hover:text-primary transition-colors" />
          </Link>
        </div>
      </div>

      <button 
        onClick={logout}
        className="w-full bg-white border border-error/20 text-error font-bold py-4 rounded-2xl flex items-center justify-center gap-2 hover:bg-error/5 transition-colors"
      >
        <LogOut size={20} />
        Log Out
      </button>
    </div>
  );
}

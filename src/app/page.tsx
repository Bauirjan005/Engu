"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Globe2, Sparkles } from "lucide-react";
import Image from "next/image";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="px-6 lg:px-12 h-20 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-200">
        <div className="flex items-center gap-2">
          <Image src="/logo/logo.png" alt="Engu Logo" width={40} height={40} className="object-contain rounded-xl shadow-lg bg-white" />
          <span className="text-2xl font-bold text-slate-900">Engu</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
          <Link href="#how-it-works" className="hover:text-primary transition-colors">How it works</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-slate-600 hover:text-primary transition-colors">
            Log in
          </Link>
          <Link 
            href="/register" 
            className="text-sm font-medium bg-primary text-white px-5 py-2.5 rounded-full hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25"
          >
            Get Started
          </Link>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-6 lg:px-12 py-20 lg:py-32 flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10" />
          
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-orange/10 text-accent-orange font-medium text-sm mb-8">
            <Sparkles size={16} />
            <span>The #1 way to learn English</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 tracking-tight max-w-4xl mb-6">
            Learn English <span className="text-primary">step by step</span> with Engu
          </h1>
          
          <p className="text-lg lg:text-xl text-slate-600 max-w-2xl mb-10">
            Fun, interactive, and gamified lessons designed to make you fluent faster. Join millions of learners today.
          </p>
          
          <Link 
            href="/register" 
            className="text-lg font-bold bg-primary text-white px-8 py-4 rounded-full hover:bg-primary/90 transition-all shadow-xl shadow-primary/25 hover:scale-105 flex items-center gap-2"
          >
            Start Learning Now <ArrowRight size={20} />
          </Link>
        </section>

        {/* Features Section */}
        <section id="features" className="px-6 lg:px-12 py-20 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold text-center mb-16 text-slate-900">Why choose Engu?</h2>
            
            <div className="grid md:grid-cols-3 gap-10">
              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-primary/20 transition-colors">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                  <Globe2 size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900">Real-world Context</h3>
                <p className="text-slate-600">Learn vocabulary and grammar through practical, everyday scenarios like ordering food or booking a hotel.</p>
              </div>

              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-accent-orange/20 transition-colors">
                <div className="w-14 h-14 bg-accent-orange/10 text-accent-orange rounded-2xl flex items-center justify-center mb-6">
                  <GraduationCap size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900">Interactive Quizzes</h3>
                <p className="text-slate-600">Test your knowledge with fun quizzes that adapt to your skill level and help you retain information.</p>
              </div>

              <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100 hover:border-accent-yellow/20 transition-colors">
                <div className="w-14 h-14 bg-accent-yellow/10 text-accent-yellow rounded-2xl flex items-center justify-center mb-6">
                  <Sparkles size={28} />
                </div>
                <h3 className="text-xl font-bold mb-4 text-slate-900">Gamified Experience</h3>
                <p className="text-slate-600">Earn points, maintain streaks, and unlock new levels as you progress on your learning journey.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 py-12 px-6 lg:px-12 text-slate-400">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-white">
            <Image src="/logo/logo.png" alt="Engu Logo" width={32} height={32} className="object-contain rounded-lg" />
            <span className="text-2xl font-bold">Engu</span>
          </div>
          <div className="text-sm">
            &copy; {new Date().getFullYear()} Engu Learning. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

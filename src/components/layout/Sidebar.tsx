"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Home, BookOpen, TrendingUp, BookA, User, LogOut, Settings } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import Image from "next/image";
import React from "react";

const navItems = {
  RU: [
    { name: "Главный экран", href: "/home", icon: Home },
    { name: "Уроки", href: "/lessons", icon: BookOpen },
    { name: "Прогресс", href: "/progress", icon: TrendingUp },
    { name: "Словарь", href: "/dictionary", icon: BookA },
    { name: "Профиль", href: "/profile", icon: User },
  ],
  EN: [
    { name: "Dashboard", href: "/home", icon: Home },
    { name: "Lessons", href: "/lessons", icon: BookOpen },
    { name: "Progress", href: "/progress", icon: TrendingUp },
    { name: "Dictionary", href: "/dictionary", icon: BookA },
    { name: "Profile", href: "/profile", icon: User },
  ]
};

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const logout = useAppStore(state => state.logout);
  const language = useAppStore(state => state.language);
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <aside className="w-64 bg-[#2A1B88] text-white border-r border-[#2A1B88]/50 hidden md:flex flex-col h-screen fixed top-0 left-0">
      <div className="p-6">
        <Link href="/home" className="flex items-center gap-3">
          <Image src="/logo/logo.png" alt="Engu Logo" width={40} height={40} className="object-contain rounded-xl shadow-lg bg-white" />
          <span className="text-2xl font-bold tracking-wide">Engu</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-2">
        {mounted && navItems[language].map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium",
                isActive
                  ? "bg-[#5D3FD3] text-white shadow-md shadow-primary/20"
                  : "text-white/80 hover:bg-white/10 hover:text-white"
              )}
            >
              <item.icon size={20} className={cn(isActive ? "text-white" : "text-white/70")} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-2">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-white/10 hover:text-white transition-colors font-medium"
        >
          <Settings size={20} />
          {mounted && language === "EN" ? "Settings" : "Настройки"}
        </Link>
        <button 
          onClick={handleLogout}
          className="flex w-full items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:bg-error/20 hover:text-error-foreground transition-colors font-medium"
        >
          <LogOut size={20} />
          {mounted && language === "EN" ? "Logout" : "Выйти"}
        </button>
      </div>
    </aside>
  );
}

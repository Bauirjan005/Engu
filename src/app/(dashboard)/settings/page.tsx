"use client";

import { useState } from "react";
import { Volume2, Music, Bell, Moon, Globe, Shield, FileText, HelpCircle, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/useAppStore";
import { useRouter } from "next/navigation";

interface ToggleProps {
  enabled: boolean;
  onChange: (enabled: boolean) => void;
}

function Toggle({ enabled, onChange }: ToggleProps) {
  return (
    <button
      type="button"
      className={cn(
        "relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none",
        enabled ? "bg-primary" : "bg-slate-200"
      )}
      role="switch"
      aria-checked={enabled}
      onClick={() => onChange(!enabled)}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out",
          enabled ? "translate-x-5" : "translate-x-0"
        )}
      />
    </button>
  );
}

export default function SettingsPage() {
  const [soundEffects, setSoundEffects] = useState(true);
  const [music, setMusic] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const logout = useAppStore(state => state.logout);
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Settings</h1>
        <p className="text-slate-500 mt-1">Manage your preferences and account settings.</p>
      </div>

      <div className="space-y-6">
        {/* Preferences */}
        <div>
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 px-4">Preferences</h2>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-100">
            
            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                  <Volume2 size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Sound Effects</h3>
                  <p className="text-xs text-slate-500">Play sounds for correct/wrong answers</p>
                </div>
              </div>
              <Toggle enabled={soundEffects} onChange={setSoundEffects} />
            </div>

            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                  <Music size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Background Music</h3>
                  <p className="text-xs text-slate-500">Play music during lessons</p>
                </div>
              </div>
              <Toggle enabled={music} onChange={setMusic} />
            </div>

            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                  <Bell size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Push Notifications</h3>
                  <p className="text-xs text-slate-500">Reminders to maintain your streak</p>
                </div>
              </div>
              <Toggle enabled={notifications} onChange={setNotifications} />
            </div>

            <div className="flex items-center justify-between p-5">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                  <Moon size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Dark Mode</h3>
                  <p className="text-xs text-slate-500">Easier on the eyes at night</p>
                </div>
              </div>
              <Toggle enabled={darkMode} onChange={setDarkMode} />
            </div>

          </div>
        </div>

        {/* General */}
        <div>
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-3 px-4">General</h2>
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden divide-y divide-slate-100">
            
            <button className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                  <Globe size={20} />
                </div>
                <h3 className="font-bold text-slate-900">Native Language</h3>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-slate-500 font-medium">English</span>
                <span className="text-slate-300">›</span>
              </div>
            </button>

            <button className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                  <Shield size={20} />
                </div>
                <h3 className="font-bold text-slate-900">Privacy Policy</h3>
              </div>
              <span className="text-slate-300">›</span>
            </button>

            <button className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                  <FileText size={20} />
                </div>
                <h3 className="font-bold text-slate-900">Terms of Service</h3>
              </div>
              <span className="text-slate-300">›</span>
            </button>

            <button className="w-full flex items-center justify-between p-5 hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center">
                  <HelpCircle size={20} />
                </div>
                <h3 className="font-bold text-slate-900">Help & Support</h3>
              </div>
              <span className="text-slate-300">›</span>
            </button>

          </div>
        </div>

        {/* Danger Zone */}
        <div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 py-4 text-error font-bold hover:bg-error/5 rounded-2xl transition-colors mb-2"
          >
            <LogOut size={20} />
            Log Out
          </button>
          <button className="w-full text-center py-4 text-slate-400 font-bold hover:bg-slate-50 rounded-2xl transition-colors">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}

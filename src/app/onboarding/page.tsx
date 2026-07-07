"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Heart, CloudLightning, Sun, Coffee } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const moods = [
  { id: "peaceful", label: "Huzurlu", icon: Sun, color: "text-amber-400", border: "border-amber-400/30" },
  { id: "in-love", label: "Aşık", icon: Heart, color: "text-rose-400", border: "border-rose-400/30" },
  { id: "stressed", label: "Stresli", icon: CloudLightning, color: "text-indigo-400", border: "border-indigo-400/30" },
  { id: "tired", label: "Yorgun", icon: Coffee, color: "text-stone-400", border: "border-stone-400/30" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleContinue = () => {
    if (!selectedMood) return;
    setIsLoading(true);
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4">
      <div className="absolute top-1/3 left-1/4 h-[30rem] w-[30rem] rounded-full bg-primary/10 blur-[150px] mix-blend-screen pointer-events-none" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="z-10 w-full max-w-2xl text-center"
      >
        <div className="mb-12 flex flex-col items-center">
          <motion.div 
            initial={{ rotate: -180, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="mb-6 rounded-full bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur-md"
          >
            <Sparkles className="h-8 w-8 text-primary" />
          </motion.div>
          <h1 className="text-4xl font-light tracking-tight sm:text-5xl">
            Hoş Geldin, <br />
            <span className="font-semibold text-gradient mt-2 inline-block">Bugün Enerjin Nasıl?</span>
          </h1>
          <p className="mt-4 text-lg text-white/60">
            Evrenin mesajlarını almadan önce frekansımızı eşitleyelim.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {moods.map((mood, i) => {
            const isSelected = selectedMood === mood.id;
            const Icon = mood.icon;
            return (
              <motion.button
                key={mood.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                onClick={() => setSelectedMood(mood.id)}
                className={`relative flex flex-col items-center justify-center space-y-3 rounded-2xl border p-6 transition-all duration-300 ${
                  isSelected 
                    ? `bg-white/10 ${mood.border} shadow-[0_0_30px_-5px_rgba(255,255,255,0.1)] scale-105` 
                    : "border-white/5 bg-white/5 hover:bg-white/10"
                } backdrop-blur-md`}
              >
                {isSelected && (
                  <motion.div layoutId="outline" className={`absolute inset-0 rounded-2xl border-2 ${mood.border}`} />
                )}
                <Icon className={`h-8 w-8 ${isSelected ? mood.color : "text-white/40"}`} />
                <span className={`font-medium ${isSelected ? "text-white" : "text-white/60"}`}>
                  {mood.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: selectedMood ? 1 : 0 }}
          className="mt-12"
        >
          <button
            onClick={handleContinue}
            disabled={isLoading || !selectedMood}
            className="group inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground shadow-[0_0_40px_-10px_rgba(212,175,55,0.4)] transition-all hover:scale-105"
          >
            {isLoading ? (
              <span className="animate-pulse">Aura Okunuyor...</span>
            ) : (
              <>
                <span className="mr-2">Yıldızlara Geç</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </motion.div>
      </motion.div>
    </main>
  );
}

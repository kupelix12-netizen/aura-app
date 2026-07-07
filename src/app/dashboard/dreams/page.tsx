"use client";

import { motion } from "framer-motion";
import { CloudMoon, ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useReadingStore } from "@/store/readingStore";
import { LoadingAdOverlay } from "@/components/LoadingAdOverlay";

export default function DreamsPage() {
  const router = useRouter();
  const setReading = useReadingStore(state => state.setReading);
  const [dreamText, setDreamText] = useState("");
  
  const [showAd, setShowAd] = useState(false);
  const [apiReady, setApiReady] = useState(false);

  const handleRead = async () => {
    if (dreamText.length < 10) return;
    setShowAd(true);
    setApiReady(false);
    
    try {
      const res = await fetch("/api/fortune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "dream", dream: dreamText })
      });
      const data = await res.json();
      if (data.success) {
        setReading(data.data);
        setApiReady(true);
      } else {
        alert("Bağlantı koptu, tekrar deneyin.");
        setShowAd(false);
      }
    } catch (e) {
      alert("Bir hata oluştu.");
      setShowAd(false);
    }
  };

  return (
    <>
      <LoadingAdOverlay 
        isVisible={showAd} 
        isApiReady={apiReady} 
        onSkip={() => router.push("/dashboard/result")} 
      />
      <main className="relative min-h-screen px-4 pb-20 pt-10 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="absolute top-1/4 right-1/4 -z-10 h-80 w-80 rounded-full bg-purple-900/20 blur-[120px] pointer-events-none" />

        <header className="mb-12 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex mb-4 rounded-2xl bg-purple-500/10 p-4 ring-1 ring-purple-500/20 backdrop-blur-md"
          >
            <CloudMoon className="h-8 w-8 text-purple-400" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-light tracking-tight sm:text-4xl"
          >
            Gizemli <span className="font-semibold text-gradient">Rüya Okuyucusu</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-white/60"
          >
            Bilinçaltınızın sembollerini ve rüyalarınızın kadim anlamlarını keşfedin.
          </motion.p>
        </header>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-3xl p-6 sm:p-8 mb-8"
        >
          <label className="block text-white/80 font-medium mb-4 text-lg">
            Rüyanızda neler gördünüz? (Ücretsiz Tabir)
          </label>
          <textarea 
            value={dreamText}
            onChange={(e) => setDreamText(e.target.value)}
            placeholder="Örn: Ormanda yürüyordum ve aniden beyaz bir at karşıma çıktı..."
            className="w-full h-48 bg-black/40 border border-white/10 rounded-2xl p-6 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 transition-colors resize-none mb-8"
          />

          <div className="flex justify-center">
            <button
              onClick={handleRead}
              disabled={dreamText.length < 10 || showAd}
              className="group inline-flex items-center justify-center rounded-full bg-primary px-10 py-4 font-medium text-primary-foreground shadow-[0_0_30px_-5px_rgba(212,175,55,0.4)] transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
            >
              <span className="mr-2">Rüyamı Yorumla</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </main>
    </>
  );
}

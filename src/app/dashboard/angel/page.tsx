"use client";

import { motion } from "framer-motion";
import { Feather, ArrowRight, Sparkles } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useReadingStore } from "@/store/readingStore";
import { LoadingAdOverlay } from "@/components/LoadingAdOverlay";

export default function AngelCardPage() {
  const router = useRouter();
  const setReading = useReadingStore(state => state.setReading);
  
  const [showAd, setShowAd] = useState(false);
  const [apiReady, setApiReady] = useState(false);
  const [cardSelected, setCardSelected] = useState(false);

  const handleRead = async () => {
    setCardSelected(true);
    setShowAd(true);
    setApiReady(false);
    
    try {
      const res = await fetch("/api/fortune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "angel" })
      });
      const data = await res.json();
      if (data.success) {
        setReading(data.data);
        setApiReady(true);
      } else {
        alert("Bağlantı koptu, tekrar deneyin.");
        setShowAd(false);
        setCardSelected(false);
      }
    } catch (e) {
      alert("Bir hata oluştu.");
      setShowAd(false);
      setCardSelected(false);
    }
  };

  return (
    <>
      <LoadingAdOverlay 
        isVisible={showAd} 
        isApiReady={apiReady} 
        onSkip={() => router.push("/dashboard/result")} 
      />
      <main className="relative min-h-screen px-4 pb-20 pt-10 sm:px-6 lg:px-8 max-w-4xl mx-auto flex flex-col items-center">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -z-10 h-96 w-96 rounded-full bg-rose-900/20 blur-[120px] pointer-events-none" />

        <header className="mb-12 text-center w-full">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex mb-4 rounded-2xl bg-rose-500/10 p-4 ring-1 ring-rose-500/20 backdrop-blur-md"
          >
            <Feather className="h-8 w-8 text-rose-400" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-light tracking-tight sm:text-4xl"
          >
            Günlük <span className="font-semibold text-gradient">Melek Kartı</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-white/60"
          >
            Bugün evrenden almanız gereken o şifalı mesajı dinleyin. Ücretsiz kartınızı seçin.
          </motion.p>
        </header>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative w-full max-w-md mx-auto aspect-[3/4] cursor-pointer group"
          onClick={handleRead}
        >
          {/* Card Back Design */}
          <div className={`absolute inset-0 rounded-3xl border-2 border-rose-500/30 bg-gradient-to-br from-indigo-950 to-rose-950/50 shadow-[0_0_40px_rgba(244,63,94,0.15)] flex items-center justify-center transition-transform duration-500 overflow-hidden ${cardSelected ? 'scale-95 opacity-50' : 'group-hover:-translate-y-4 group-hover:shadow-[0_0_50px_rgba(244,63,94,0.3)]'}`}>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay"></div>
            <div className="absolute inset-4 border border-rose-400/20 rounded-2xl"></div>
            <div className="absolute inset-6 border border-rose-400/10 rounded-xl"></div>
            
            <div className="text-center p-8">
              <Sparkles className="h-16 w-16 text-rose-300 mx-auto mb-6 opacity-80 group-hover:opacity-100 transition-opacity" />
              <p className="text-rose-200/60 font-medium tracking-widest uppercase text-sm">Desteden Çek</p>
            </div>
          </div>
        </motion.div>
        
        <p className="mt-12 text-white/40 text-sm">Günde 1 kez ücretsiz çekim hakkınız bulunmaktadır.</p>
      </main>
    </>
  );
}

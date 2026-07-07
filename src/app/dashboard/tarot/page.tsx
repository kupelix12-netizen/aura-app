"use client";

import { motion } from "framer-motion";
import { Layers, Sparkles, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useReadingStore } from "@/store/readingStore";
import { LoadingAdOverlay } from "@/components/LoadingAdOverlay";

const cards = Array.from({ length: 12 }).map((_, i) => i);

export default function TarotPage() {
  const router = useRouter();
  const setReading = useReadingStore(state => state.setReading);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  
  const [showAd, setShowAd] = useState(false);
  const [apiReady, setApiReady] = useState(false);

  const toggleCard = (index: number) => {
    if (selectedCards.includes(index)) {
      setSelectedCards(selectedCards.filter(c => c !== index));
    } else {
      if (selectedCards.length < 3) {
        setSelectedCards([...selectedCards, index]);
      }
    }
  };

  const handleRead = async () => {
    if (selectedCards.length !== 3) return;
    setShowAd(true);
    setApiReady(false);
    try {
      const res = await fetch("/api/fortune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "tarot", cards: selectedCards })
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
      <main className="relative min-h-screen px-4 pb-20 pt-10 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="absolute top-0 right-10 -z-10 h-96 w-96 rounded-full bg-indigo-900/20 blur-[120px] pointer-events-none" />

        <header className="mb-12 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex mb-4 rounded-2xl bg-indigo-500/10 p-4 ring-1 ring-indigo-500/20 backdrop-blur-md"
          >
            <Layers className="h-8 w-8 text-indigo-400" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-light tracking-tight sm:text-4xl"
          >
            Kozmik <span className="font-semibold text-gradient">Tarot</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-white/60"
          >
            Derin bir nefes alın ve enerjinizi odaklayarak 3 kart seçin. ({selectedCards.length}/3)
          </motion.p>
        </header>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4 mb-12">
          {cards.map((card, i) => {
            const isSelected = selectedCards.includes(i);
            const selectionIndex = selectedCards.indexOf(i) + 1;
            
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => toggleCard(i)}
                className={`relative aspect-[2/3] cursor-pointer rounded-xl border transition-all duration-300 transform-gpu ${
                  isSelected 
                    ? "border-primary bg-primary/20 shadow-[0_0_15px_rgba(212,175,55,0.4)] -translate-y-4" 
                    : "border-white/10 bg-white/5 hover:border-white/30 hover:-translate-y-2"
                }`}
              >
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay"></div>
                {isSelected && (
                  <div className="absolute -top-3 -right-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-black font-bold shadow-lg">
                    {selectionIndex}
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className={`h-6 w-6 ${isSelected ? 'text-primary' : 'text-white/20'}`} />
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: selectedCards.length === 3 ? 1 : 0 }}
          className="flex justify-center"
        >
          <button
            onClick={handleRead}
            disabled={selectedCards.length !== 3 || showAd}
            className="group flex items-center justify-center rounded-full bg-primary px-10 py-4 font-medium text-primary-foreground shadow-[0_0_30px_-5px_rgba(212,175,55,0.4)] transition-all hover:scale-105 disabled:opacity-50"
          >
            <span className="mr-2">Yorumu Gör (15 Coin)</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </main>
    </>
  );
}

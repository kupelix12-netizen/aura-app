"use client";

import { motion } from "framer-motion";
import { Coffee, ArrowRight, Sparkles, ImagePlus } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useReadingStore } from "@/store/readingStore";
import { LoadingAdOverlay } from "@/components/LoadingAdOverlay";

export default function CoffeeFortunePage() {
  const router = useRouter();
  const setReading = useReadingStore(state => state.setReading);
  const [cupImage, setCupImage] = useState<string | null>(null);
  const [saucerImage, setSaucerImage] = useState<string | null>(null);
  
  // Ad and API states
  const [showAd, setShowAd] = useState(false);
  const [apiReady, setApiReady] = useState(false);

  const handleCupUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setCupImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSaucerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSaucerImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = async () => {
    if (!cupImage) return;
    setShowAd(true);
    setApiReady(false);
    try {
      const res = await fetch("/api/fortune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "coffee" })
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
        <div className="absolute top-20 left-0 -z-10 h-72 w-72 rounded-full bg-amber-700/10 blur-[100px] pointer-events-none" />

        <header className="mb-12 text-center">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex mb-4 rounded-2xl bg-amber-500/10 p-4 ring-1 ring-amber-500/20 backdrop-blur-md"
          >
            <Coffee className="h-8 w-8 text-amber-500" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-3xl font-light tracking-tight sm:text-4xl"
          >
            Kahve <span className="font-semibold text-gradient">Falı</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-white/60"
          >
            Fincanınızdaki telveler evrensel mesajlara dönüşsün. Kadim bilgeliğe hazır olun.
          </motion.p>
        </header>

        <div className="grid gap-8 md:grid-cols-2">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all hover:bg-white/10"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-medium text-white">Fincan Fotoğrafı</h3>
              <span className="text-xs text-amber-500 font-medium px-2 py-1 rounded-full bg-amber-500/10">Zorunlu</span>
            </div>
            
            <label className="flex h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/20 bg-black/20 transition-all hover:border-amber-500/50 hover:bg-black/40 relative overflow-hidden group">
              {cupImage ? (
                <img src={cupImage} alt="Cup" className="absolute inset-0 h-full w-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
              ) : (
                <>
                  <ImagePlus className="mb-3 h-8 w-8 text-white/40 group-hover:text-amber-400 transition-colors" />
                  <span className="text-sm text-white/60">Fotoğraf seç veya sürükle</span>
                </>
              )}
              <input type="file" accept="image/*" className="hidden" onChange={handleCupUpload} />
            </label>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all hover:bg-white/10"
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-medium text-white">Tabak Fotoğrafı</h3>
              <span className="text-xs text-white/40 font-medium px-2 py-1 rounded-full bg-white/5">Opsiyonel</span>
            </div>
            
            <label className="flex h-48 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-white/20 bg-black/20 transition-all hover:border-amber-500/50 hover:bg-black/40 relative overflow-hidden group">
              {saucerImage ? (
                <img src={saucerImage} alt="Saucer" className="absolute inset-0 h-full w-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
              ) : (
                <>
                  <ImagePlus className="mb-3 h-8 w-8 text-white/40 group-hover:text-amber-400 transition-colors" />
                  <span className="text-sm text-white/60">Fotoğraf seç veya sürükle</span>
                </>
              )}
              <input type="file" accept="image/*" className="hidden" onChange={handleSaucerUpload} />
            </label>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 flex justify-center"
        >
          <button
            onClick={handleSubmit}
            disabled={!cupImage || showAd}
            className="group relative flex items-center justify-center overflow-hidden rounded-full bg-primary px-10 py-4 font-medium text-primary-foreground shadow-[0_0_30px_-5px_rgba(212,175,55,0.3)] transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
          >
            <span className="mr-2">Yorumla (10 Coin)</span>
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </main>
    </>
  );
}

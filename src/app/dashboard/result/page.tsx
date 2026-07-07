"use client";

import { motion } from "framer-motion";
import { Sparkles, Share2, Heart, ArrowLeft } from "lucide-react";
import { useEffect } from "react";
import Link from "next/link";
import { useReadingStore } from "@/store/readingStore";
import { useRouter } from "next/navigation";

export default function ResultPage() {
  const router = useRouter();
  const currentReading = useReadingStore(state => state.currentReading);

  useEffect(() => {
    if (!currentReading) {
      router.push("/dashboard");
    }
  }, [currentReading, router]);

  if (!currentReading) return null;

  return (
    <main className="relative min-h-screen px-4 pb-20 pt-8 sm:px-6 lg:px-8 max-w-3xl mx-auto">
      {/* Background glow */}
      <div className="absolute top-0 right-0 -z-10 h-[40rem] w-[40rem] rounded-full bg-primary/5 blur-[120px] mix-blend-screen pointer-events-none" />

      <header className="mb-8 flex items-center justify-between">
        <Link href="/dashboard" className="inline-flex items-center text-sm font-medium text-white/60 hover:text-white transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Ana Menüye Dön
        </Link>
        <div className="flex items-center space-x-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur-md">
          <Sparkles className="h-3 w-3 text-primary" />
          <span>{currentReading.persona}</span>
        </div>
      </header>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-6 sm:p-10 mb-8"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl sm:text-4xl font-light tracking-tight mb-2">
            {currentReading.title.split(' ')[0]} <span className="font-semibold text-gradient">{currentReading.title.split(' ').slice(1).join(' ')}</span>
          </h1>
          <p className="text-white/60">Evrenin size mesajı hazır.</p>
        </div>

        {/* Text Content */}
        <div className="prose prose-invert max-w-none text-white/80 space-y-6 text-lg leading-relaxed font-light whitespace-pre-wrap">
          {currentReading.text}
        </div>

        <div className="mt-12 flex items-center justify-center space-x-4 border-t border-white/10 pt-8">
          <button className="flex items-center space-x-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10">
            <Heart className="h-4 w-4" />
            <span>Arşive Kaydet</span>
          </button>
          <button className="flex items-center space-x-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10">
            <Share2 className="h-4 w-4" />
            <span>Paylaş</span>
          </button>
        </div>
      </motion.div>
    </main>
  );
}

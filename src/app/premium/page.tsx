"use client";

import { motion } from "framer-motion";
import { Sparkles, Crown, Check, ArrowLeft, Infinity, Zap, EyeOff } from "lucide-react";
import Link from "next/link";

const features = [
  { icon: Infinity, title: "Sınırsız Analiz", desc: "Günde 1 fal limiti kalkar. İstediğiniz kadar kahve falı ve tarot açılımı yaptırın." },
  { icon: Zap, title: "Beklemek Yok", desc: "Falınız 5 saniyelik reklam molasına takılmaz, saniyeler içinde anında yorumlanır." },
  { icon: EyeOff, title: "Reklamsız Deneyim", desc: "Arayüzde ve bekleme ekranlarında sponsorlu içerikleri tamamen kaldırın." },
  { icon: Sparkles, title: "İleri Seviye Kilitleri", desc: "Karmik dersler, partner uyumu ve yıllık detaylı öngörü analizlerinin kilidini açın." }
];

export default function PremiumPage() {
  return (
    <main className="relative min-h-screen px-4 pb-20 pt-8 sm:px-6 lg:px-8 max-w-5xl mx-auto selection:bg-primary/30">
      <div className="absolute top-0 right-0 -z-10 h-[50rem] w-[50rem] rounded-full bg-primary/10 blur-[150px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 left-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-purple-900/20 blur-[120px] mix-blend-screen pointer-events-none" />

      <header className="mb-12 flex items-center justify-between">
        <Link href="/dashboard" className="inline-flex items-center text-sm font-medium text-white/60 hover:text-white transition-colors">
          <ArrowLeft className="mr-2 h-4 w-4" /> Ana Menü
        </Link>
        <div className="flex items-center space-x-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs text-primary font-medium backdrop-blur-md">
          <Crown className="h-4 w-4" />
          <span>Aura VIP</span>
        </div>
      </header>

      <div className="text-center mb-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center justify-center p-4 rounded-full bg-primary/10 border border-primary/20 mb-6"
        >
          <Crown className="h-10 w-10 text-primary drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]" />
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-6xl font-bold tracking-tight mb-4 text-white"
        >
          Aura <span className="text-gradient">Premium</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-white/60 max-w-2xl mx-auto"
        >
          Kozmik yolculuğunuzu bir üst boyuta taşıyın. Beklemeyin, kısıtlanmayın, tüm evrensel mesajların kilidini açın.
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="space-y-8"
        >
          {features.map((feature, idx) => (
            <div key={idx} className="flex items-start space-x-4">
              <div className="flex-shrink-0 h-12 w-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mt-1">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-white/60 leading-relaxed">{feature.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-purple-500/20 rounded-[3rem] blur-xl transform rotate-3"></div>
          <div className="relative glass-card rounded-[3rem] p-8 sm:p-12 border border-primary/30 bg-black/60 backdrop-blur-xl">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-black font-bold px-6 py-2 rounded-full shadow-[0_0_20px_rgba(212,175,55,0.5)]">
              En Popüler Seçim
            </div>
            
            <div className="text-center mb-8 mt-4">
              <h3 className="text-2xl font-medium text-white mb-2">1 Aylık VIP Erişim</h3>
              <div className="flex items-end justify-center space-x-2">
                <span className="text-5xl font-bold text-white">₺100</span>
                <span className="text-white/50 mb-1">/ay</span>
              </div>
              <p className="text-sm text-primary mt-2">Günde sadece bir kahve parasına!</p>
            </div>

            <ul className="space-y-4 mb-8">
              {[
                "Günlük sınırsız astroloji yorumu",
                "Sınırsız kahve ve tarot açılımı",
                "Öncelikli kozmik bağlantı (Sıfır bekleme)",
                "Tüm reklamların kaldırılması",
                "İkili uyum analizi kilit açılımı"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-white/80">
                  <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <button className="w-full bg-primary text-primary-foreground font-bold text-lg py-5 rounded-2xl hover:scale-105 transition-all shadow-[0_0_30px_rgba(212,175,55,0.4)] relative overflow-hidden group">
              <span className="relative z-10">Premium'a Yükselt</span>
              <div className="absolute inset-0 bg-white/20 transform -translate-x-full group-hover:translate-x-full transition-transform duration-500"></div>
            </button>
            <p className="text-center text-xs text-white/40 mt-4">
              Satın alma işlemleri 256-bit şifreleme ile korunmaktadır. İstediğiniz zaman iptal edebilirsiniz.
            </p>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

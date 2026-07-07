"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Şimdilik UI test edilebilmesi için backend'i simüle edip direkt onboarding'e atıyoruz.
    setTimeout(() => {
      setIsLoading(false);
      router.push("/onboarding");
    }, 1000);
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center p-4">
      {/* Mystic Background */}
      <div className="absolute top-0 right-0 h-[40rem] w-[40rem] rounded-full bg-purple-900/10 blur-[120px] mix-blend-screen" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="glass-card z-10 w-full max-w-md rounded-3xl p-8 sm:p-10"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-4 rounded-full bg-primary/10 p-3">
            <Sparkles className="h-6 w-6 text-primary" />
          </div>
          <h2 className="text-3xl font-light tracking-tight text-white">
            Kozmik Ağ'a <span className="font-semibold text-gradient">Giriş Yap</span>
          </h2>
          <p className="mt-2 text-sm text-white/60">
            Enerjinizi eşleştirmek ve size özel falları görmek için giriş yapın.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-white/80">E-posta Adresi</label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="yildiztozu@evren.com"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/30 outline-none transition-all focus:border-primary/50 focus:ring-1 focus:ring-primary/50"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="group relative flex w-full items-center justify-center overflow-hidden rounded-xl bg-primary px-8 py-3.5 font-medium text-primary-foreground shadow-[0_0_20px_-5px_rgba(212,175,55,0.4)] transition-all hover:scale-[1.02] disabled:opacity-70 disabled:hover:scale-100"
          >
            {isLoading ? (
              <span className="animate-pulse">Bağlantı Kuruluyor...</span>
            ) : (
              <>
                <span className="mr-2">Yıldızlara Bağlan</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-white/50">
          Veya Google ile hızlıca devam edin
        </div>

        <div className="mt-6 text-center text-xs text-white/40">
          Devam ederek <Link href="#" className="underline hover:text-white/80">Gizlilik Politikası</Link>'nı kabul etmiş olursunuz.
        </div>
      </motion.div>
    </main>
  );
}

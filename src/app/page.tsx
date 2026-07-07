"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Mail, Phone, Lock, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/authStore";

export default function Home() {
  const router = useRouter();
  const login = useAuthStore(state => state.login);
  
  const [activeTab, setActiveTab] = useState<"email" | "phone" | "google">("google");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"input" | "otp">("input"); // For phone login
  const [isLoading, setIsLoading] = useState(false);

  const handleSimulateLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      login({
        id: "mock-user-123",
        email: activeTab === "email" ? email : "googleuser@example.com",
        phone: activeTab === "phone" ? phone : undefined,
        name: "Yıldız Tozu",
        isPremium: false
      });
      router.push("/dashboard");
    }, 1500);
  };

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === "input") {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
        setStep("otp");
      }, 1000);
    } else {
      handleSimulateLogin();
    }
  };

  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Premium Background */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-background to-background"></div>
      <div className="absolute top-1/2 left-1/2 -z-10 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[120px]"></div>

      <div className="w-full max-w-md">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex mb-6 items-center justify-center rounded-full bg-primary/10 p-4 ring-1 ring-primary/20 backdrop-blur-md">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-light tracking-tight mb-4">
            Aura <span className="font-semibold text-gradient">Kozmoz</span>
          </h1>
          <p className="text-white/60 text-lg">Evrensel rehberiniz sizi bekliyor.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-[2rem] p-6 sm:p-8 overflow-hidden relative"
        >
          {/* Tabs */}
          <div className="flex bg-black/40 rounded-full p-1 mb-8">
            <button 
              onClick={() => {setActiveTab("google"); setStep("input");}}
              className={`flex-1 text-sm font-medium py-2.5 rounded-full transition-all ${activeTab === "google" ? "bg-white/10 text-white shadow-lg" : "text-white/40 hover:text-white/60"}`}
            >
              Google
            </button>
            <button 
              onClick={() => {setActiveTab("email"); setStep("input");}}
              className={`flex-1 text-sm font-medium py-2.5 rounded-full transition-all ${activeTab === "email" ? "bg-white/10 text-white shadow-lg" : "text-white/40 hover:text-white/60"}`}
            >
              E-Posta
            </button>
            <button 
              onClick={() => {setActiveTab("phone"); setStep("input");}}
              className={`flex-1 text-sm font-medium py-2.5 rounded-full transition-all ${activeTab === "phone" ? "bg-white/10 text-white shadow-lg" : "text-white/40 hover:text-white/60"}`}
            >
              Telefon
            </button>
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "google" && (
              <motion.div key="google" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}>
                <button 
                  onClick={handleSimulateLogin}
                  disabled={isLoading}
                  className="w-full flex items-center justify-center space-x-3 bg-white text-black font-semibold py-4 rounded-xl hover:bg-white/90 transition-colors disabled:opacity-70"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                  </svg>
                  <span>Google ile Devam Et</span>
                </button>
                <p className="text-center text-xs text-white/40 mt-6">Google hesabınızla tek tıkla güvenli giriş yapın.</p>
              </motion.div>
            )}

            {activeTab === "email" && (
              <motion.form key="email" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} onSubmit={(e) => { e.preventDefault(); handleSimulateLogin(); }}>
                <div className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                    <input 
                      type="email" required placeholder="E-Posta Adresi"
                      value={email} onChange={e => setEmail(e.target.value)}
                      className="w-full bg-black/20 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-white/40 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                    <input 
                      type="password" required placeholder="Şifre"
                      value={password} onChange={e => setPassword(e.target.value)}
                      className="w-full bg-black/20 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-white/40 focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                  <button 
                    disabled={isLoading}
                    className="w-full bg-primary text-black font-semibold py-4 rounded-xl hover:scale-[1.02] transition-transform flex justify-center items-center"
                  >
                    {isLoading ? <Sparkles className="animate-spin h-5 w-5" /> : "Giriş Yap / Kayıt Ol"}
                  </button>
                </div>
              </motion.form>
            )}

            {activeTab === "phone" && (
              <motion.form key="phone" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }} onSubmit={handlePhoneSubmit}>
                <div className="space-y-4">
                  {step === "input" ? (
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                      <input 
                        type="tel" required placeholder="5XX XXX XX XX"
                        value={phone} onChange={e => setPhone(e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-xl pl-12 pr-4 py-4 text-white placeholder-white/40 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  ) : (
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
                      <input 
                        type="text" required placeholder="SMS Kodunu Girin (0000)"
                        value={otp} onChange={e => setOtp(e.target.value)}
                        className="w-full bg-primary/10 border border-primary/30 rounded-xl pl-12 pr-4 py-4 text-white placeholder-white/40 focus:outline-none focus:border-primary transition-colors"
                      />
                    </div>
                  )}
                  
                  <button 
                    disabled={isLoading}
                    className="w-full bg-primary text-black font-semibold py-4 rounded-xl hover:scale-[1.02] transition-transform flex justify-center items-center space-x-2"
                  >
                    {isLoading ? <Sparkles className="animate-spin h-5 w-5" /> : (
                      <>
                        <span>{step === "input" ? "SMS Gönder" : "Doğrula ve Gir"}</span>
                        <ChevronRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>

        <p className="text-center text-xs text-white/40 mt-8">
          Devam ederek <a href="#" className="underline hover:text-white">Kullanım Koşullarını</a> ve <a href="#" className="underline hover:text-white">Gizlilik Politikasını</a> kabul etmiş olursunuz.
        </p>
      </div>
    </main>
  );
}

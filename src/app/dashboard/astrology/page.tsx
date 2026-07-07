"use client";

import { motion } from "framer-motion";
import { Moon, Star, ArrowRight, Sparkles, User, Calendar, MapPin, Clock, Heart, Briefcase, Activity, Settings, Users, Compass, Eye } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useReadingStore } from "@/store/readingStore";
import { useProfileStore } from "@/store/profileStore";
import { LoadingAdOverlay } from "@/components/LoadingAdOverlay";

const categories = [
  { id: "birth_chart", title: "Doğum Haritası", desc: "Genel yaşam, ev dağılımları ve potansiyeller.", icon: Compass, color: "text-blue-400", bg: "bg-blue-500/10" },
  { id: "love_relationship", title: "Aşk ve İlişki", desc: "Mevcut durumunuz ve 2026 aşk hayatınız.", icon: Heart, color: "text-rose-400", bg: "bg-rose-500/10" },
  { id: "career_finance", title: "Kariyer & Para", desc: "Uygun meslekler, finansal öngörüler.", icon: Briefcase, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { id: "yearly_2026", title: "2026 Yıllık Fal", desc: "Yılın tüm aylarının şans ve risk haritası.", icon: Calendar, color: "text-amber-400", bg: "bg-amber-500/10" },
  { id: "personality", title: "Kişilik Analizi", desc: "Gerçek benliğiniz ve gizli yetenekleriniz.", icon: User, color: "text-indigo-400", bg: "bg-indigo-500/10" },
  { id: "partner_compatibility", title: "İkili Uyum", desc: "Partnerinizle astrolojik sinastri uyumu.", icon: Users, color: "text-pink-400", bg: "bg-pink-500/10" },
  { id: "job_change", title: "Girişim & İş Değişimi", desc: "Kariyer sıçraması için en uygun dönemler.", icon: Activity, color: "text-cyan-400", bg: "bg-cyan-500/10" },
  { id: "health", title: "Sağlık Astrokartı", desc: "Bedensel hassasiyetleriniz ve ruhsal durum.", icon: Star, color: "text-teal-400", bg: "bg-teal-500/10" },
  { id: "advanced_analysis", title: "İleri Seviye", desc: "Gezegen açıları ve karmik dersler (Teknik).", icon: Eye, color: "text-violet-400", bg: "bg-violet-500/10" },
];

export default function AstrologyPage() {
  const router = useRouter();
  const setReading = useReadingStore(state => state.setReading);
  const { profile, setProfile } = useProfileStore();
  
  const [step, setStep] = useState(profile?.birthDate ? 2 : 1);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // Form States
  const [formData, setFormData] = useState({
    name: profile?.name || "",
    gender: profile?.gender || "Kadın",
    birthDate: profile?.birthDate || "",
    birthTime: profile?.birthTime || "",
    birthPlace: profile?.birthPlace || "",
    currentStatus: profile?.currentStatus || ""
  });

  const [showAd, setShowAd] = useState(false);
  const [apiReady, setApiReady] = useState(false);

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setProfile(formData);
    setStep(2);
  };

  const handleRead = async () => {
    if (!selectedCategory) return;
    setShowAd(true);
    setApiReady(false);
    
    try {
      const res = await fetch("/api/fortune", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          type: "astrology_advanced", 
          category: selectedCategory,
          profile: profile
        })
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
        <div className="absolute top-1/4 left-1/4 -z-10 h-80 w-80 rounded-full bg-blue-900/20 blur-[120px] pointer-events-none" />

        <header className="mb-12 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex mb-4 rounded-2xl bg-blue-500/10 p-4 ring-1 ring-blue-500/20 backdrop-blur-md"
          >
            <Moon className="h-8 w-8 text-blue-400" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-light tracking-tight sm:text-4xl"
          >
            Kozmik <span className="font-semibold text-gradient">Analiz Merkezi</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-white/60"
          >
            {step === 1 ? "Size özel eşsiz analizler için doğum bilgilerinizi tamamlayın." : "Hangi konuda evrensel rehberlik almak istiyorsunuz?"}
          </motion.p>
        </header>

        <motion.div 
          key={step}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-6 sm:p-8 mb-8"
        >
          {step === 1 ? (
            <form onSubmit={handleProfileSubmit} className="max-w-xl mx-auto space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-white/60 mb-2">İsim</label>
                  <input required value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Adınız" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-white/60 mb-2">Cinsiyet</label>
                  <select value={formData.gender} onChange={e=>setFormData({...formData, gender: e.target.value})} className="w-full bg-[#1a1b26] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors">
                    <option>Kadın</option>
                    <option>Erkek</option>
                    <option>Belirtmek İstemiyorum</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-white/60 mb-2">Doğum Tarihi</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                    <input required value={formData.birthDate} onChange={e=>setFormData({...formData, birthDate: e.target.value})} type="date" className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-white/60 mb-2">Doğum Saati</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                    <input value={formData.birthTime} onChange={e=>setFormData({...formData, birthTime: e.target.value})} type="time" className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" />
                  </div>
                  <p className="text-xs text-white/40 mt-1">Emin değilseniz boş bırakın.</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/60 mb-2">Doğum Yeri</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/40" />
                  <input required value={formData.birthPlace} onChange={e=>setFormData({...formData, birthPlace: e.target.value})} type="text" className="w-full bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="Şehir, Ülke" />
                </div>
              </div>

              <button type="submit" className="w-full bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-xl hover:scale-[1.02] transition-transform shadow-lg">
                Yıldız Haritamı Oluştur
              </button>
            </form>
          ) : (
            <>
              <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
                <div className="flex items-center space-x-3">
                  <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30">
                    <Star className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white">{profile?.name}</h3>
                    <p className="text-xs text-white/60">{profile?.birthDate} | {profile?.birthPlace}</p>
                  </div>
                </div>
                <button onClick={() => setStep(1)} className="text-xs text-primary hover:underline">Düzenle</button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {categories.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  const Icon = cat.icon;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`relative flex flex-col p-5 rounded-2xl border transition-all duration-300 text-left ${
                        isSelected 
                          ? "border-primary bg-primary/10 shadow-[0_0_20px_rgba(212,175,55,0.15)] -translate-y-1" 
                          : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10"
                      }`}
                    >
                      <div className={`mb-4 p-3 rounded-xl inline-block ${cat.bg}`}>
                        <Icon className={`h-6 w-6 ${cat.color}`} />
                      </div>
                      <h4 className={`font-semibold mb-1 ${isSelected ? "text-primary" : "text-white"}`}>{cat.title}</h4>
                      <p className="text-xs text-white/50 leading-relaxed">{cat.desc}</p>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-center border-t border-white/10 pt-8 mt-4">
                <button
                  onClick={handleRead}
                  disabled={!selectedCategory || showAd}
                  className="group inline-flex items-center justify-center rounded-full bg-primary px-8 py-4 font-medium text-primary-foreground shadow-[0_0_30px_-5px_rgba(212,175,55,0.4)] transition-all hover:scale-105 disabled:opacity-50 disabled:hover:scale-100"
                >
                  <span className="mr-2">Derin Analizi Başlat (Ücretsiz)</span>
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </>
          )}
        </motion.div>
      </main>
    </>
  );
}

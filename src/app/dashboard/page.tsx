"use client";

import { motion } from "framer-motion";
import { Coffee, Layers, Moon, Sparkles, Star, Feather, CloudMoon } from "lucide-react";
import Link from "next/link";
import { useAuthStore } from "@/store/authStore";

const features = [
  {
    title: "Kahve Falı",
    description: "Fincanınızdaki telvelerin gizli evrensel mesajlarını okuyun.",
    icon: Coffee,
    href: "/dashboard/coffee",
    color: "text-amber-500",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    glow: "group-hover:shadow-[0_0_30px_rgba(245,158,11,0.2)]"
  },
  {
    title: "Kozmik Tarot",
    description: "Geçmiş, şimdi ve geleceğin kapılarını tarot kartlarıyla aralayın.",
    icon: Layers,
    href: "/dashboard/tarot",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    glow: "group-hover:shadow-[0_0_30px_rgba(99,102,241,0.2)]"
  },
  {
    title: "Astroloji Merkezi",
    description: "Kişisel doğum haritanız ve yıldızların bugünkü konumu.",
    icon: Moon,
    href: "/dashboard/astrology",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    glow: "group-hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]"
  },
  {
    title: "Günlük Melek Kartı",
    description: "Bugün evrenden almanız gereken o şifalı mesajı çekin.",
    icon: Feather,
    href: "/dashboard/angel",
    color: "text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    glow: "group-hover:shadow-[0_0_30px_rgba(251,113,133,0.2)]"
  },
  {
    title: "Rüya Okuyucusu",
    description: "Bilinçaltınızın sembollerini kadim rüya rehberine anlattırın.",
    icon: CloudMoon,
    href: "/dashboard/dreams",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    glow: "group-hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]"
  }
];

export default function Dashboard() {
  const user = useAuthStore(state => state.user);

  return (
    <main className="relative min-h-screen px-4 pb-20 pt-10 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Background Orbs */}
      <div className="absolute top-0 right-0 -z-10 h-[40rem] w-[40rem] rounded-full bg-primary/5 blur-[120px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 left-0 -z-10 h-[40rem] w-[40rem] rounded-full bg-indigo-900/10 blur-[120px] mix-blend-screen pointer-events-none" />

      <header className="mb-16 flex items-end justify-between">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl sm:text-4xl font-light tracking-tight">
            Hoş Geldin, <span className="font-semibold text-gradient">{user?.name || "Ruh"}</span>
          </h1>
          <p className="mt-2 text-white/60 text-lg">Bugün evren sana hangi kapıları açacak?</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="hidden sm:flex"
        >
          <Link href="/premium" className="flex items-center space-x-2 rounded-full border border-primary/30 bg-primary/10 px-6 py-3 backdrop-blur-md hover:bg-primary/20 hover:scale-105 transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)]">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-semibold text-primary">Aura VIP'ye Geç</span>
          </Link>
        </motion.div>
      </header>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, i) => (
          <Link href={feature.href} key={i}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-[2rem] border ${feature.border} bg-white/5 p-8 backdrop-blur-md transition-all hover:-translate-y-1 hover:bg-white/10 ${feature.glow}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              
              <div className={`mb-6 inline-flex rounded-2xl ${feature.bg} p-4 ring-1 ${feature.border}`}>
                <feature.icon className={`h-8 w-8 ${feature.color}`} />
              </div>
              
              <h3 className="mb-2 text-2xl font-semibold text-white">{feature.title}</h3>
              <p className="text-white/60 leading-relaxed">{feature.description}</p>
            </motion.div>
          </Link>
        ))}
      </div>
    </main>
  );
}

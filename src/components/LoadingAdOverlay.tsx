import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Crown } from "lucide-react";
import { useEffect, useState } from "react";

interface Props {
  isVisible: boolean;
  isApiReady: boolean;
  onSkip: () => void;
}

export function LoadingAdOverlay({ isVisible, isApiReady, onSkip }: Props) {
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (isVisible) {
      setCountdown(5);
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isVisible]);

  const canSkip = countdown === 0 && isApiReady;

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4"
      >
        <div className="absolute top-6 right-6 text-white z-50">
          {canSkip ? (
            <button 
              onClick={onSkip} 
              className="group flex items-center space-x-2 bg-primary/20 px-6 py-3 rounded-full hover:bg-primary/30 transition-all border border-primary/50 text-sm font-medium hover:scale-105 text-primary"
            >
              <span className="text-white">Sonucu Gör</span>
              <X className="h-4 w-4 transition-transform group-hover:rotate-90 text-white" />
            </button>
          ) : (
            <div className="flex items-center space-x-3 bg-black/60 px-6 py-3 rounded-full border border-white/10 text-sm font-medium backdrop-blur-md">
              {!isApiReady ? (
                 <>
                   <Sparkles className="h-4 w-4 animate-spin text-primary" />
                   <span className="text-white/80">Falınız Hazırlanıyor...</span>
                 </>
              ) : (
                 <>
                   <span className="text-white/60">Reklamı geçmek için:</span>
                   <span className="text-primary font-bold text-lg">{countdown}</span>
                 </>
              )}
            </div>
          )}
        </div>

        {/* Ad Content */}
        <motion.div 
          initial={{ scale: 0.9, y: 20 }}
          animate={{ scale: 1, y: 0 }}
          className="max-w-2xl w-full relative"
        >
          <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-white/40 text-xs tracking-[0.2em] uppercase font-medium">
            Sponsorlu / Premium Tanıtım
          </div>
          
          <div className="relative overflow-hidden rounded-[2rem] border border-primary/20 bg-gradient-to-br from-indigo-950 via-purple-900/40 to-black p-10 text-center shadow-[0_0_50px_-10px_rgba(212,175,55,0.15)]">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="mb-6 p-4 rounded-full bg-primary/10 border border-primary/20 inline-block">
                <Crown className="h-12 w-12 text-primary drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]" />
              </div>
              
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
                Beklemeyi Bırakın, <br className="hidden sm:block" />
                <span className="text-gradient">Aura Premium'a Geçin</span>
              </h2>
              
              <p className="text-white/70 text-lg mb-8 max-w-lg mx-auto leading-relaxed">
                Premium üyeler fallarını <strong>anında</strong> okutur, günlük sınırsız yorum hakkına sahip olur ve hiçbir reklamla karşılaşmazlar.
              </p>
              
              <button 
                onClick={() => window.open("/premium", "_blank")}
                className="bg-primary text-primary-foreground font-semibold px-8 py-4 rounded-full hover:scale-105 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)]"
              >
                Ayrıcalıkları İncele
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

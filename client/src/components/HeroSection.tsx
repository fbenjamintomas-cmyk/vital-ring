/*
 * HeroSection — Obsidian Luxe
 * Pantalla completa con anillo 3D CSS que rota al scroll.
 * Fondo negro puro con la imagen del producto como fondo sutil.
 * Al bajar, todo se desvanece para revelar el contenido.
 */
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { IMAGES, STATS } from "@/lib/constants";

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Parallax for background image
  const bgY = scrollY * 0.3;
  const bgOpacity = Math.max(0.3 - scrollY * 0.0004, 0);
  // Content fade
  const contentOpacity = scrollY < 250 ? 1 : Math.max(1 - (scrollY - 250) * 0.005, 0);
  // Ring rotation — smoother and more dramatic
  const ringRotation = scrollY * 0.8;
  const ringTilt = 15 + scrollY * 0.03;
  const ringScale = scrollY < 200 ? 1 + scrollY * 0.0005 : Math.max(1.1 - (scrollY - 200) * 0.003, 0.4);
  const ringOpacity = scrollY < 350 ? 1 : Math.max(1 - (scrollY - 350) * 0.005, 0);
  const ringGlow = Math.min(scrollY * 0.15, 30);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="relative min-h-[200vh] bg-[#050505]">
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Background product image — very subtle */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transform: `translateY(${bgY}px)`, opacity: bgOpacity }}
        >
          <img
            src={IMAGES.premiumV1}
            alt=""
            className="w-full h-full object-contain object-center scale-125"
          />
          <div className="absolute inset-0 bg-[#050505]/50" />
        </div>

        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/30 via-transparent to-[#050505] pointer-events-none z-[1]" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none z-[2]" />

        {/* 3D Ring CSS animation — positioned bottom center */}
        <div
          className="absolute bottom-[6%] left-1/2 z-[5] pointer-events-none"
          style={{
            opacity: ringOpacity,
            transform: `translateX(-50%) scale(${ringScale})`,
            transition: "opacity 0.1s linear",
          }}
        >
          <div
            className="relative w-[140px] h-[140px] md:w-[180px] md:h-[180px]"
            style={{ perspective: "800px" }}
          >
            {/* Outer ring */}
            <div
              className="absolute inset-0 rounded-full"
              style={{
                transform: `rotateX(${ringTilt}deg) rotateY(${ringRotation}deg)`,
                border: "7px solid transparent",
                borderImage: "linear-gradient(135deg, #C9A96E 0%, #E8D5A8 40%, #C9A96E 60%, #8B7340 100%) 1",
                borderRadius: "50%",
                boxShadow: `0 0 ${20 + ringGlow}px rgba(201,169,110,${0.15 + ringGlow * 0.005}), 
                             0 0 ${40 + ringGlow * 2}px rgba(201,169,110,${0.05 + ringGlow * 0.002}),
                             inset 0 0 15px rgba(201,169,110,0.03)`,
              }}
            />
            {/* Inner ring for depth */}
            <div
              className="absolute inset-[6px] rounded-full"
              style={{
                transform: `rotateX(${ringTilt}deg) rotateY(${ringRotation}deg)`,
                border: "2px solid rgba(201,169,110,0.15)",
                background: "radial-gradient(ellipse at 30% 30%, rgba(255,255,255,0.04) 0%, transparent 70%)",
              }}
            />
          </div>
        </div>

        {/* Main content */}
        <div
          className="relative z-10 h-full flex flex-col items-center justify-center px-4"
          style={{ opacity: contentOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-8"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C9A96E]/20 bg-[#C9A96E]/[0.06] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#C9A96E] animate-pulse" />
              <span className="text-sm font-medium text-[#C9A96E] tracking-wide">
                N.1 en Chile — {STATS.clientesFelices.toLocaleString("es-CL")}+ clientes satisfechos
              </span>
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-display text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight leading-[1.05] mb-6 text-center"
          >
            <span className="text-white">Tu salud.</span>
            <br />
            <span className="text-gold-gradient">En tu dedo.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-lg md:text-xl text-white/50 max-w-xl mx-auto mb-10 leading-relaxed text-center"
          >
            Monitorea frecuencia cardiaca, oxigeno en sangre, sueno y actividad
            desde un anillo de titanio ultraligero. Sin suscripciones.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => scrollTo("pricing")}
              className="px-8 py-4 bg-gradient-to-r from-[#C9A96E] to-[#B8944F] text-black font-semibold rounded-lg text-base hover:from-[#D4B87A] hover:to-[#C9A96E] transition-all duration-300 glow-gold"
            >
              Ver Ofertas
            </button>
            <button
              onClick={() => scrollTo("features")}
              className="px-8 py-4 border border-white/15 text-white/80 font-medium rounded-lg text-base hover:border-white/30 hover:text-white transition-all duration-300 backdrop-blur-sm"
            >
              Conocer Funciones
            </button>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-6 md:gap-10 text-sm text-white/40"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-[#C9A96E]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span>{STATS.calificacion} / 5</span>
            </div>
            <div className="w-px h-4 bg-white/10" />
            <span>{STATS.resenasVerificadas} resenas verificadas</span>
            <div className="w-px h-4 bg-white/10 hidden sm:block" />
            <span className="hidden sm:block">Envio gratis a todo Chile</span>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        {scrollY < 80 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
          >
            <span className="text-[10px] text-white/20 tracking-[0.3em] uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-5 h-8 rounded-full border border-white/10 flex items-start justify-center p-1.5"
            >
              <div className="w-1 h-1.5 rounded-full bg-[#C9A96E]" />
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}

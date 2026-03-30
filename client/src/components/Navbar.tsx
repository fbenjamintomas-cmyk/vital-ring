/*
 * Navbar — Obsidian Luxe
 * Barra de navegación fija, transparente con blur, transición a sólida al scroll.
 * Logo tipográfico "VitalRing" en blanco con acento dorado.
 */
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        {/* Logo */}
        <button onClick={() => scrollTo("hero")} className="flex items-center gap-1">
          <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-white">
            Vital
          </span>
          <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-gold-gradient">
            Ring
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "Funciones", id: "features" },
            { label: "Colores", id: "colors" },
            { label: "Ofertas", id: "pricing" },
            { label: "Resenas", id: "reviews" },
            { label: "Preguntas", id: "faq" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="text-sm font-medium text-white/60 hover:text-white transition-colors duration-300 tracking-wide"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("pricing")}
            className="px-5 py-2.5 bg-gradient-to-r from-[#C9A96E] to-[#B8944F] text-black text-sm font-semibold rounded-lg hover:from-[#D4B87A] hover:to-[#C9A96E] transition-all duration-300 glow-gold"
          >
            Comprar Ahora
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-white/5 px-4 pb-6 pt-4"
        >
          {[
            { label: "Funciones", id: "features" },
            { label: "Colores", id: "colors" },
            { label: "Ofertas", id: "pricing" },
            { label: "Resenas", id: "reviews" },
            { label: "Preguntas", id: "faq" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="block w-full text-left py-3 text-base font-medium text-white/70 hover:text-white transition-colors border-b border-white/5"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("pricing")}
            className="mt-4 w-full px-5 py-3 bg-gradient-to-r from-[#C9A96E] to-[#B8944F] text-black text-sm font-semibold rounded-lg"
          >
            Comprar Ahora
          </button>
        </motion.div>
      )}
    </motion.nav>
  );
}

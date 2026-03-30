/*
 * ColorsSection — Obsidian Luxe
 * Muestra los 3 colores del anillo con imágenes reales del producto.
 * Hover con efecto de escala y glow sutil.
 */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IMAGES } from "@/lib/constants";

const colors = [
  {
    name: "Plata",
    subtitle: "Titanio Pulido",
    image: IMAGES.plateado,
    accent: "#C0C0C0",
  },
  {
    name: "Negro",
    subtitle: "Titanio Oscuro",
    image: IMAGES.negro,
    accent: "#555555",
  },
  {
    name: "Dorado",
    subtitle: "Titanio Champagne",
    image: IMAGES.dorado,
    accent: "#C9A96E",
  },
];

export default function ColorsSection() {
  const [active, setActive] = useState(0);

  return (
    <section id="colors" className="relative bg-[#050505] py-24 md:py-32 overflow-hidden">
      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-[#C9A96E]/60 mb-4">
            Coleccion
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            Tres acabados. Un estandar.
          </h2>
          <p className="text-base md:text-lg text-white/40 max-w-lg mx-auto">
            Cada anillo esta fabricado en titanio de grado aeroespacial con un acabado que refleja tu estilo.
          </p>
        </motion.div>

        {/* Color selector tabs */}
        <div className="flex justify-center gap-4 mb-12">
          {colors.map((color, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`px-6 py-3 rounded-lg text-sm font-medium transition-all duration-300 border ${
                active === i
                  ? "border-[#C9A96E]/40 bg-[#C9A96E]/10 text-white"
                  : "border-white/5 bg-white/[0.02] text-white/40 hover:text-white/60 hover:border-white/10"
              }`}
            >
              <span className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full border border-white/20"
                  style={{ backgroundColor: color.accent }}
                />
                {color.name}
              </span>
            </button>
          ))}
        </div>

        {/* Active color display */}
        <div className="relative max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4 }}
              className="relative"
            >
              <div
                className="absolute inset-0 rounded-3xl blur-[100px] opacity-20"
                style={{ backgroundColor: colors[active].accent }}
              />
              <img
                src={colors[active].image}
                alt={`VitalRing ${colors[active].name}`}
                className="relative w-full rounded-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
                <h3 className="font-display text-2xl font-bold text-white">
                  {colors[active].name}
                </h3>
                <p className="text-white/50 text-sm mt-1">
                  {colors[active].subtitle}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Collection image */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20"
        >
          <img
            src={IMAGES.coleccion3}
            alt="Colección completa VitalRing - Plata, Negro y Dorado"
            className="w-full max-w-3xl mx-auto rounded-2xl"
          />
        </motion.div>
      </div>
    </section>
  );
}

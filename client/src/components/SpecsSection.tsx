/*
 * SpecsSection — Obsidian Luxe
 * Especificaciones técnicas con imagen del anillo desde arriba.
 * Layout split: imagen izquierda, tabla derecha.
 */
import { motion } from "framer-motion";
import { SPECS, IMAGES } from "@/lib/constants";

export default function SpecsSection() {
  return (
    <section id="specs" className="relative bg-[#0a0a0a] py-24 md:py-32 overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Ring image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex justify-center order-2 lg:order-1"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#C9A96E]/5 rounded-full blur-[80px]" />
              <img
                src={IMAGES.ringTop}
                alt="VitalRing vista superior mostrando sensores internos"
                className="relative w-full max-w-sm"
              />
            </div>
          </motion.div>

          {/* Specs table */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <p className="text-xs tracking-[0.25em] uppercase text-[#C9A96E]/60 mb-4">
              Especificaciones
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-8">
              Tecnologia de punta.
              <br />
              En tu dedo.
            </h2>

            <div className="space-y-0">
              {SPECS.map((spec, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="flex items-center justify-between py-4 border-b border-white/[0.06]"
                >
                  <span className="text-sm text-white/40">{spec.label}</span>
                  <span className="text-sm font-medium text-white">{spec.value}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

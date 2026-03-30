/*
 * LifestyleSection — Obsidian Luxe
 * Sección de experiencia premium con imagen del unboxing.
 * Destaca la experiencia de producto completa.
 */
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/constants";

export default function LifestyleSection() {
  return (
    <section className="relative bg-[#050505] py-24 md:py-32 overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#C9A96E]/5 rounded-3xl blur-[80px]" />
              <img
                src={IMAGES.ringBox}
                alt="Experiencia de unboxing premium VitalRing"
                className="relative w-full max-w-md rounded-2xl"
              />
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.25em] uppercase text-[#C9A96E]/60 mb-4">
              Experiencia
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
              Desde la caja,
              <br />
              <span className="text-gold-gradient">se siente distinto.</span>
            </h2>
            <p className="text-base text-white/40 leading-relaxed mb-8 max-w-md">
              Cada VitalRing viene en un empaque disenado para reflejar la calidad del producto. Incluye el anillo, cargador magnetico USB-C y manual de inicio rapido.
            </p>

            <div className="space-y-4">
              {[
                "Empaque premium con acabado mate",
                "Cargador magnetico USB-C incluido",
                "Manual de inicio rapido",
                "Acceso inmediato a la app gratuita",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C9A96E]" />
                  <span className="text-sm text-white/50">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

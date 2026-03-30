/*
 * AppSection — Obsidian Luxe
 * Muestra el mockup de la app con datos de salud.
 * Layout asimétrico: texto izquierda, imagen derecha.
 */
import { motion } from "framer-motion";
import { IMAGES } from "@/lib/constants";

export default function AppSection() {
  return (
    <section className="relative bg-[#050505] py-24 md:py-32 overflow-hidden">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.25em] uppercase text-[#C9A96E]/60 mb-4">
              App Gratuita
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Todos tus datos.
              <br />
              <span className="text-gold-gradient">En la palma de tu mano.</span>
            </h2>
            <p className="text-base md:text-lg text-white/40 leading-relaxed mb-8 max-w-md">
              La app de VitalRing te entrega informacion clara sobre tu sueno, frecuencia cardiaca, oxigeno en sangre y actividad diaria. Sin costos adicionales, sin suscripciones.
            </p>

            <div className="space-y-5">
              {[
                { title: "Puntaje de sueno", desc: "Analisis detallado de tus fases de sueno con recomendaciones personalizadas." },
                { title: "Ritmo cardiaco 24/7", desc: "Monitoreo continuo con alertas si detecta variaciones inusuales." },
                { title: "Tendencias semanales", desc: "Graficos claros que muestran tu progreso y patrones de salud." },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="flex gap-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center shrink-0 mt-0.5">
                    <svg className="w-4 h-4 text-[#C9A96E]" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-white/35 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-4">
              <span className="text-xs text-white/30">Compatible con</span>
              <div className="flex items-center gap-3">
                <svg className="w-5 h-5 text-white/40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <svg className="w-5 h-5 text-white/40" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 010 1.38l-2.302 2.302L15.396 13l2.302-2.492zM5.864 3.462L16.8 9.795l-2.302 2.302-8.634-8.635z"/>
                </svg>
              </div>
            </div>
          </motion.div>

          {/* App mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#C9A96E]/5 rounded-full blur-[100px]" />
              <img
                src={IMAGES.appMockup}
                alt="App VitalRing mostrando datos de salud"
                className="relative w-full max-w-sm rounded-3xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

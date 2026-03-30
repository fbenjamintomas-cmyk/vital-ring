/*
 * SizingSection — Obsidian Luxe
 * Guía de tallas con tabla y método de medición.
 */
import { motion } from "framer-motion";
import { SIZE_CHART } from "@/lib/constants";

export default function SizingSection() {
  return (
    <section id="sizing" className="relative bg-[#0a0a0a] py-24 md:py-32 overflow-hidden">
      <div className="container">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-xs tracking-[0.25em] uppercase text-[#C9A96E]/60 mb-4">
              Guia de tallas
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Encuentra tu talla en 30 segundos
            </h2>
            <p className="text-base text-white/40 max-w-md mx-auto">
              Solo necesitas un hilo y una regla. Mide la circunferencia de tu dedo y consulta la tabla.
            </p>
          </motion.div>

          {/* Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12"
          >
            {[
              { step: "01", title: "Envuelve", desc: "Pasa un hilo alrededor de la base de tu dedo." },
              { step: "02", title: "Marca", desc: "Marca donde el hilo se cruza y estiralo sobre una regla." },
              { step: "03", title: "Mide", desc: "Compara la medida en milimetros con la tabla de abajo." },
            ].map((item, i) => (
              <div key={i} className="text-center p-5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <span className="font-display text-2xl font-bold text-[#C9A96E]/30">{item.step}</span>
                <h4 className="font-display text-base font-semibold text-white mt-2 mb-1">{item.title}</h4>
                <p className="text-xs text-white/40 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </motion.div>

          {/* Size table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-xl overflow-hidden border border-white/[0.06]"
          >
            <table className="w-full">
              <thead>
                <tr className="bg-white/[0.03]">
                  <th className="text-left px-6 py-4 text-xs font-semibold text-white/50 tracking-wider uppercase">
                    Circunferencia
                  </th>
                  <th className="text-right px-6 py-4 text-xs font-semibold text-white/50 tracking-wider uppercase">
                    Talla
                  </th>
                </tr>
              </thead>
              <tbody>
                {SIZE_CHART.map((row, i) => (
                  <tr key={i} className="border-t border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                    <td className="px-6 py-3.5 text-sm text-white/60">{row.circumference}</td>
                    <td className="px-6 py-3.5 text-sm text-white font-medium text-right">{row.size}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-xs text-white/25 text-center mt-6"
          >
            Si quedas entre dos tallas, elige siempre la mayor para mayor comodidad. El 90% de nuestros clientes aciertan a la primera con este metodo.
          </motion.p>
        </div>
      </div>
    </section>
  );
}

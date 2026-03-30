/*
 * FeaturesSection — Obsidian Luxe
 * Grid de funcionalidades con iconos SVG custom en plata.
 * Layout asimétrico con imagen del producto a un lado.
 */
import { motion } from "framer-motion";
import { FEATURES, IMAGES } from "@/lib/constants";

function FeatureIcon({ type }: { type: string }) {
  const iconClass = "w-8 h-8 text-[#C9A96E]";

  switch (type) {
    case "heart":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          <path d="M12 5.67L12 12" opacity="0.4" />
        </svg>
      );
    case "oxygen":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 3v4M12 17v4" opacity="0.4" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
    case "sleep":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          <path d="M14 8l2 2-2 2" opacity="0.4" />
        </svg>
      );
    case "activity":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
      );
    case "water":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
          <path d="M8 14a4 4 0 0 0 4 4" opacity="0.4" />
        </svg>
      );
    case "battery":
      return (
        <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="18" height="10" rx="2" />
          <path d="M22 11v2" />
          <rect x="4" y="9" width="8" height="6" rx="1" fill="currentColor" opacity="0.3" />
        </svg>
      );
    default:
      return null;
  }
}

export default function FeaturesSection() {
  return (
    <section id="features" className="relative bg-[#0a0a0a] py-24 md:py-32 overflow-hidden">
      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-[#C9A96E]/60 mb-4">
            Funciones
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            Tecnología que cuida de ti
          </h2>
          <p className="text-base md:text-lg text-white/40 max-w-lg mx-auto">
            Sensores de grado médico en un anillo de titanio que pesa menos que una moneda.
          </p>
        </motion.div>

        {/* Features grid + product image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Features grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group p-6 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-[#C9A96E]/20 hover:bg-white/[0.04] transition-all duration-500"
              >
                <div className="mb-4 w-12 h-12 rounded-lg bg-[#C9A96E]/10 flex items-center justify-center group-hover:bg-[#C9A96E]/15 transition-colors duration-500">
                  <FeatureIcon type={feature.icon} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-white/40 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Product image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-[#C9A96E]/5 rounded-full blur-[80px]" />
              <img
                src={IMAGES.heroDark}
                alt="VitalRing flotando con iluminación dramática"
                className="relative w-full max-w-md rounded-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

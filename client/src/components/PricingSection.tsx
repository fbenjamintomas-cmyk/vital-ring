/*
 * PricingSection — Obsidian Luxe
 * Tarjetas de pricing flotantes sobre fondo oscuro.
 * Pack Esencial, Duo y Familia con precios actualizados.
 * CTA con glow dorado.
 */
import { motion } from "framer-motion";
import { PRICING, formatPrice } from "@/lib/constants";

const packs = [
  {
    name: "Esencial",
    subtitle: "1 Anillo",
    price: PRICING.oferta,
    originalPrice: PRICING.normal,
    savings: PRICING.normal - PRICING.oferta,
    features: [
      "1 VitalRing a eleccion",
      "App gratuita de por vida",
      "Cargador magnetico USB-C",
      "Envio gratis a todo Chile",
      "Garantia de 6 meses",
    ],
    popular: false,
  },
  {
    name: "Duo",
    subtitle: "2 Anillos",
    price: PRICING.duo.oferta,
    originalPrice: PRICING.duo.normal,
    savings: PRICING.duo.ahorro,
    features: [
      "2 VitalRing a eleccion",
      "App gratuita de por vida",
      "2 Cargadores magneticos",
      "Envio gratis prioritario",
      "Garantia de 6 meses",
      "Estuche premium incluido",
    ],
    popular: true,
  },
  {
    name: "Familia",
    subtitle: "3 Anillos",
    price: PRICING.familia.oferta,
    originalPrice: PRICING.familia.normal,
    savings: PRICING.familia.ahorro,
    features: [
      "3 VitalRing a eleccion",
      "App gratuita de por vida",
      "3 Cargadores magneticos",
      "Envio gratis prioritario",
      "Garantia de 6 meses",
      "Estuche premium + regalo exclusivo",
    ],
    popular: false,
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="relative bg-[#0a0a0a] py-24 md:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9A96E]/[0.02] rounded-full blur-[150px]" />

      <div className="container relative">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-[#C9A96E]/50 mb-4">
            Ofertas
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            Elige tu pack
          </h2>
          <p className="text-base md:text-lg text-white/40 max-w-lg mx-auto">
            Todos los packs incluyen envio gratuito a todo Chile. Sin suscripciones ni costos ocultos.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch">
          {packs.map((pack, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative rounded-2xl overflow-hidden flex flex-col ${
                pack.popular
                  ? "border-2 border-[#C9A96E]/40 bg-gradient-to-b from-[#C9A96E]/[0.06] to-[#C9A96E]/[0.01] md:-mt-4 md:mb-0"
                  : "border border-white/[0.06] bg-white/[0.02]"
              }`}
            >
              {/* Popular badge */}
              {pack.popular && (
                <div className="bg-gradient-to-r from-[#C9A96E] to-[#B8944F] text-black text-xs font-bold text-center py-2.5 tracking-widest uppercase">
                  Mas Popular
                </div>
              )}

              <div className={`p-6 md:p-8 flex flex-col flex-1 ${pack.popular ? "" : "pt-8"}`}>
                {/* Pack name */}
                <div className="mb-6">
                  <h3 className="font-display text-xl font-bold text-white">
                    {pack.name}
                  </h3>
                  <p className="text-sm text-white/40 mt-1">{pack.subtitle}</p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-4xl md:text-[2.75rem] font-bold text-white tracking-tight">
                      {formatPrice(pack.price)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="text-sm text-white/25 line-through">
                      {formatPrice(pack.originalPrice)}
                    </span>
                    <span className="text-xs font-semibold text-[#C9A96E] bg-[#C9A96E]/10 px-2.5 py-1 rounded">
                      Ahorras {formatPrice(pack.savings)}
                    </span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3.5 mb-8 flex-1">
                  {pack.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-white/55">
                      <svg className="w-4 h-4 text-[#C9A96E] mt-0.5 shrink-0" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <button
                  className={`w-full py-4 rounded-lg font-semibold text-sm transition-all duration-300 ${
                    pack.popular
                      ? "bg-gradient-to-r from-[#C9A96E] to-[#B8944F] text-black hover:from-[#D4B87A] hover:to-[#C9A96E] glow-gold"
                      : "border border-white/10 text-white hover:border-[#C9A96E]/30 hover:text-[#C9A96E]"
                  }`}
                >
                  Seleccionar {pack.name}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-6 md:gap-10 text-xs text-white/30"
        >
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            Pago 100% seguro
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="1" y="3" width="15" height="13" rx="2" />
              <path d="M16 8h4l3 3v5h-7V8z" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            Envio gratis Chile
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M9 12l2 2 4-4" />
              <circle cx="12" cy="12" r="10" />
            </svg>
            Garantia 6 meses
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="1" y="4" width="22" height="16" rx="2" />
              <path d="M1 10h22" />
            </svg>
            Visa / Mastercard / MercadoPago
          </div>
        </motion.div>
      </div>
    </section>
  );
}

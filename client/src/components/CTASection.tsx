/*
 * CTASection — Obsidian Luxe
 * Sección final de conversión con CTA prominente.
 * Imagen de lifestyle de fondo con overlay.
 */
import { motion } from "framer-motion";
import { STATS, PRICING, formatPrice, IMAGES } from "@/lib/constants";

export default function CTASection() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative bg-[#050505] py-28 md:py-40 overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroLifestyle}
          alt=""
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/85 to-[#050505]" />
      </div>

      {/* Gold accent glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C9A96E]/[0.03] rounded-full blur-[150px]" />

      <div className="container relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Conoce tu cuerpo
            <br />
            <span className="text-gold-gradient">como nunca antes.</span>
          </h2>
          <p className="text-base md:text-lg text-white/40 mb-4">
            {STATS.clientesFelices.toLocaleString("es-CL")}+ personas en Chile ya monitorean su salud con VitalRing.
          </p>
          <p className="text-sm text-white/25 mb-10">
            Desde {formatPrice(PRICING.oferta)} — Envio gratis — Sin suscripciones
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <button
              onClick={() => scrollTo("pricing")}
              className="px-10 py-4 bg-gradient-to-r from-[#C9A96E] to-[#B8944F] text-black font-semibold rounded-lg text-base hover:from-[#D4B87A] hover:to-[#C9A96E] transition-all duration-300 glow-gold"
            >
              Ver Ofertas
            </button>
          </div>

          {/* Trust row */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/25">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Garantia 6 meses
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
              Pago 100% seguro
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

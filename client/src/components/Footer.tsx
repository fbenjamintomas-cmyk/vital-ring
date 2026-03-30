/*
 * Footer — Obsidian Luxe
 * Footer minimalista con links y copyright.
 */

export default function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#050505] border-t border-white/[0.04]">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-1 mb-4">
              <span className="font-display text-xl font-bold tracking-tight text-white">
                Vital
              </span>
              <span className="font-display text-xl font-bold tracking-tight text-gold-gradient">
                Ring
              </span>
            </div>
            <p className="text-sm text-white/30 leading-relaxed">
              Tecnologia de salud en tu dedo. Monitoreo continuo, sin suscripciones.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold text-white/50 tracking-wider uppercase mb-4">
              Producto
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Funciones", id: "features" },
                { label: "Colores", id: "colors" },
                { label: "Especificaciones", id: "specs" },
                { label: "Tallas", id: "sizing" },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => item.id && scrollTo(item.id)}
                    className="text-sm text-white/30 hover:text-white/60 transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Comprar */}
          <div>
            <h4 className="text-xs font-semibold text-white/50 tracking-wider uppercase mb-4">
              Comprar
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Ofertas", id: "pricing" },
                { label: "Resenas", id: "reviews" },
                { label: "Preguntas Frecuentes", id: "faq" },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="text-sm text-white/30 hover:text-white/60 transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs font-semibold text-white/50 tracking-wider uppercase mb-4">
              Legal
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="/privacidad" className="text-sm text-white/30 hover:text-white/60 transition-colors">
                  Privacidad
                </a>
              </li>
              <li>
                <a href="/terminos" className="text-sm text-white/30 hover:text-white/60 transition-colors">
                  Terminos y Condiciones
                </a>
              </li>
              <li>
                <a href="/contacto" className="text-sm text-white/30 hover:text-white/60 transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/20">
            2026 VitalRing Chile. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            {/* Instagram */}
            <a
              href="https://instagram.com/vitalring.cl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/20 hover:text-white/50 transition-colors"
              aria-label="Instagram"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
              </svg>
            </a>
            {/* TikTok */}
            <a
              href="https://tiktok.com/@vitalring.cl"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/20 hover:text-white/50 transition-colors"
              aria-label="TikTok"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.17a8.16 8.16 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.6z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

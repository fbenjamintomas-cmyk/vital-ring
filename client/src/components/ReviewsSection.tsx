/*
 * ReviewsSection — Obsidian Luxe
 * 12 reseñas visibles en grid + botón "Ver más" que lleva a otra página.
 * Rating summary con barras de progreso.
 */
import { motion } from "framer-motion";
import { REVIEWS, STATS } from "@/lib/constants";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? "text-[#C9A96E]" : "text-white/10"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

const ratingDistribution = [
  { stars: 5, percentage: 82 },
  { stars: 4, percentage: 12 },
  { stars: 3, percentage: 4 },
  { stars: 2, percentage: 1.5 },
  { stars: 1, percentage: 0.5 },
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="relative bg-[#050505] py-24 md:py-32 overflow-hidden">
      <div className="container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-[#C9A96E]/50 mb-4">
            Experiencia
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-white mb-4">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-base md:text-lg text-white/40">
            Mas de {STATS.resenasVerificadas} resenas verificadas de clientes reales en Chile
          </p>
        </motion.div>

        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-md mx-auto mb-16 p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06]"
        >
          <div className="flex items-center gap-6">
            <div className="text-center shrink-0">
              <div className="font-display text-5xl font-bold text-white">{STATS.calificacionResenas}</div>
              <div className="flex justify-center mt-2">
                <StarRating rating={5} />
              </div>
              <p className="text-xs text-white/30 mt-2">{STATS.resenasVerificadas} resenas</p>
            </div>
            <div className="flex-1 space-y-2">
              {ratingDistribution.map((item) => (
                <div key={item.stars} className="flex items-center gap-2">
                  <span className="text-xs text-white/40 w-3 text-right">{item.stars}</span>
                  <div className="flex-1 h-2 bg-white/[0.05] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#C9A96E] rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-xs text-white/30 w-8 text-right">{item.percentage}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {REVIEWS.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.06 }}
              className="group p-5 rounded-xl bg-white/[0.02] border border-white/[0.06] hover:border-[#C9A96E]/15 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-3">
                <StarRating rating={review.rating} />
                {review.verified && (
                  <span className="text-[10px] font-semibold text-[#C9A96E]/60 tracking-wider uppercase">
                    Verificada
                  </span>
                )}
              </div>
              <p className="text-sm text-white/55 leading-relaxed mb-4">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-white/80">{review.name}</p>
                  <p className="text-xs text-white/30">{review.location}</p>
                </div>
                <span className="text-xs text-white/20">{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Ver más button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <a
            href="/resenas"
            className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium text-[#C9A96E] border border-[#C9A96E]/20 rounded-lg hover:border-[#C9A96E]/40 hover:bg-[#C9A96E]/[0.04] transition-all duration-300"
          >
            Ver mas resenas
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

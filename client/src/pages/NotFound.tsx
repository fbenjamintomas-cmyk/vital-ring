import { useLocation } from "wouter";

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-[#050505]">
      <div className="text-center px-4">
        <p className="text-xs tracking-[0.25em] uppercase text-[#C9A96E]/50 mb-6">
          Error 404
        </p>
        <h1 className="font-display text-6xl md:text-8xl font-bold text-white mb-4">
          404
        </h1>
        <p className="text-base text-white/40 mb-8 max-w-md mx-auto">
          La pagina que buscas no existe o fue movida. Vuelve al inicio para seguir explorando.
        </p>
        <button
          onClick={() => setLocation("/")}
          className="px-8 py-3.5 bg-gradient-to-r from-[#C9A96E] to-[#B8944F] text-black font-semibold rounded-lg text-sm hover:from-[#D4B87A] hover:to-[#C9A96E] transition-all duration-300 glow-gold"
        >
          Volver al Inicio
        </button>
      </div>
    </div>
  );
}

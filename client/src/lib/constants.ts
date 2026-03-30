// ============================================================
// VITAL RING — Constantes globales
// Diseño: Obsidian Luxe — Minimalismo industrial premium
// Paleta: Negro mate, plata, oro, blanco
// ============================================================

export const IMAGES = {
  // Producto — fotos reales del cliente
  coleccion3: "https://d2xsxph8kpxj0f.cloudfront.net/310519663492396004/3Ccnm72LvaTfbsyKzodo6A/coleccion_3_anillos_2dd0bab6.png",
  plateado: "https://d2xsxph8kpxj0f.cloudfront.net/310519663492396004/3Ccnm72LvaTfbsyKzodo6A/individual_plateado_b47d79f4.png",
  dorado: "https://d2xsxph8kpxj0f.cloudfront.net/310519663492396004/3Ccnm72LvaTfbsyKzodo6A/individual_dorado_8add101c.png",
  negro: "https://d2xsxph8kpxj0f.cloudfront.net/310519663492396004/3Ccnm72LvaTfbsyKzodo6A/individual_negro_86c6631f.png",
  premiumV1: "https://d2xsxph8kpxj0f.cloudfront.net/310519663492396004/3Ccnm72LvaTfbsyKzodo6A/anillos_premium_v1_042010ee.png",
  ringTop: "https://d2xsxph8kpxj0f.cloudfront.net/310519663492396004/3Ccnm72LvaTfbsyKzodo6A/hf_20260302_081921_164f0f4c-b24c-4590-b4f4-a23c6e71b403_1_e5ab9c26.webp",
  // Generadas por IA
  heroDark: "https://d2xsxph8kpxj0f.cloudfront.net/310519663492396004/3Ccnm72LvaTfbsyKzodo6A/hero_ring_dark-5WBSQToCDewQefveTU5Ec8.webp",
  heroLifestyle: "https://d2xsxph8kpxj0f.cloudfront.net/310519663492396004/3Ccnm72LvaTfbsyKzodo6A/hero_lifestyle-n63aDwFPtRAocgfwoZ3UjJ.webp",
  appMockup: "https://d2xsxph8kpxj0f.cloudfront.net/310519663492396004/3Ccnm72LvaTfbsyKzodo6A/app_mockup_dark-EuYtrGvqQ8ctLVNsnngZnh.webp",
  ringBox: "https://d2xsxph8kpxj0f.cloudfront.net/310519663492396004/3Ccnm72LvaTfbsyKzodo6A/ring_box_premium-87LxENDzFf3Lr2k6anzrEu.webp",
} as const;

export const PRICING = {
  oferta: 59990,
  normal: 79990,
  duo: {
    oferta: 109990,
    normal: 159980,
    ahorro: 49990,
  },
  familia: {
    oferta: 149990,
    normal: 239970,
    ahorro: 89980,
  },
} as const;

export const STATS = {
  clientesFelices: 1200,
  resenasVerificadas: 382,
  calificacion: 4.7,
  calificacionResenas: 4.9,
} as const;

export const REVIEWS = [
  {
    name: "Camila R.",
    location: "Santiago",
    rating: 5,
    text: "Lo uso hace un mes y la información sobre mi sueño me cambió la rutina. Ahora duermo mejor y me levanto con más energía. Vale cada peso.",
    date: "Hace 2 semanas",
    verified: true,
  },
  {
    name: "Sebastián M.",
    location: "Viña del Mar",
    rating: 5,
    text: "Reemplazó mi smartwatch. Es mucho más cómodo, no se nota que lo llevas puesto y la batería dura casi una semana completa.",
    date: "Hace 3 semanas",
    verified: true,
  },
  {
    name: "Francisca L.",
    location: "Concepción",
    rating: 5,
    text: "La app es muy clara y fácil de usar. Me encanta poder ver mi frecuencia cardíaca y nivel de oxígeno sin tener que cargar un reloj enorme.",
    date: "Hace 1 mes",
    verified: true,
  },
  {
    name: "Andrés P.",
    location: "Temuco",
    rating: 4,
    text: "Muy buen producto. La precisión del sensor cardíaco es sorprendente para algo tan pequeño. El envío llegó en 4 días a Temuco.",
    date: "Hace 1 mes",
    verified: true,
  },
  {
    name: "Valentina G.",
    location: "Santiago",
    rating: 5,
    text: "Se lo regalé a mi papá y está fascinado. Dice que es lo mejor que le han regalado. La carga magnética es súper práctica.",
    date: "Hace 1 mes",
    verified: true,
  },
  {
    name: "Diego F.",
    location: "Antofagasta",
    rating: 5,
    text: "Soy deportista y necesitaba algo discreto para monitorear mi rendimiento. Este anillo es perfecto, liviano y resistente al agua.",
    date: "Hace 5 semanas",
    verified: true,
  },
  {
    name: "Carolina S.",
    location: "La Serena",
    rating: 5,
    text: "Compré el pack de 2 con mi pareja. Nos motivamos mutuamente viendo nuestros datos de salud. La mejor inversión del año.",
    date: "Hace 6 semanas",
    verified: true,
  },
  {
    name: "Matías V.",
    location: "Rancagua",
    rating: 4,
    text: "Buena calidad de construcción, se siente premium. Los datos de sueño son bastante precisos comparados con mi antiguo Fitbit.",
    date: "Hace 6 semanas",
    verified: true,
  },
  {
    name: "Javiera C.",
    location: "Valdivia",
    rating: 5,
    text: "No pensé que un anillo pudiera hacer tanto. Monitoreo mi estrés y sueño todos los días. Me ha ayudado a mejorar mis hábitos.",
    date: "Hace 2 meses",
    verified: true,
  },
  {
    name: "Roberto A.",
    location: "Iquique",
    rating: 5,
    text: "El diseño es elegante, nadie nota que es un dispositivo de salud. Lo uso en reuniones de trabajo sin problema. Excelente acabado.",
    date: "Hace 2 meses",
    verified: true,
  },
  {
    name: "Paula M.",
    location: "Puerto Montt",
    rating: 5,
    text: "Tenía dudas por el precio pero después de usarlo una semana, entendí el valor. La información que entrega es muy completa y útil.",
    date: "Hace 2 meses",
    verified: true,
  },
  {
    name: "Nicolás H.",
    location: "Talca",
    rating: 4,
    text: "Funciona muy bien. La app podría tener más funciones pero para lo que necesito está perfecto. El anillo en sí es de gran calidad.",
    date: "Hace 3 meses",
    verified: true,
  },
] as const;

export const FEATURES = [
  {
    title: "Frecuencia Cardíaca",
    description: "Sensor PPG de alta precisión que monitorea tu ritmo cardíaco las 24 horas con una exactitud de ±2 BPM.",
    icon: "heart",
  },
  {
    title: "Oxígeno en Sangre",
    description: "Mide tu nivel de SpO2 continuamente para detectar variaciones en la oxigenación de tu cuerpo.",
    icon: "oxygen",
  },
  {
    title: "Análisis de Sueño",
    description: "Registra tus fases de sueño profundo, ligero y REM. Obtén un puntaje diario y recomendaciones para descansar mejor.",
    icon: "sleep",
  },
  {
    title: "Monitoreo de Actividad",
    description: "Cuenta tus pasos, calorías quemadas y minutos activos. Establece metas diarias y sigue tu progreso.",
    icon: "activity",
  },
  {
    title: "Resistente al Agua",
    description: "Certificación IP68. Úsalo en la ducha, piscina o bajo la lluvia sin preocupaciones.",
    icon: "water",
  },
  {
    title: "Batería de Larga Duración",
    description: "Hasta 7 días de uso continuo con una sola carga. Carga magnética rápida y sin cables.",
    icon: "battery",
  },
] as const;

export const SPECS = [
  { label: "Sensor", value: "PPG óptico + Acelerómetro 3 ejes" },
  { label: "Material", value: "Titanio ultraligero" },
  { label: "Peso", value: "3 — 6 gramos" },
  { label: "Batería", value: "5 — 7 días" },
  { label: "Resistencia", value: "IP68" },
  { label: "Conectividad", value: "Bluetooth 5.2 BLE" },
  { label: "Compatibilidad", value: "iOS y Android" },
  { label: "Carga", value: "Magnética USB-C" },
  { label: "Colores", value: "Plata — Negro — Dorado" },
  { label: "Suscripción", value: "No requiere. Gratis para siempre." },
] as const;

export const SIZE_CHART = [
  { circumference: "54 mm", size: "7" },
  { circumference: "57 mm", size: "8" },
  { circumference: "60 mm", size: "9" },
  { circumference: "63 mm", size: "10" },
  { circumference: "65 mm", size: "11" },
  { circumference: "68 mm", size: "12" },
  { circumference: "70 mm", size: "13" },
] as const;

export const FAQ = [
  {
    question: "¿Qué tan preciso es el monitor cardíaco?",
    answer: "El sensor PPG tiene una precisión de ±2 BPM, lo que equivale a un rango de fiabilidad entre 85% y 99,9%. Es comparable a dispositivos médicos de grado clínico para uso personal.",
  },
  {
    question: "¿Cómo elijo mi talla correcta?",
    answer: "Solo necesitas un hilo y una regla. Envuelve el hilo alrededor de tu dedo, mide la circunferencia en milímetros y consulta nuestra tabla de tallas. Si quedas entre dos medidas, elige la mayor para mayor comodidad.",
  },
  {
    question: "¿Es resistente al agua?",
    answer: "Sí. Cuenta con certificación IP68, lo que significa que puedes usarlo en la ducha, piscina y bajo la lluvia sin ningún problema. No recomendamos buceo a más de 1 metro de profundidad.",
  },
  {
    question: "¿Necesito pagar alguna suscripción?",
    answer: "No. Todas las funciones de la aplicación son completamente gratuitas, sin costos ocultos ni pagos recurrentes. Una vez que compras tu anillo, tienes acceso total para siempre.",
  },
  {
    question: "¿Cuánto tarda el envío?",
    answer: "El envío es gratuito a todo Chile. Los pedidos se despachan en 24-48 horas hábiles y recibirás un código de seguimiento para rastrear tu paquete en tiempo real.",
  },
  {
    question: "¿Con qué dispositivos es compatible?",
    answer: "VitalRing es compatible con iPhone (iOS 14 o superior) y smartphones Android (versión 10 o superior). La app se descarga gratuitamente desde App Store o Google Play.",
  },
] as const;

export function formatPrice(price: number): string {
  return "$" + price.toLocaleString("es-CL");
}

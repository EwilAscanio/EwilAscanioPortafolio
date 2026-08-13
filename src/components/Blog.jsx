import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BLOG_POSTS, GENERAL_STATS } from '../data';
import { BookOpen, Calendar, Clock, X, ArrowUpRight, CheckCircle2, ShieldEllipsis, Flame, Award } from 'lucide-react';

export default function Blog() {
  const [readingPost, setReadingPost] = useState(null);

  const getFullArticleBody = (slug) => {
    switch (slug) {
      case 'integrar-ia-web':
        return `
### PASO 1: ORQUESTACIÓN DE PROMPT Y MODELOS DE LENGUAJE
La integración de IA empieza definiendo interfaces estructuradas. No envíes texto crudo sin formatear. Es preferible forzar respuestas en esquemas JSON válidos para que tu frontend los renderice sin fallos:
\`\`\`ts
const model = ai.models.get("gemini-2.5-flash");
const response = await model.generate({
  prompt: "Clasifica este cliente...",
  responseMimeType: "application/json"
});
\`\`\`

### PASO 2: CONTROL DE LATENCIA Y UX
Las llamadas de Inteligencia Artificial pueden demorarse entre 1 y 3 segundos. Es crucial dar feedback visual interactivo:
1. Usa micro-loaders contextuales en el componente exacto que llama a las APIs.
2. Implementa buffers o pre-consultas de caché local para evitar re-invocaciones excesivas.
3. Añade límites de tasas (rate limiting) en tu servidor Express para mitigar costos de facturación imprevistos.

### PASO 3: ENTORNO SEGURO
Las API Keys críticas de proveedores externos NUNCA deben enviarse al cliente web. Siempre utiliza proxies de red intermedios (como rutas /api en Express) desde donde interceptas y encriptas la petición de manera resguardada.
        `;
      case 'optimizacion-nextjs':
        return `
### 1. COMPONENTES DEL LADO DEL SERVIDOR (RSC)
Al usar Next.js, por defecto los componentes renderizan en el servidor. Esto reduce drásticamente el tamaño del paquete JS enviado al cliente:
- Solo añade "use client" en elementos interactivos como formularios o menús extensos.
- Realiza consultas directamente a tu base de datos (PostgreSQL o MariaDB) dentro de Server Components para ahorrar latencias de red intermedias.

### 2. CARGA DE IMÁGENES Y GEOMETRÍA
Evita el layout shift (cambio de diseño acumulativo) especificando dimensiones exactas de ancho y alto. Asegura servir de forma predeterminada formatos WebP o AVIF con alta compresión mediante lazy-loading activo.

### 3. AUDITORÍA LIGHTHOUSE CONSTANTE
Apunta a un SEO y rendimiento de 100/100 configurando encabezados de compresión GZIP, minificación de CSS redundante y cargando fuentes tipográficas de forma síncrona optimizada.
        `;
      case 'diseno-e-ingenieria':
        return `
### LA ESTÉTICA QUE VENDE CONFIANZA
A nivel subconsciente, un sitio web desordenado, con contrastes de pantalla pobres, fuentes tipográficas genéricas de stock o paddings asimétricos, le dice al usuario final: "esta compañía no le presta atención a los detalles de su propio producto, probablemente tampoco lo haga con mi información personal".

### DISEÑAR CON SELECCIONES INTENCIONALES
1. **Contraste de Color:** Mantén proporciones robustas de contraste (WCAG AA). Los fondos oscuros de carbón profundo funcionan de maravilla cuando los acentúas con neones coralinos cálidos limpios.
2. **Espaciado Generoso:** Dale espacio para respirar a las secciones cruciales. Usa paddings de más de 120px para enfocar la lectura en textos significativos.
3. **Micro-interacciones:** Los cambios transicionales de carga o los estados hover en los botones no son decorados triviales, son indicadores de software funcional y vivo.
        `;
      default:
        return 'Contenido de artículo no disponible.';
    }
  };

  return (
    <section id="blog" className="py-24 relative overflow-hidden bg-[#050505] border-t border-white/10">
      <div className="absolute right-[10%] top-[-5%] w-[380px] h-[380px] bg-blue-500/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute left-[5%] bottom-[-5%] w-[420px] h-[420px] bg-orange-500/15 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
          <div>
            <span className="text-xs font-mono text-orange-400 uppercase tracking-widest pl-1">
              Escritos Técnicos y Guías
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mt-2 font-display">
              Aprendizajes & <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">Ideas</span>
            </h2>
            <p className="text-gray-400 text-sm md:text-base mt-4 max-w-xl leading-relaxed">
              Comparto lecciones aprendidas construyendo software, integrando APIs de IA y optimizando la experiencia de usuario real para productos de producción.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24" id="blog-articles-grid">
          {BLOG_POSTS.map((post) => (
            <div
              key={post.id}
              onClick={() => setReadingPost(post)}
              className="bg-white/[0.03] border border-white/10 rounded-[32px] p-6 hover:border-blue-500/40 transition-all duration-300 flex flex-col justify-between h-full group cursor-pointer interactive-hover backdrop-blur-xl"
            >
              <div>
                <div className="flex justify-between items-center text-[10px] font-mono text-gray-400 gap-2 mb-4">
                  <span className="px-2.5 py-1 bg-white/5 border border-white/5 text-orange-400 rounded-md font-bold uppercase">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Clock size={10} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h3 className="text-white text-lg font-bold tracking-tight font-display group-hover:text-orange-400 transition-colors duration-300 leading-snug mb-3">
                  {post.title}
                </h3>

                <p className="text-gray-400 text-xs md:text-sm line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-semibold font-mono text-white">
                <span className="text-[10px] font-normal text-gray-500 flex items-center gap-1">
                  <Calendar size={11} />
                  {post.date}
                </span>
                <span className="group-hover:translate-x-1 transition-transform inline-flex items-center gap-1.5 text-orange-400 text-[11px] uppercase tracking-wider font-bold">
                  Leer Artículo
                  <ArrowUpRight size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>

        <div id="compromiso" className="bg-white/[0.03] border border-white/10 rounded-[32px] p-8 relative overflow-hidden shadow-2xl backdrop-blur-xl">
          <div className="absolute top-[20px] right-[40px] text-white/[0.02] font-black text-8xl pointer-events-none font-display">
            100% OK
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-5 space-y-4">
              <span className="px-2.5 py-0.5 bg-green-500/10 text-green-400 text-[10px] uppercase font-mono font-bold rounded-full border border-green-500/20 inline-block">
                Métricas Reales de Gestión
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-white font-display">
                Resultados tangibles, compromiso absoluto
              </h3>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed">
                No creo en las promesas vacías. Evalúo mi éxito técnico en base a la tasa de finalización estricta, el respeto de fechas límite y la calidad comprobable del producto entregado.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#050505]/50 border border-white/10 p-5 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center mb-3">
                  <Award size={18} />
                </div>
                <h4 className="text-white text-2xl font-black font-display tracking-tight">15+</h4>
                <p className="text-[11px] font-mono text-gray-400 font-bold tracking-wider uppercase mt-1">Sistemas Entregados</p>
                <p className="text-gray-500 text-[10px] mt-2 block leading-relaxed">Puestos en producción activa con satisfacción total.</p>
              </div>

              <div className="bg-[#050505]/50 border border-white/10 p-5 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center mb-3">
                  <CheckCircle2 size={18} />
                </div>
                <h4 className="text-white text-2xl font-black font-display tracking-tight">100%</h4>
                <p className="text-[11px] font-mono text-gray-400 font-bold tracking-wider uppercase mt-1">Entregas en Tiempo</p>
                <p className="text-gray-500 text-[10px] mt-2 block leading-relaxed">Alineación rigurosa con los hitos y cronogramas acordados.</p>
              </div>

              <div className="bg-[#050505]/50 border border-white/10 p-5 rounded-2xl">
                <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-400 flex items-center justify-center mb-3">
                  <Flame size={18} />
                </div>
                <h4 className="text-white text-2xl font-black font-display tracking-tight">0</h4>
                <p className="text-[11px] font-mono text-gray-400 font-bold tracking-wider uppercase mt-1">Proyectos Caídos</p>
                <p className="text-gray-500 text-[10px] mt-2 block leading-relaxed">Consistencia técnica absoluta hasta garantizar la entrega.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <AnimatePresence>
        {readingPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#050505]/92 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 25 }}
              className="bg-white/[0.03] border border-white/10 backdrop-blur-xl w-full max-w-2xl h-[80vh] rounded-[32px] overflow-hidden flex flex-col shadow-2xl relative"
            >
              <div className="px-6 py-4 bg-white/[0.03] border-b border-white/10 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <BookOpen size={16} className="text-orange-400" />
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                    Lector de Artículos de Ewil
                  </span>
                </div>
                <button
                  onClick={() => setReadingPost(null)}
                  className="p-1 hover:bg-white/10 text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-grow p-6 md:p-8 overflow-y-auto bg-[#050505]/80">
                <div className="flex items-center gap-2 text-[10px] font-mono text-orange-400 mb-3 uppercase tracking-wider">
                  <span>{readingPost.category}</span>
                  <span>•</span>
                  <span>{readingPost.readTime}</span>
                </div>
                
                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-6 font-display leading-tight">
                  {readingPost.title}
                </h3>

                <div className="prose prose-invert max-w-none text-gray-300 text-sm md:text-base space-y-4 leading-relaxed font-mono whitespace-pre-wrap">
                  {getFullArticleBody(readingPost.slug)}
                </div>
              </div>

              <div className="px-6 py-4 bg-white/[0.02] border-t border-white/10 flex justify-between items-center text-xs font-mono text-gray-500">
                <span>Publicado el: {readingPost.date}</span>
                <button
                  onClick={() => setReadingPost(null)}
                  className="px-4 py-1.5 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 text-white font-bold rounded-lg cursor-pointer"
                >
                  Entendido
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

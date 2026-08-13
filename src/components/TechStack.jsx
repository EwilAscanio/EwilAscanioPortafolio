import { motion } from 'motion/react';
import { Layers } from 'lucide-react';
import BrandsCarousel from './BrandsCarousel';

export default function TechStack() {
  return (
    <section id="stack-tecnico" className="py-24 relative bg-[#050505] overflow-hidden border-t border-white/10">
      <div className="absolute left-[15%] top-[-10%] w-[380px] h-[380px] bg-orange-500/15 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute right-[5%] bottom-[-5%] w-[420px] h-[420px] bg-blue-500/20 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-orange-400 mb-4 uppercase tracking-widest"
          >
            <Layers size={12} />
            Herramientas & Frameworks
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-display"
          >
            Mi Stack <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">Tecnológico</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.15 }}
            className="text-gray-400 mt-4 max-w-xl mx-auto text-base leading-relaxed"
          >
            Un conjunto de tecnologías seleccionadas meticulosamente para construir productos web estables, eficientes, seguros y automatizados con IA.
          </motion.p>
        </div>
      </div>

      <BrandsCarousel />

    </section>
  );
}

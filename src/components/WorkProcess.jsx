import { motion } from 'motion/react';
import { WORK_PROCESS } from '../data';
import { Search, Cpu, Code2, Rocket } from 'lucide-react';

export default function WorkProcess() {
  const renderIcon = (name, className = "w-6 h-6 text-orange-400") => {
    switch (name) {
      case "Search": return <Search className={className} />;
      case "Cpu": return <Cpu className={className} />;
      case "Code2": return <Code2 className={className} />;
      case "Rocket": return <Rocket className={className} />;
      default: return <Code2 className={className} />;
    }
  };

  return (
    <section id="proceso-de-trabajo" className="py-28 relative border-t border-white/5 bg-[#050505]">

      <div className="absolute left-[20%] top-[-10%] w-[350px] h-[350px] bg-blue-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute right-[10%] bottom-[-5%] w-[300px] h-[300px] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="text-center mb-16">
          <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-orange-400 uppercase tracking-widest inline-block mb-3">
            Flujo Metódico
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-display">
            ¿Cómo <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">trabajo?</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base mt-4 max-w-xl mx-auto">
            La calidad no es obra del azar. Aplico un proceso refinado paso a paso para garantizar que cada software supere las métricas esperadas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative mt-12 pb-6" id="process-timeline">
          {WORK_PROCESS.map((step, idx) => (
            <motion.div
              key={step.stepNumber}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="bg-white/[0.03] border border-white/10 hover:border-blue-500/40 p-6 rounded-[32px] relative h-full flex flex-col justify-between overflow-hidden group interactive-hover shadow-xl backdrop-blur-xl"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6 z-10 relative">
                  <div className="w-12 h-12 rounded-2xl bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500/20 group-hover:scale-105 transition-all text-orange-400">
                    {renderIcon(step.iconName)}
                  </div>
                  <span className="text-4xl font-black font-display text-white/5 tracking-wider select-none pr-1">
                    {step.stepNumber}
                  </span>
                </div>

                <h3 className="text-white text-lg font-bold font-display tracking-tight group-hover:text-orange-400 transition-colors duration-300">
                  {step.title}
                </h3>

                <p className="text-gray-400 text-xs md:text-sm mt-3 leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-6 border-t border-white/5 pt-4 text-[10px] font-mono text-gray-500 flex items-center gap-1">
                <span>METRIC:</span>
                <span className="text-blue-400 uppercase tracking-widest font-bold">100% OK DE DESPLIEGUE</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

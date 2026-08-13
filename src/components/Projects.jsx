import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { GitFork, Sparkles, ArrowUpRight, KeyRound } from 'lucide-react';

export default function Projects() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring', damping: 20, stiffness: 100 }
    }
  };

  return (
    <section id="proyectos" className="py-24 relative overflow-hidden bg-brand-dark">
      <div className="absolute right-[-10%] top-[20%] w-[450px] h-[450px] bg-blue-500/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute left-[-5%] bottom-[10%] w-[350px] h-[350px] bg-orange-500/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-orange-400 mb-4 uppercase tracking-widest"
          >
            <Sparkles size={12} />
            Ingeniería de Software Aplicada
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-display"
          >
            Proyectos que hablan por <span className="bg-linear-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">sí solos</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.15 }}
            className="text-gray-400 mt-4 max-w-xl mx-auto text-base"
          >
            Soluciones reales para problemas complejos. Examino el impacto de negocio, optimizo tiempos de carga y desarrollo interfaces intuitivas.
          </motion.p>
        </div>

        <motion.div
          id="projects-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {PROJECTS.map((project) => (
              <motion.div
                key={project.id}
                layout
                variants={cardVariants}
                exit={{ opacity: 0, scale: 0.9 }}
                whileHover={{ y: -8 }}
                className="group relative bg-white/[0.03] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl flex flex-col h-full interactive-hover backdrop-blur-xl"
              >
                 <div className="absolute inset-0 bg-linear-to-t from-blue-600/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative aspect-video overflow-hidden bg-zinc-900 border-b border-white/5">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[750ms] ease-out brightness-[0.85] group-hover:brightness-100"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-brand-dark/80 backdrop-blur-md rounded-full text-[10px] font-mono font-bold tracking-wider text-orange-400 border border-white/10 uppercase">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex flex-col grow">
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono px-2 py-0.5 bg-white/5 text-gray-300 border border-white/5 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300 font-display mb-2 min-h-[3.5rem] line-clamp-2">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-white/5 flex flex-col gap-3">
                    <div className="bg-white/5 border border-white/10 p-3.5 rounded-[20px]">
                      <p className="text-[10px] font-mono text-orange-400/80 mb-1 font-semibold uppercase tracking-wider">EL RETO TECNICO SOLUCIONADO</p>
                      <p className="text-gray-400 text-xs line-clamp-2 leading-relaxed">
                        {project.problemSolved}
                      </p>
                    </div>

                    {project.credentials && (
                      <span className="self-start text-[10px] font-mono text-orange-400/80 bg-orange-500/10 border border-orange-500/20 rounded-full px-2.5 py-1 inline-flex items-center gap-1.5">
                        <KeyRound size={10} />
                        {project.credentials}
                      </span>
                    )}

                    <div className="flex gap-3 justify-end pt-2">
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-linear-to-r from-orange-600 via-orange-500 to-amber-400 text-white rounded-xl text-xs font-mono font-semibold flex items-center gap-1.5 interactive-hover shadow-md hover:shadow-orange-500/10 cursor-pointer"
                      >
                        <ArrowUpRight size={13} />
                        Ver Demo
                      </a>
                      <a
                        href={project.codeUrl}
                        className="px-3.5 py-2 hover:bg-white/10 text-gray-300 rounded-xl text-xs font-mono border border-white/10 flex items-center gap-1.5 transition-all"
                      >
                        <GitFork size={13} />
                        Código
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, ShieldAlert, KeyRound } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-brand-dark/92 backdrop-blur-md z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25 }}
            className="bg-white/[0.03] border border-white/10 backdrop-blur-xl w-full max-w-4xl h-[85vh] rounded-[32px] overflow-hidden flex flex-col shadow-2xl relative"
          >
            <div className="px-6 py-4 bg-white/[0.03] border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="w-3 h-3 rounded-full bg-red-500 block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500 block" />
                <span className="w-3 h-3 rounded-full bg-green-500 block" />
                <span className="text-gray-400 text-xs font-mono pl-3 border-l border-white/10 flex items-center gap-1.5">
                  https://ewilportfolio.dev/simulaciones/{project.title.toLowerCase().replace(/\s+/g, '-')}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-1 hover:bg-white/10 text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <div className="px-6 py-4 bg-brand-dark/60 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-white font-display flex items-center gap-2">
                  {project.title}
                  <span className="px-2.5 py-0.5 bg-orange-500/10 text-orange-400 text-[10px] rounded-full border border-orange-500/20 uppercase font-mono font-bold">
                    {project.category}
                  </span>
                </h3>
                <p className="text-xs text-gray-400">{project.description}</p>
                {project.credentials && (
                  <span className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-mono text-orange-400/80 bg-orange-500/10 border border-orange-500/20 rounded-full px-2.5 py-1">
                    <KeyRound size={10} />
                    {project.credentials}
                  </span>
                )}
              </div>
              <div className="flex gap-2">
                {project.technologies.map(t => (
                  <span key={t} className="text-[10px] font-mono px-2 py-0.5 bg-white/5 text-gray-300 border border-white/10 rounded-md">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="grow p-6 bg-brand-dark/80 overflow-y-auto flex flex-col">
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400">
                    <CheckCircle2 size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase">Impacto Obtenido</p>
                    <h4 className="text-white text-base font-bold font-display">{project.metric || 'Optimizaciones Flávidas'}</h4>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
                    <div className="text-sm font-bold font-mono">100</div>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase">SEO / Core Web Vitals</p>
                    <h4 className="text-white text-base font-bold font-display">Puntaje Perfecto</h4>
                  </div>
                </div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <div className="text-sm font-bold font-mono">&lt;1s</div>
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase">Tiempo de Interacción</p>
                    <h4 className="text-white text-base font-bold font-display">Carga Ultrarrápida</h4>
                  </div>
                </div>
              </div>

              <div className="bg-white/[0.02] border border-white/10 rounded-2xl p-5 grow relative flex flex-col justify-center items-center text-center">
                
                <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
                
                <div className="relative z-10 max-w-md">
                  <div className="w-16 h-16 rounded-2xl bg-linear-to-tr from-orange-600 via-orange-500 to-amber-400 flex items-center justify-center text-white text-2xl mx-auto mb-4 font-extrabold animate-bounce shadow-lg shadow-orange-500/20">
                    EA
                  </div>
                  <h4 className="text-white font-bold text-lg mb-2 font-display">Simulación Técnica en Línea</h4>
                  <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                    Este proyecto cuenta con una infraestructura de backend privada hospedada en la región. El reto resuelto: 
                    <strong className="text-gray-200 block mt-1">{project.problemSolved}</strong>
                  </p>
                  
                  <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl py-2.5 px-4 text-xs text-yellow-400 inline-flex items-center gap-2 mb-4">
                    <ShieldAlert size={14} />
                    El código fuente de este desarrollo está auditado y encriptado.
                  </div>

                  <div className="flex gap-3 justify-center">
                    <button 
                      onClick={() => {
                        alert(`Simulador: Acceso temporal a la API Sandbox del proyecto "${project.title}" completado con éxito.`);
                      }}
                      className="px-4 py-2 bg-white/5 text-white hover:bg-white/10 text-xs font-mono font-semibold rounded-xl border border-white/10 transition-all cursor-pointer"
                    >
                      Probar API Core
                    </button>
                    <button 
                      onClick={() => {
                        onClose();
                        const contactSec = document.getElementById('contacto');
                        if (contactSec) {
                          contactSec.scrollIntoView({ behavior: 'smooth' });
                        }
                      }}
                      className="px-4 py-2 bg-linear-to-r from-orange-600 via-orange-500 to-amber-400 text-white rounded-xl text-xs font-mono font-bold transition-all cursor-pointer shadow-md"
                    >
                      Preguntar por este Proyecto
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

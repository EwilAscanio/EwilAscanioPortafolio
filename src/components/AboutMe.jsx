import { motion } from 'motion/react';
import { HUMAN_INFO } from '../data';
import { Coffee, Gamepad2, Globe, Zap, FileText, ArrowRight, UserRound, Brain } from 'lucide-react';

import ewilPhotoImg from '../assets/images/sobremi.webp';
import cvPdf from '../assets/CV_Ewil_Ascanio.pdf';

export default function AboutMe() {

  const renderIcon = (name, className = "w-6 h-6 text-orange-400") => {
    switch (name) {
      case "Coffee": return <Coffee className={className} />;
      case "Gamepad2": return <Gamepad2 className={className} />;
      case "Globe": return <Globe className={className} />;
      case "Zap": return <Zap className={className} />;
      case "Brain": return <Brain className={className} />;
      default: return <Coffee className={className} />;
    }
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = cvPdf;
    link.download = 'CV_Ewil_Ascanio.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="sobre-mi" className="py-28 relative border-t border-white/5 bg-[#050505]">

      <div className="absolute right-[5%] bottom-[10%] w-[450px] h-[450px] bg-blue-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute left-[5%] top-[10%] w-[350px] h-[350px] bg-orange-500/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-orange-400 mb-4 uppercase tracking-widest"
          >
            <UserRound size={12} />
            Sobre Mí
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold tracking-tight text-white font-display"
          >
            El ingeniero detrás de cada <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">solución digital</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.15 }}
            className="text-gray-400 text-sm md:text-base mt-4 max-w-xl mx-auto"
          >
            Más de 3 años convirtiendo retos de negocio en software rápido, seguro y escalable.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative max-w-sm w-full group rounded-3xl"
            >
              <div className="absolute -inset-2 bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-400 rounded-3xl blur-xl opacity-30 group-hover:opacity-40 transition-opacity duration-300" />

              <div className="bg-white/[0.03] border border-white/10 rounded-[32px] overflow-hidden shadow-2xl relative backdrop-blur-xl">

                <div className="px-4 py-2.5 bg-white/[0.02] border-b border-white/5 flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400 block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-400 block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400 block" />
                  <span className="text-[10px] font-mono text-gray-500 pl-2">ewil_photo.webp</span>
                </div>

                <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-blue-950/20 to-black">
                  <img
                    src={ewilPhotoImg}
                    alt="Ewil Ascanio"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover brightness-[0.9] hover:brightness-[0.98] transition-all object-top"
                  />

                </div>

                <div className="p-5 space-y-3 bg-[#050505]/80">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-400 font-mono">Ubicación:</span>
                    <span className="text-white font-semibold flex items-center gap-1">🌎 Latinoamerica, Venezuela</span>
                  </div>
                  <div className="flex justify-between items-center text-xs pt-2 border-t border-white/5">
                    <span className="text-gray-400 font-mono">Idiomas:</span>
                    <span className="text-white font-semibold">Español (Nativo) / Inglés Técnico</span>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-4 text-gray-400 text-sm md:text-base leading-relaxed">
              <p>
                Soy un Desarrollador Full-Stack enfocado en crear software que funcione, escale y resuelva problemas reales. Mi misión es clara: transformo ideas complejas en plataformas web.
                Para lograrlo, me dedico a construir productos digitales de principio a fin. Esto significa que mi trabajo va desde diseñar una base de datos sólida y escalable, hasta crear interfaces dinámicas y rápidas con Next.js y React..
              </p>
              <p>
                Además, construyo aplicaciones web completas donde utilizo inteligencia artificial para potenciar las capacidades del producto, optimizar procesos y ofrecer soluciones de mayor valor.
              </p>
              <p>
                Si tu problema tiene forma de software, hablemos.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-3">
              {HUMAN_INFO.map((item) => (
                <div
                  key={item.text}
                  className="p-3.5 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-2.5 shadow-sm text-xs font-mono text-gray-300"
                >
                  <span className="text-orange-400 flex-shrink-0 animate-pulse">
                    {renderIcon(item.iconName, "w-4 h-4")}
                  </span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-white/5 flex flex-wrap gap-4 items-center">
              <button
                onClick={handleDownloadCV}
                className="px-6 py-3 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 hover:opacity-95 text-white rounded-2xl text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer interactive-hover shadow-lg"
              >
                <FileText size={14} />
                Descargar Currículum
              </button>

              <a
                href="#contacto"
                className="px-5 py-3 hover:bg-white/10 text-gray-300 rounded-2xl text-xs font-mono font-bold uppercase tracking-wider border border-white/10 flex items-center gap-1.5 transition-all"
              >
                <span>Iniciar Proyecto</span>
                <ArrowRight size={13} />
              </a>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}

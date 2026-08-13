import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';

export default function Navbar({ isScrolled, scrollProgress, brandText, triggerScramble, smoothScrollTo, mobileMenuOpen, setMobileMenuOpen }) {
  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 border-b ${
          isScrolled
            ? 'bg-[#050505]/80 backdrop-blur-md border-white/10 shadow-xl py-3'
            : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div 
          className="absolute top-0 left-0 h-[2px] bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div 
            onMouseEnter={triggerScramble}
            onClick={() => smoothScrollTo('inicio')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 text-white font-extrabold flex items-center justify-center text-sm shadow-md transition-transform group-hover:scale-105">
              EA
            </div>
            <span className="font-mono text-sm tracking-widest text-white hover:text-orange-400 font-bold hidden sm:block transition-all">
              {brandText}
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-[14px] font-mono tracking-widest uppercase text-gray-400">
            {['proyectos', 'stack-tecnico', 'sobre-mi', 'contacto'].map((section) => (
              <button
                key={section}
                onClick={() => smoothScrollTo(section)}
                className="hover:text-white transition-colors cursor-pointer capitalize font-medium py-1 border-b border-transparent hover:border-orange-500/50"
              >
                {section.replace('-', ' ')}
              </button>
            ))}
          </nav>

          <div className="hidden md:block">
            <button
              onClick={() => smoothScrollTo('contacto')}
              className="px-5 py-2.5 bg-white/5 border border-white/10 hover:border-orange-500/40 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all hover:bg-orange-500/5 cursor-pointer shadow-sm hover:shadow-orange-500/10"
            >
              Hablemos
            </button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 bg-white/5 rounded-xl text-gray-300 hover:text-white border border-white/5 cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-[60px] left-0 w-full bg-[#050505]/95 backdrop-blur-xl border-b border-white/10 z-30 md:hidden overflow-hidden"
          >
            <div className="p-6 space-y-4 flex flex-col items-center">
              {['inicio', 'proyectos', 'stack-tecnico', 'sobre-mi', 'contacto'].map((section) => (
                <button
                  key={section}
                  onClick={() => smoothScrollTo(section)}
                  className="text-gray-400 hover:text-white uppercase font-mono text-xs font-semibold tracking-widest py-1 border-b border-white/5 w-full text-center cursor-pointer"
                >
                  {section.replace('-', ' ')}
                </button>
              ))}
              
              <button
                onClick={() => smoothScrollTo('contacto')}
                className="w-full py-3 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 text-white font-bold font-mono text-xs uppercase rounded-xl shadow-lg mt-2 cursor-pointer"
              >
                Iniciar Proyecto
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

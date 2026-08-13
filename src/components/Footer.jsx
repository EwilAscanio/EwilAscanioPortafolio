export default function Footer({ smoothScrollTo }) {
  return (
    <footer className="py-16 bg-[#030304] border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-12 border-b border-white/5">
          
          <div className="text-center md:text-left">
            <div onClick={() => smoothScrollTo('inicio')} className="flex items-center justify-center md:justify-start gap-2.5 cursor-pointer mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 text-white font-extrabold flex items-center justify-center text-sm shadow-md">
                EA
              </div>
              <span className="font-mono text-sm tracking-widest text-white font-bold">
                EWIL ASCANIO
              </span>
            </div>
            <p className="text-gray-500 text-xs tracking-wide max-w-xs">
              Construyendo experiencias web veloces de nivel Elite, sin fricciones ni decoración improductiva.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-[11px] font-mono uppercase tracking-wider text-gray-400">
            <button onClick={() => smoothScrollTo('inicio')} className="hover:text-white">Inicio</button>
            <button onClick={() => smoothScrollTo('proyectos')} className="hover:text-white">Proyectos</button>
            <button onClick={() => smoothScrollTo('stack-tecnico')} className="hover:text-white">Stack</button>
            <button onClick={() => smoothScrollTo('sobre-mi')} className="hover:text-white">Sobre Mí</button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-12 text-xs font-mono text-gray-500">
          <p>
            © 2026 Ewil Ascanio. Hecho con ❤️ y mucho café.
          </p>
          
          <div className="flex gap-4 text-[10px] uppercase tracking-wider">
            <span>Secure API Proxy Shielded</span>
            <span>•</span>
            <span>Lighthouse Level 95+</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

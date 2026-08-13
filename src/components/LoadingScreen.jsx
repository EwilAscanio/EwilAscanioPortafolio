import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Inicializando...');
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const statusLogs = [
      'Iniciando ecosistema...',
      'Estructurando layouts web...',
      'Inyectando bases de datos PostgreSQL/MariaDB...',
      'Preparando módulos de Inteligencia Artificial...',
      'Desplegando UI de alto impacto...',
    ];

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + Math.floor(Math.random() * 12) + 3;
        if (next >= 100) {
          clearInterval(interval);
          setStatusText('¡Listo!');
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 300);
          }, 450);
          return 100;
        }

        const textIdx = Math.floor((next / 100) * statusLogs.length);
        if (statusLogs[textIdx]) {
          setStatusText(statusLogs[textIdx]);
        }
        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="loading-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }}
          className="fixed inset-0 bg-[#050505] z-50 flex flex-col items-center justify-center p-6"
        >
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f2e_1px,transparent_1px),linear-gradient(to_bottom,#1f1f2e_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-35" />

          <div className="relative mb-8 flex flex-col items-center">
            <motion.div
              id="loading-ring-bg"
              className="absolute -inset-6 border border-blue-500/20 rounded-full"
              animate={{ rotate: 360, scale: [0.95, 1.05, 0.95] }}
              transition={{ repeat: Infinity, duration: 6, ease: 'linear' }}
            />
            <motion.div
              id="loading-ring"
              className="absolute -inset-6 border-t-2 border-r-2 border-orange-500 rounded-full"
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
            />

            <motion.div
              id="loading-logo"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="w-20 h-20 bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-400 rounded-2xl flex items-center justify-center text-3xl font-extrabold tracking-wider shadow-2xl shadow-orange-500/10"
            >
              <span className="text-white">EA</span>
            </motion.div>
          </div>

          <div className="w-full max-w-xs text-center z-10 relative">
            <motion.h4 
              id="loading-title"
              className="text-white text-lg font-semibold tracking-wide mb-1 font-display"
            >
              EWIL ASCANIO
            </motion.h4>
            <p className="text-gray-400 text-xs font-mono mb-4 tracking-wider uppercase">
              Full Stack Portfolio v2.6
            </p>

            <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden mb-3">
              <motion.div
                id="loading-bar"
                className="h-full bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex justify-between items-center text-[10px] font-mono text-gray-500">
              <span className="animate-pulse">{statusText}</span>
              <span className="text-orange-500 font-bold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

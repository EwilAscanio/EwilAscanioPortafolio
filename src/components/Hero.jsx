import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useTransform, useMotionValue, useSpring } from 'motion/react';
import { Sparkles, ArrowRight, Award, CheckCircle2, Zap, Coffee, Code2, Rocket } from 'lucide-react';
import ParticlesCanvas from './ParticlesCanvas';

import heroOrb from '../assets/images/hero-orb.jpg';
import portrait from '../assets/images/developer.webp';

const floatingChips = [
  { icon: Code2, label: "React", x: "-42%", y: "-30%", d: 0 },
  { icon: Zap, label: "Next.js", x: "38%", y: "-38%", d: 0.15 },
  { icon: Sparkles, label: "PostgreSQL", x: "44%", y: "22%", d: 0.3 },
  { icon: Rocket, label: "IA", x: "-46%", y: "18%", d: 0.45 },
];

export default function Hero({ smoothScrollTo }) {
  const [rotateIndex, setRotateIndex] = useState(0);
  const rotatingWords = ["React", "Next.js", "IA", "PostgreSQL"];

  const heroRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const rx = useSpring(useTransform(my, (v) => -v * 0.4), { stiffness: 80, damping: 20 });
  const ry = useSpring(useTransform(mx, (v) => v * 0.4), { stiffness: 80, damping: 20 });

  useEffect(() => {
    const wordInterval = setInterval(() => {
      setRotateIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2800);
    return () => clearInterval(wordInterval);
  }, []);

  useEffect(() => {
    const onMove = (e) => {
      const { innerWidth, innerHeight } = window;
      mx.set((e.clientX / innerWidth - 0.5) * 30);
      my.set((e.clientY / innerHeight - 0.5) * 30);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mx, my]);

  const heroLeftVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.13, delayChildren: 0.05 }
    }
  };

  const heroItemVariants = {
    hidden: { opacity: 0, y: 40, filter: 'blur(6px)' },
    show: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring', damping: 22, stiffness: 140 }
    }
  };

  const stats = [
    { value: "3+", label: "Años de Exp", icon: <Award size={14} className="text-orange-500" /> },
    { value: "15+", label: "Productos Lanzados", icon: <CheckCircle2 size={14} className="text-blue-500" /> },
    { value: "99%", label: "Satisfacción", icon: <Zap size={14} className="text-yellow-500" /> },
    { value: "50+", label: "Tazas de Café", icon: <Coffee size={14} className="text-orange-400" /> }
  ];

  return (
    <section id="inicio" ref={heroRef} className="min-h-screen relative flex items-center pt-24 pb-24 lg:pb-28 bg-black overflow-hidden">

      <ParticlesCanvas />

      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top_right,_color-mix(in_oklab,var(--color-primary)_30%,transparent),transparent_60%)]" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_bottom_left,_color-mix(in_oklab,var(--color-primary-glow)_18%,transparent),transparent_55%)]" />
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div
        className="absolute inset-0 -z-10 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-foreground) 1px, transparent 1px), linear-gradient(90deg, var(--color-foreground) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />

      <div className="absolute right-[-15%] top-[-10%] w-[500px] h-[500px] bg-orange-500/12 rounded-full blur-[160px] pointer-events-none animate-pulse" style={{ animationDuration: '10s' }} />
      <div className="absolute left-[-10%] bottom-[-10%] w-[450px] h-[450px] bg-blue-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1.5 text-gray-500 animate-pulse pointer-events-none z-10 select-none">
        <span className="text-[10px] font-mono uppercase tracking-widest">Descubrir</span>
        <div className="w-5 h-8 rounded-full border border-gray-600 flex justify-center p-1">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            className="w-1 h-2 bg-orange-400 rounded-full"
          />
        </div>
      </div>

      <motion.div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          <motion.div
            variants={heroLeftVariants}
            initial="hidden"
            animate="show"
            className="lg:col-span-7 text-left flex flex-col justify-center"
          >
            <motion.div variants={heroItemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/15 rounded-full text-xs font-mono text-orange-400 uppercase tracking-widest mb-6 w-fit shadow-[0_0_20px_rgba(249,115,22,0.15)] backdrop-blur-md">
              <Sparkles size={12} className="animate-pulse text-orange-400" />
              <span>Desarrollo Web de Alto Rendimiento</span>
            </motion.div>

            <motion.h1 variants={heroItemVariants} className="text-5xl md:text-7xl font-black text-white tracking-tight leading-[1.05] font-display">
              Construyo productos <br />
              digitales que <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent drop-shadow-[0_2px_25px_rgba(249,115,22,0.35)]">escalan</span>
            </motion.h1>

            <motion.div variants={heroItemVariants} className="flex items-center gap-3 mt-6 text-xl md:text-2xl font-semibold font-display" id="hero-rotator">
              <span className="text-gray-400">Trabajando con</span>
              <div className="relative h-9 min-w-[200px] overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={rotateIndex}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="absolute inset-0 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent block font-bold font-mono"
                  >
                    {rotatingWords[rotateIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            <motion.p variants={heroItemVariants} className="text-gray-300 text-base md:text-lg mt-6 max-w-xl leading-relaxed font-sans">
              Desarrollador Full Stack con más de 3 años de experiencia creando aplicaciones rápidas, visualmente atractivas e integradas con Inteligencia Artificial.
            </motion.p>

            <motion.div variants={heroItemVariants} className="flex flex-wrap gap-4 mt-8">
              <button
                onClick={() => smoothScrollTo('proyectos')}
                className="px-6 py-3.5 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 hover:opacity-90 text-white font-mono text-xs uppercase font-bold tracking-widest rounded-2xl flex items-center gap-2 cursor-pointer shadow-lg shadow-orange-500/20 active:scale-98 transition-all interactive-hover hover:scale-[1.03]"
              >
                Ver Proyectos
                <ArrowRight size={14} />
              </button>
              <button
                onClick={() => smoothScrollTo('contacto')}
                className="px-6 py-3.5 bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/15 rounded-2xl text-xs font-mono font-bold uppercase tracking-widest transition-colors cursor-pointer"
              >
                Contáctame
              </button>
            </motion.div>

            <motion.div variants={heroItemVariants} className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 pt-8 border-t border-white/10 max-w-3xl" id="hero-stats-block">
              {stats.map((stat, sIdx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: sIdx * 0.08 }}
                  className="p-4 bg-white/[0.03] border border-white/10 rounded-2xl flex items-start gap-3 backdrop-blur-md"
                >
                  <div className="p-2 bg-white/5 rounded-xl mt-0.5">
                    {stat.icon}
                  </div>
                  <div>
                    <span className="text-2xl font-black text-white font-display block leading-none">
                      {stat.value}
                    </span>
                    <span className="text-[10px] uppercase font-mono text-gray-400 font-semibold tracking-wider mt-1 block">
                      {stat.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </motion.div>

          <motion.div
            style={{ perspective: 1200 }}
            className="lg:col-span-5 relative w-full flex flex-col items-center justify-center min-h-[480px] -mt-16 lg:-mt-40"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              className="absolute -top-10 -right-10 w-[400px] h-[400px] bg-orange-500/40 rounded-full blur-[120px] animate-pulse pointer-events-none"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
              className="absolute -bottom-10 -left-10 w-[400px] h-[400px] bg-orange-500/30 rounded-full blur-[120px] pointer-events-none"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="relative mx-auto aspect-square w-full max-w-md lg:max-w-none"
            >
              <motion.div
                style={{ rotateX: rx, rotateY: ry, x: sx, y: sy }}
                className="relative h-full w-full"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                  className="absolute inset-6 rounded-full border border-orange-500/20"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
                  className="absolute inset-16 rounded-full border border-orange-500/10"
                />

                <div className="absolute inset-8 overflow-hidden rounded-[2rem] border border-orange-500/50 shadow-[0_30px_80px_-10px_rgba(249,115,22,0.35)]">
                  <img
                    src={portrait}
                    alt="Ewil Ascanio"
                    width={960}
                    height={1216}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                  <img
                    src={heroOrb}
                    alt=""
                    aria-hidden
                    width={1216}
                    height={1216}
                    className="absolute -right-1/3 -top-1/3 h-2/3 w-2/3 rounded-full opacity-40 mix-blend-screen blur-sm"
                  />
                </div>

                {floatingChips.map(({ icon: Icon, label, x, y: yy, d }) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
                    transition={{
                      opacity: { delay: 1 + d, duration: 0.5 },
                      scale: { delay: 1 + d, duration: 0.5 },
                      y: { repeat: Infinity, duration: 3 + d, ease: "easeInOut" },
                    }}
                    style={{ left: `calc(50% + ${x})`, top: `calc(50% + ${yy})` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 backdrop-blur-md bg-zinc-900/80 border border-orange-500/40 rounded-2xl px-3 py-2 flex items-center gap-2 shadow-lg"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-orange-500/20 text-orange-400">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-xs font-semibold whitespace-nowrap text-orange-300">{label}</span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

          </motion.div>

        </div>
      </motion.div>
    </section>
  );
}

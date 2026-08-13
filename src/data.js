import maholyImage from './assets/images/pagesoymaho.webp';
import asistenciaImage from './assets/images/dashboarasistencia.webp';

export const WORK_PROCESS = [
  {
    stepNumber: "01",
    title: "Descubrimiento & Estrategia",
    description: "Analizo los cuellos de botella de tu negocio. Definimos metas claras de alcance, conversión y rendimiento antes de escribir una sola línea de código.",
    iconName: "Search"
  },
  {
    stepNumber: "02",
    title: "Arquitectura & UX",
    description: "Diseño la estructura de datos más eficiente (con PostgreSQL o MariaDB) y la interfaz de usuario interactiva cuidando el flujo del usuario ideal.",
    iconName: "Cpu"
  },
  {
    stepNumber: "03",
    title: "Desarrollo de Alto Impacto",
    description: "Implemento el producto usando React, Next.js y Tailwind CSS. Escribo un código limpio, estructurado, modularizado y enfocado en la velocidad extrema.",
    iconName: "Code2"
  },
  {
    stepNumber: "04",
    title: "Optimización & Lanzamiento",
    description: "Someto el sistema a auditorías Lighthouse rigurosas. Aseguro SEO técnico avanzado y un tiempo de carga inferior a 1 segundo antes del despliegue.",
    iconName: "Rocket"
  }
];

export const PROJECTS = [
  {
    id: "1",
    title: "Sistema Ganadero Pro: Pesos, Sanidad y Finanzas",
    description: "Plataforma integral para la gestión ganadera con control de inventario y trazabilidad animal.",
    problemSolved: "Los ganaderos manejaban registros en papel y hojas de cálculo desconectadas.",
    metric: "Gestión centralizada en tiempo real",
    category: "web",
    technologies: ["Next.js", "React", "PostgreSQL", "Tailwind CSS", "JWT"],
    credentials: "Usuario: Demo · Contraseña: 123456",
    imageUrl: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?auto=format&fit=crop&w=800&q=80",
    demoUrl: "https://ganadero-pro-nu.vercel.app/",
    codeUrl: "https://github.com/EwilAscanio/GanaderoPro"
  },
  {
    id: "2",
    title: "Web Profesional - Maholy Rodríguez",
    description: "Sitio web profesional para Maholy Rodríguez, comunicadora social y creadora de contenido, con enfoque en marca personal y portafolio multimedia.",
    problemSolved: "Necesitaba una presencia digital que reflejara su identidad profesional con fotografía, y redes integradas.",
    metric: "Presencia digital profesional unificada",
    category: "web",
    technologies: ["React", "Next.js", "Tailwind CSS", "Vercel"],
    credentials: "Sin Credenciales de acceso",
    imageUrl: maholyImage,
    demoUrl: "https://www.soymahorodriguez.com/",
    codeUrl: "https://github.com/EwilAscanio/soymahorodriguez"
  },
  {
    id: "3",
    title: "Sistema de Asistencia y Membresía - IELFA",
    description: "Sistema de control de asistencia y membresía para la iglesia IELFA, con registro de eventos.",
    problemSolved: "El registro manual de asistencia generaba pérdida de datos y dificultaba el seguimiento.",
    metric: "Registro digital con historial completo",
    category: "web",
    technologies: ["React", "Node.js", "PostgreSQL", "Tailwind CSS"],
    credentials: "Usuario: Demo · Contraseña: 123456",
    imageUrl: asistenciaImage,
    demoUrl: "https://ielfademo.vercel.app/",
    codeUrl: "https://github.com/EwilAscanio/AppIelfa"
  },
 
];

export const TECH_STACK = [
  {
    name: "React",
    category: "frontend",
    level: 95,
    iconName: "Flame",
    description: "Construcción de interfaces interactivas y declarativas usando patrones avanzados de hooks y optimización de renderizados."
  },
  {
    name: "Next.js",
    category: "frontend",
    level: 90,
    iconName: "Layers",
    description: "Arquitectura híbrida optimizada con Server Components, routing dinámico de alto nivel e hidratación ultraveloz."
  },
  {
    name: "React Native",
    category: "frontend",
    level: 85,
    iconName: "Smartphone",
    description: "Aplicaciones móviles multiplataforma (iOS/Android) con componentes nativos, animaciones fluidas y rendimiento de alto nivel."
  },
  {
    name: "JavaScript",
    category: "frontend",
    level: 95,
    iconName: "Braces",
    description: "Dominio profundo del lenguaje: asincronía, closures, eventos y patrones modernos ES6+ para apps web e interfaces interactivas."
  },
  {
    name: "CSS",
    category: "frontend",
    level: 92,
    iconName: "Brush",
    description: "Estilos avanzados con variables, grid, flexbox y animaciones para interfaces adaptativas, pulidas y de alto rendimiento."
  },
  {
    name: "HTML",
    category: "frontend",
    level: 94,
    iconName: "FileCode",
    description: "Estructuras semánticas accesibles y optimizadas para SEO técnico, con marcado limpio y renderizado veloz."
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    level: 95,
    iconName: "Palette",
    description: "Estilizado ágil con diseño atómico, interfaces adaptativas fluidas y micro-animaciones dinámicas de alto rendimiento."
  },
  {
    name: "Node.js",
    category: "backend",
    level: 88,
    iconName: "Server",
    description: "Construcción de APIs REST y WebSocket extremadamente escalables y sin bloqueo de procesos usando arquitecturas modulares."
  },
  {
    name: "PostgreSQL",
    category: "db",
    level: 86,
    iconName: "Database",
    description: "Modelado relacional robusto, optimización de consultas complejas mediante índices parciales y control estricto de transacciones."
  },
  {
    name: "MariaDB",
    category: "db",
    level: 82,
    iconName: "DatabaseBackup",
    description: "Administración eficiente de datos para alta demanda con replicación activa, configuraciones optimizadas y buffers afinados."
  },
  {
    name: "Git & GitHub",
    category: "tools",
    level: 90,
    iconName: "Github",
    description: "Flujos de trabajo robustos (GitFlow), despliegues automatizados mediante CI/CD y control meticuloso de versiones."
  },
  {
    name: "Vite",
    category: "tools",
    level: 85,
    iconName: "Zap",
    description: "Build tool ultrarrápido con hot module replacement instantáneo, optimización de bundles y tiempos de arranque en milisegundos."
  },
  {
    name: "Framer Motion",
    category: "frontend",
    level: 88,
    iconName: "Framer",
    description: "Animaciones declarativas y gestos fluidos de alto rendimiento para interfaces interactivas con transiciones y layouts dinámicos."
  },
  {
    name: "Inteligencia Artificial",
    category: "ia",
    level: 85,
    iconName: "BrainCircuit",
    description: "Integración profunda de modelos avanzados de lenguaje (LLM), procesamiento semántico, embeddings contextuales y agentes estructurados."
  }
];

export const BLOG_POSTS = [
  {
    id: "g1",
    title: "Cómo integré IA en una app web sin morir en el intento",
    excerpt: "Guía técnica para orquestar prompts, manejar latencias asíncronas y asegurar llamadas eficientes mapeando flujos de datos sin bloquear al usuario final.",
    date: "May 24, 2026",
    readTime: "4 min de lectura",
    category: "Inteligencia Artificial",
    slug: "integrar-ia-web"
  },
  {
    id: "g2",
    title: "Optimización de performance en Next.js: Lecciones aprendidas",
    excerpt: "Estrategias de caching dinámico, pre-fetching selectivo y optimización geométrica de imágenes para pulverizar los tiempos de carga en dispositivos móviles lentos.",
    date: "Jun 02, 2026",
    readTime: "6 min de lectura",
    category: "Performance",
    slug: "optimizacion-nextjs"
  },
  {
    id: "g3",
    title: "Por qué el diseño importa tanto como el código",
    excerpt: "La ingeniería de software sin estética es un sistema sin alma. Aprende cómo el ritmo espacial, la consistencia de contraste y la micro-interacción aceleran conversiones de negocio.",
    date: "Jun 05, 2026",
    readTime: "3 min de lectura",
    category: "UX/UI Design",
    slug: "diseno-e-ingenieria"
  }
];

export const GENERAL_STATS = [
  { value: "3+", label: "Años de Especialización Técnica" },
  { value: "500K+", label: "Líneas de Código Entregadas" },
  { value: "15+", label: "Productos de Producción Lanzados" },
  { value: "100%", label: "Tasa de Finalización de Proyectos" }
];

export const HUMAN_INFO = [
  { text: "Powered by café", iconName: "Coffee" },
  { text: "Gamer táctico en mi tiempo libre", iconName: "Gamepad2" },
  { text: "Si el código se puede automatizar, se automatiza", iconName: "Zap" },
  { text: "Integrando IA que resuelve problemas de verdad", iconName: "Brain" }
];

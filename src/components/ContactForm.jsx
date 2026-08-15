import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle, AlertTriangle, MessageSquare, Mail, Flame, GitFork, ExternalLink, ArrowRight, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'El nombre es requerido.';
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'El correo electrónico es requerido.';
    } else if (!emailPattern.test(formData.email)) {
      tempErrors.email = 'El correo electrónico no es válido.';
    }

    if (formData.phone.trim() && formData.phone.trim().length < 7) {
      tempErrors.phone = 'El teléfono es muy corto.';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'El mensaje no puede estar vacío.';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'El mensaje debe tener al menos 10 caracteres.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');

    const templateParams = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
      to_name: 'Ewil Ascanio',
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey)
      .then(() => {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      })
      .catch((error) => {
        console.error('Error al enviar email:', error);
        setStatus('error');
      });
  };

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/EwilAscanio',
      icon: <GitFork size={18} />,
      color: 'hover:text-white hover:bg-white/5 hover:border-white/20',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ewilascanio/',
      icon: <ExternalLink size={18} />,
      color: 'hover:text-blue-400 hover:bg-blue-500/5 hover:border-blue-500/20',
    },
    
  ];

  return (
    <section id="contacto" className="py-24 relative overflow-hidden bg-[#050505] border-t border-white/10">
      <div className="absolute right-[-10%] top-[40%] w-[350px] h-[350px] bg-orange-500/15 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute left-[10%] bottom-[-10%] w-[450px] h-[450px] bg-blue-500/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-orange-400 uppercase tracking-widest inline-flex items-center gap-1.5 mb-4"
          >
            <Mail size={12} />
            Hablemos hoy
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-white tracking-tight font-display"
          >
            ¿Tienes un proyecto <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 bg-clip-text text-transparent">en mente?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ delay: 0.15 }}
            className="text-gray-400 mt-4 max-w-xl mx-auto text-sm md:text-base"
          >
            Estoy disponible para roles remotos de tiempo completo, proyectos freelance y colaboraciones estratégicas con IA y desarrollo moderno.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="bg-white/[0.03] border border-white/10 p-6 rounded-[32px] backdrop-blur-xl">
                <h4 className="text-white font-bold text-lg mb-3 font-display">Información General</h4>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Si deseas discutir un desarrollo urgente, agilizar un sitio lento o estructurar integraciones de IA en tus proyectos actuales, utilicemos el canal que mejor te convenga.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-2xl transition-all border border-transparent hover:border-white/5">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400 flex-shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-gray-500 uppercase font-bold">Respuesta Técnica</p>
                      <a href="mailto:cvx.eascanio@gmail.com" className="text-white text-sm hover:text-orange-400 transition-colors font-mono">
                        ewilascanio@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-2xl transition-all border border-transparent hover:border-white/5">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-400 flex-shrink-0">
                      <MessageSquare size={18} />
                    </div>
                    <div>
                      <p className="text-[10px] font-mono text-gray-500 uppercase font-bold">WhatsApp Directo</p>
                      <a href="https://wa.me/584145942817?text=Hola%20Ewil,%20vi%20tu%20portafolio..." target="_blank" rel="noopener noreferrer" className="text-white text-sm hover:text-green-400 transition-colors font-mono">
                        Mensaje instantáneo
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white/[0.03] border border-white/10 p-6 rounded-[32px] backdrop-blur-xl">
                <h5 className="text-gray-400 text-xs font-mono font-bold tracking-widest uppercase mb-4">Acceso Canales Sociales</h5>
                <div className="grid grid-cols-2 gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`p-3.5 bg-[#050505]/50 border border-white/10 text-gray-400 rounded-2xl flex items-center gap-2 text-xs font-semibold font-mono transition-all uppercase tracking-wide cursor-pointer ${link.color}`}
                    >
                      {link.icon}
                      <span>{link.name}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:mt-0 p-4 bg-green-500/5 border border-green-500/10 rounded-2xl flex items-center gap-3">
              <span className="w-3.5 h-3.5 rounded-full bg-green-500 block animate-pulse relative">
                <span className="absolute inset-0 w-full h-full rounded-full bg-green-400 animate-ping opacity-75" />
              </span>
              <p className="text-[12px] text-green-400 font-mono">
                DISPONIBLE PARA NUEVOS PROYECTOS / DISPATCH STATUS: GLOBAL REMOTO
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white/[0.03] border border-white/10 rounded-[32px] p-6 md:p-8 relative overflow-hidden shadow-2xl h-full flex flex-col justify-center backdrop-blur-xl">
              
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12 flex flex-col items-center"
                    id="contact-success-screen"
                  >
                    <div className="w-16 h-16 rounded-full bg-green-500/10 text-green-400 flex items-center justify-center mb-6">
                      <CheckCircle size={36} className="animate-bounce" />
                    </div>
                    <h3 className="text-white font-extrabold text-2xl mb-3 font-display">Mensaje Recibido, Ewil</h3>
                    <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed mb-8">
                      Gracias por el contacto. He recibido tus detalles e iniciaré la revisión técnica del requerimiento para responderte en menos de 12 horas hábiles.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-mono font-bold cursor-pointer transition-all"
                    >
                      Enviar un nuevo mensaje
                    </button>
                  </motion.div>
                ) : status === 'error' ? (
                  <motion.div
                    key="error"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-12 flex flex-col items-center"
                    id="contact-error-screen"
                  >
                    <div className="w-16 h-16 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mb-6">
                      <AlertTriangle size={36} />
                    </div>
                    <h3 className="text-white font-extrabold text-2xl mb-3 font-display">Error de Conexión</h3>
                    <p className="text-gray-400 text-sm max-w-sm mx-auto leading-relaxed mb-8">
                      No pudimos conectarnos temporalmente con el servidor de seguridad. Por favor, reintenta o escríbeme directamente por WhatsApp.
                    </p>
                    <div className="flex gap-4">
                      <button
                        onClick={() => setStatus('idle')}
                        className="px-5 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-mono font-bold cursor-pointer transition-all"
                      >
                        Reintentar Formulario
                      </button>
                      <a
                        href="https://wa.me/584145942817?text=Hola%20Ewil..."
                        className="px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-xl text-xs font-mono font-bold transition-all"
                      >
                        Ir a WhatsApp
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="space-y-6"
                    id="contact-form-body"
                  >
                    <h3 className="text-white text-xl font-bold font-display flex items-center gap-2">
                      <Send size={18} className="text-orange-400" />
                      Escríbeme un Mensaje Directo
                    </h3>
                    <p className="text-gray-400 text-xs">
                      Campos marcados con asterisco (*) son de entrada estrictamente verificada.
                    </p>

                    <div className="space-y-1">
                      <label className="text-[11px] font-mono font-semibold text-gray-400 uppercase tracking-widest pl-1">
                        Nombre Completo *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        placeholder="ej. Carlos Mendoza"
                        disabled={status === 'loading'}
                        className={`w-full px-4 py-3 bg-[#050505] border text-white text-sm rounded-xl focus:outline-none focus:ring-1 transition-all ${
                          errors.name 
                            ? 'border-red-500/50 focus:ring-red-500/50' 
                            : 'border-white/10 focus:border-orange-500/50 focus:ring-orange-500/50'
                        }`}
                      />
                      {errors.name && <span className="text-[10px] text-red-400 font-mono pl-1">{errors.name}</span>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-mono font-semibold text-gray-400 uppercase tracking-widest pl-1">
                        Correo Electrónico *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="ej. carlos@compañia.com"
                        disabled={status === 'loading'}
                        className={`w-full px-4 py-3 bg-[#050505] border text-white text-sm rounded-xl focus:outline-none focus:ring-1 transition-all ${
                          errors.email 
                            ? 'border-red-500/50 focus:ring-red-500/50' 
                            : 'border-white/10 focus:border-orange-500/50 focus:ring-orange-500/50'
                        }`}
                      />
                      {errors.email && <span className="text-[10px] text-red-400 font-mono pl-1">{errors.email}</span>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-mono font-semibold text-gray-400 uppercase tracking-widest pl-1">
                        Teléfono (opcional)
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: '' });
                        }}
                        placeholder="ej. +58 414 594 2817"
                        disabled={status === 'loading'}
                        className={`w-full px-4 py-3 bg-[#050505] border text-white text-sm rounded-xl focus:outline-none focus:ring-1 transition-all ${
                          errors.phone 
                            ? 'border-red-500/50 focus:ring-red-500/50' 
                            : 'border-white/10 focus:border-orange-500/50 focus:ring-orange-500/50'
                        }`}
                      />
                      {errors.phone && <span className="text-[10px] text-red-400 font-mono pl-1">{errors.phone}</span>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-mono font-semibold text-gray-400 uppercase tracking-widest pl-1">
                        ¿Cómo te ayudo? (Mensaje) *
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: '' });
                        }}
                        placeholder="Describe brevemente tu idea de negocio o requerimiento de software..."
                        disabled={status === 'loading'}
                        className={`w-full px-4 py-3 bg-[#050505] border text-white text-sm rounded-xl focus:outline-none focus:ring-1 transition-all resize-none ${
                          errors.message 
                            ? 'border-red-500/50 focus:ring-red-500/50' 
                            : 'border-white/10 focus:border-orange-500/50 focus:ring-orange-500/50'
                        }`}
                      />
                      {errors.message && <span className="text-[10px] text-red-400 font-mono pl-1">{errors.message}</span>}
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'loading'}
                      className="w-full py-3.5 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-400 text-white font-bold text-xs font-mono uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer relative interactive-hover"
                    >
                      {status === 'loading' ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          <span>Enviando requerimiento...</span>
                        </>
                      ) : (
                        <>
                          <span>Transmitir Detalles</span>
                          <ArrowRight size={14} className="group-hover:translate-x-1" />
                        </>
                      )}
                    </button>
                    
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

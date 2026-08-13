import { useEffect, useRef } from 'react';

export default function ParticlesCanvas() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = 0;
    let height = 0;

    const COLORS = {
      orange: '#FF6B00',
      orangeLight: '#FF8C00',
      blue: '#0055FF',
      blueLight: '#0088FF',
    };

    const mouse = { x: null, y: null, radius: 180 };

    class Particle {
      constructor() {
        this.x = Math.random() * (width || window.innerWidth);
        this.y = Math.random() * (height || window.innerHeight);
        this.size = Math.random() * 2.5 + 1.5;
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.speedY = (Math.random() - 0.5) * 0.6;
        this.color = Math.random() > 0.5
          ? (Math.random() > 0.5 ? COLORS.orange : COLORS.orangeLight)
          : (Math.random() > 0.5 ? COLORS.blue : COLORS.blueLight);
        this.glowColor = this.color;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x > width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > height || this.y < 0) this.speedY = -this.speedY;

        if (this.x < 0) this.x = 0;
        if (this.x > width) this.x = width;
        if (this.y < 0) this.y = 0;
        if (this.y > height) this.y = height;
      }

      draw() {
        if (!ctx) return;
        ctx.shadowBlur = 12;
        ctx.shadowColor = this.glowColor;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    let particlesArray = [];

    const initParticles = (newWidth, newHeight) => {
      particlesArray = [];
      const numberOfParticles = Math.min(140, Math.max(45, Math.floor((newWidth * newHeight) / 9500)));
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
      }
    };

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: newWidth, height: newHeight } = entry.contentRect;
        canvas.width = newWidth;
        canvas.height = newHeight;
        width = newWidth;
        height = newHeight;
        initParticles(newWidth, newHeight);
      }
    });

    resizeObserver.observe(container);

    const handleMouseMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    const isOrangeColor = (color) => {
      return color === COLORS.orange || color === COLORS.orangeLight;
    };

    const connectParticles = () => {
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a + 1; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 130) {
            const hasMouse = mouse.x !== null && mouse.y !== null;
            let mouseDistance = 999999;
            if (hasMouse && mouse.x !== null && mouse.y !== null) {
              const mouseDx = mouse.x - particlesArray[a].x;
              const mouseDy = mouse.y - particlesArray[a].y;
              mouseDistance = Math.sqrt(mouseDx * mouseDx + mouseDy * mouseDy);
            }

            const baseAlpha = 0.12 - distance / 130;

            if (hasMouse && mouseDistance < mouse.radius) {
              const pA = particlesArray[a];
              const pB = particlesArray[b];
              const isOrangeA = isOrangeColor(pA.color);
              const isOrangeB = isOrangeColor(pB.color);
              const isBlueA = !isOrangeA;
              const isBlueB = !isOrangeB;

              ctx.shadowBlur = 8;
              ctx.shadowColor = COLORS.orange;
              ctx.lineWidth = 1.8;

              if (isOrangeA && isOrangeB) {
                ctx.strokeStyle = `rgba(255, 107, 0, ${1 - distance / 130})`;
              } else if (isBlueA && isBlueB) {
                ctx.strokeStyle = `rgba(0, 85, 255, ${1 - distance / 130})`;
              } else {
                ctx.strokeStyle = `rgba(255, 140, 0, ${1 - distance / 130})`;
              }

              ctx.beginPath();
              ctx.moveTo(pA.x, pA.y);
              ctx.lineTo(pB.x, pB.y);
              ctx.stroke();
            } else {
              const pA = particlesArray[a];
              const pB = particlesArray[b];
              const isOrangeA = isOrangeColor(pA.color);
              const isOrangeB = isOrangeColor(pB.color);
              const isBlueA = !isOrangeA;
              const isBlueB = !isOrangeB;

              ctx.shadowBlur = 0;
              ctx.lineWidth = 0.5;

              if (isOrangeA && isOrangeB) {
                ctx.strokeStyle = `rgba(255, 107, 0, ${baseAlpha})`;
              } else if (isBlueA && isBlueB) {
                ctx.strokeStyle = `rgba(0, 85, 255, ${baseAlpha})`;
              } else {
                ctx.strokeStyle = `rgba(0, 136, 255, ${baseAlpha * 0.7})`;
              }

              ctx.beginPath();
              ctx.moveTo(pA.x, pA.y);
              ctx.lineTo(pB.x, pB.y);
              ctx.stroke();
            }
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.shadowBlur = 0;

      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
      }

      connectParticles();
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      resizeObserver.disconnect();
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      id="particles-container" 
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-auto bg-[#0a0a1a]"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}

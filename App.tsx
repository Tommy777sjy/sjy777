import React, { useState, useEffect, useRef } from 'react';
import MagicTree from './components/MagicTree';

// Component for colorful fireworks blooming around the text
const TextFireworks = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size to match container plus padding
    let width = canvas.width = canvas.offsetWidth;
    let height = canvas.height = canvas.offsetHeight;

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
      color: string;
      size: number;
    }

    const particles: Particle[] = [];
    // Five colors: Red, Green, Blue, Gold, Purple/Pink
    const colors = ['#FF0055', '#00FF88', '#00CCFF', '#FFD700', '#FF00CC', '#FFFFFF'];

    const spawnFirework = () => {
      // Spawn somewhat randomly, biased towards center where text is
      const x = Math.random() * width;
      const y = Math.random() * height * 0.8; // Bias slightly up
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      // Explosion count
      const count = 15 + Math.random() * 15;
      
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2 + 1;
        particles.push({
          x, y,
          vx: Math.cos(angle) * speed * 0.5,
          vy: Math.sin(angle) * speed * 0.5,
          life: 1.0,
          color,
          size: Math.random() * 2 + 0.5
        });
      }
    };

    const loop = () => {
      ctx.clearRect(0, 0, width, height);

      // Chance to spawn a new firework
      if (Math.random() < 0.08) { 
        spawnFirework();
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.03; // Gravity
        p.life -= 0.02; // Fade out

        if (p.life <= 0) {
          particles.splice(i, 1);
        } else {
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(loop);
    };

    const handleResize = () => {
        if(canvas) {
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        }
    };
    window.addEventListener('resize', handleResize);

    const animId = requestAnimationFrame(loop);
    return () => {
        cancelAnimationFrame(animId);
        window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute -inset-20 w-[calc(100%+10rem)] h-[calc(100%+10rem)] pointer-events-none z-0 mix-blend-screen opacity-80" />;
};

const App: React.FC = () => {
  const [isGalaxyMode, setIsGalaxyMode] = useState(false);

  return (
    <main className="w-screen h-screen relative overflow-hidden bg-[#02000f]">
      {/* Background Gradient overlay for extra depth - Fairytale Night Sky */}
      {/* Wrapped in a div to control opacity for instant transition to Galaxy */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${isGalaxyMode ? 'opacity-0' : 'opacity-100'}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#1a0b2e_0%,_#0f0518_40%,_#000000_100%)] pointer-events-none z-0" />
        
        {/* Subtle magical fog/glow spots in background */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />
      </div>

      {/* The 3D Scene */}
      <div className="absolute inset-0 z-10">
        <MagicTree onInteractionChange={setIsGalaxyMode} />
      </div>

      {/* Text Overlay - Top Left */}
      <div className="absolute top-8 left-8 z-20 pointer-events-none select-none">
        <div className="relative group p-4">
          
          {/* Colorful Fireworks Effect Layer */}
          <TextFireworks />

          {/* Glowing text effect */}
          <h1 className="text-4xl md:text-6xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-yellow-200 to-amber-100 drop-shadow-[0_0_25px_rgba(255,215,0,1)] filter brightness-125 animate-pulse-slow relative z-10">
            Tommy777的礼物
          </h1>
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-yellow-400 to-transparent mt-4 opacity-100 shadow-[0_0_15px_#ffd700] relative z-10"></div>
          
          {/* Increased text size for Merry Christmas with strong glow */}
          <p 
            className="text-white text-3xl md:text-5xl tracking-[0.1em] mt-3 font-serif italic relative z-10"
            style={{
              textShadow: '0 0 10px #fff, 0 0 20px #ff00de, 0 0 30px #ff00de, 0 0 40px #ff00de'
            }}
          >
            Merry Christmas
          </p>
        </div>
      </div>
    </main>
  );
};

export default App;
import React, { useEffect, useRef } from 'react';

export const GENIUS_ATTENDANCE_CALCULATOR_INTERACTIVE_BG = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId: number;

    class Ember {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      alpha: number;
      decay: number;
      color: string;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height + height; // Start below or random
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -Math.random() * 1 - 0.2; // Always move up
        this.size = Math.random() * 3 + 1;
        this.alpha = Math.random() * 0.5 + 0.1;
        this.decay = Math.random() * 0.002 + 0.001;
        
        // Attractive horror palette: Deep reds, burnt oranges, ash greys
        const colors = [
          '220, 38, 38',   // Red-600
          '185, 28, 28',   // Red-700
          '153, 27, 27',   // Red-800
          '255, 100, 100', // Light Red
          '100, 100, 100', // Grey
          '50, 50, 50'     // Dark Grey
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      reset() {
        this.x = Math.random() * width;
        this.y = height + 10;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = -Math.random() * 1 - 0.2;
        this.size = Math.random() * 3 + 1;
        this.alpha = Math.random() * 0.5 + 0.5;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= this.decay;

        // Wiggle effect
        this.x += Math.sin(this.y * 0.005) * 0.1; // Smoother wiggle

        if (this.alpha <= 0 || this.y < -10) {
          this.reset();
        }
      }

      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgb(${this.color})`;
        ctx.shadowBlur = 15; // Softer glow
        ctx.shadowColor = `rgb(${this.color})`;
        ctx.fill();
        ctx.restore();
      }
    }

    const embers: Ember[] = [];
    const emberCount = 100; // Reduced count for cleaner look
    
    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      embers.length = 0;
      for (let i = 0; i < emberCount; i++) {
        const ember = new Ember();
        ember.y = Math.random() * height; // Distribute initially
        embers.push(ember);
      }
    };

    const animate = () => {
      if (!ctx) return;
      
      // Clear with a trail effect for "smeary" horror look
      ctx.fillStyle = 'rgba(5, 5, 5, 0.1)'; // More transparency for smoother trails
      ctx.fillRect(0, 0, width, height);

      // Draw subtle vignette/fog
      const gradient = ctx.createRadialGradient(width / 2, height / 2, width / 4, width / 2, height / 2, width);
      gradient.addColorStop(0, 'rgba(20, 0, 0, 0)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0.6)'); // Lighter vignette
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      embers.forEach(ember => {
        ember.update();
        ember.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => init();
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none bg-black"
    />
  );
};

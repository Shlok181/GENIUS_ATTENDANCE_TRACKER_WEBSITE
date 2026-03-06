import React, { useEffect, useRef } from "react";

interface InteractiveMeshBackgroundProps {
  colors?: string[];
  isDarkMode?: boolean;
}

export const GENIUS_ATTENDANCE_CALCULATOR_MESH = ({ colors = ["#9333ea", "#2563eb", "#059669"], isDarkMode = true }: InteractiveMeshBackgroundProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, isDown: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let animationFrameId: number;

    // Grid Configuration
    const gridSize = 50;
    let cols = 0;
    let rows = 0;
    let points: { x: number; y: number; originX: number; originY: number; vx: number; vy: number }[][] = [];
    
    // Particles Configuration
    const numParticles = 40;
    let particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number; color: string }[] = [];

    const initGrid = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width;
      canvas.height = height;
      
      cols = Math.ceil(width / gridSize) + 1;
      rows = Math.ceil(height / gridSize) + 1;
      points = [];

      for (let i = 0; i < cols; i++) {
        points[i] = [];
        for (let j = 0; j < rows; j++) {
          const x = i * gridSize;
          const y = j * gridSize;
          points[i][j] = {
            x,
            y,
            originX: x,
            originY: y,
            vx: 0,
            vy: 0
          };
        }
      }

      particles = [];
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          size: Math.random() * 3 + 1,
          alpha: Math.random() * 0.5 + 0.1,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      const time = Date.now() * 0.001;
      
      // Update and Draw Particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Mouse interaction with particles
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 100) {
          const force = (100 - dist) / 100;
          const angle = Math.atan2(dy, dx);
          // Push away from mouse
          p.vx -= Math.cos(angle) * force * 0.5;
          p.vy -= Math.sin(angle) * force * 0.5;
        }
        
        // Add extra force if mouse is down
        if (mouseRef.current.isDown && dist < 200) {
           const force = (200 - dist) / 200;
           const angle = Math.atan2(dy, dx);
           p.vx += Math.cos(angle) * force * 2;
           p.vy += Math.sin(angle) * force * 2;
        }

        // Friction and speed limit
        p.vx *= 0.95;
        p.vy *= 0.95;
        
        // Base movement
        p.vx += (Math.random() - 0.5) * 0.1;
        p.vy += (Math.random() - 0.5) * 0.1;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * (0.5 + Math.sin(time * 2 + p.x) * 0.5); // Twinkle effect
        ctx.fill();
      });

      // Update Points
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const p = points[i][j];
          
          // Mouse Interaction
          const dx = mouseRef.current.x - p.originX;
          const dy = mouseRef.current.y - p.originY;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = mouseRef.current.isDown ? 400 : 250;
          
          let targetX = p.originX;
          let targetY = p.originY;

          // Wave effect
          const waveX = Math.sin(time + i * 0.2) * 5;
          const waveY = Math.cos(time + j * 0.2) * 5;
          targetX += waveX;
          targetY += waveY;

          if (dist < maxDist) {
            const angle = Math.atan2(dy, dx);
            const force = (maxDist - dist) / maxDist;
            const push = mouseRef.current.isDown ? force * -80 : force * 50; // Pull if clicked, push otherwise
            
            targetX -= Math.cos(angle) * push;
            targetY -= Math.sin(angle) * push;
          }

          // Elasticity
          p.vx += (targetX - p.x) * 0.08;
          p.vy += (targetY - p.y) * 0.08;
          p.vx *= 0.85; // Friction
          p.vy *= 0.85;

          p.x += p.vx;
          p.y += p.vy;
        }
      }

      // Draw Lines
      ctx.strokeStyle = colors[0] || "#4f46e5";
      ctx.lineWidth = 1;
      ctx.globalAlpha = isDarkMode ? 0.15 : 0.3;

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const p = points[i][j];

          if (i < cols - 1) {
            const pRight = points[i + 1][j];
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pRight.x, pRight.y);
            ctx.stroke();
          }

          if (j < rows - 1) {
            const pBottom = points[i][j + 1];
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pBottom.x, pBottom.y);
            ctx.stroke();
          }
        }
      }

      // Draw Active Points (near mouse)
      ctx.globalAlpha = 1;
      ctx.fillStyle = colors[1] || "#ec4899";

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const p = points[i][j];
          const dx = mouseRef.current.x - p.x;
          const dy = mouseRef.current.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const size = (1 - dist / 150) * (mouseRef.current.isDown ? 5 : 3);
            ctx.globalAlpha = (1 - dist / 150) * (isDarkMode ? 0.8 : 0.5);
            ctx.beginPath();
            ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    const handleResize = () => {
      initGrid();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      mouseRef.current = {
        ...mouseRef.current,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    };
    
    const handleMouseDown = () => {
      mouseRef.current.isDown = true;
    };
    
    const handleMouseUp = () => {
      mouseRef.current.isDown = false;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    initGrid();
    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, [colors, isDarkMode]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {/* Background Gradient */}
      <div 
        className={`absolute inset-0 transition-colors duration-1000 ${isDarkMode ? 'opacity-40' : 'opacity-20'}`}
        style={{
          background: `radial-gradient(circle at 50% 50%, ${colors[0]}30 0%, transparent 60%), radial-gradient(circle at 80% 20%, ${colors[1]}20 0%, transparent 50%), radial-gradient(circle at 20% 80%, ${colors[2]}20 0%, transparent 50%)`
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0" />
    </div>
  );
};

import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface AuraBackgroundProps {
  colors?: string[];
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  baseX: number;
  baseY: number;
  density: number;
}

export const GENIUS_ATTENDANCE_CALCULATOR_AURA = ({ colors = ["#9333ea", "#2563eb", "#059669"] }: AuraBackgroundProps) => {
  const mousePosition = useRef({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>();

  // Motion values for blob interaction
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 50, stiffness: 100 };

  // Blob 1: Subtle movement
  const x1 = useSpring(useTransform(mouseX, (val) => val * 0.05), springConfig);
  const y1 = useSpring(useTransform(mouseY, (val) => val * 0.05), springConfig);

  // Blob 2: Opposite movement (parallax)
  const x2 = useSpring(useTransform(mouseX, (val) => val * -0.08), springConfig);
  const y2 = useSpring(useTransform(mouseY, (val) => val * -0.08), springConfig);

  // Blob 3: More pronounced movement
  const x3 = useSpring(useTransform(mouseX, (val) => val * 0.1), springConfig);
  const y3 = useSpring(useTransform(mouseY, (val) => val * 0.1), springConfig);

  // Handle Mouse Move for Aura Blobs
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Update ref for canvas
      mousePosition.current = {
        x: e.clientX,
        y: e.clientY,
      };

      // Update motion values for blobs (centered coordinates)
      const { innerWidth, innerHeight } = window;
      mouseX.set(e.clientX - innerWidth / 2);
      mouseY.set(e.clientY - innerHeight / 2);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Canvas Particle System
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = container.clientWidth;
    let height = container.clientHeight;

    const initCanvas = () => {
      width = container.clientWidth;
      height = container.clientHeight;
      canvas.width = width;
      canvas.height = height;
      
      // Create Particles
      const particleCount = Math.min(Math.floor((width * height) / 15000), 100); // Responsive count
      particlesRef.current = [];
      
      for (let i = 0; i < particleCount; i++) {
        const size = Math.random() * 2 + 1;
        const x = Math.random() * width;
        const y = Math.random() * height;
        const directionX = (Math.random() * 2) - 1;
        const directionY = (Math.random() * 2) - 1;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particlesRef.current.push({
          x,
          y,
          vx: directionX,
          vy: directionY,
          size,
          color,
          baseX: x,
          baseY: y,
          density: (Math.random() * 30) + 1,
        });
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Update and Draw Particles
      particlesRef.current.forEach((particle) => {
        // Movement
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Bounce off edges
        if (particle.x > width || particle.x < 0) particle.vx = -particle.vx;
        if (particle.y > height || particle.y < 0) particle.vy = -particle.vy;

        // Mouse Interaction (Repulsion/Attraction)
        // Let's do a subtle attraction to mouse for "Genius" feel
        const dx = mousePosition.current.x - particle.x;
        const dy = mousePosition.current.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 200;

        if (distance < maxDistance) {
          const forceDirectionX = dx / distance;
          const forceDirectionY = dy / distance;
          const force = (maxDistance - distance) / maxDistance;
          const directionX = forceDirectionX * force * particle.density * 0.05;
          const directionY = forceDirectionY * force * particle.density * 0.05;
          
          particle.x += directionX;
          particle.y += directionY;
        }

        // Draw Particle
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();
      });

      // Draw Connections
      connectParticles(ctx, width, height);

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    const connectParticles = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      const opacityValue = 1;
      for (let a = 0; a < particlesRef.current.length; a++) {
        // Connect to other particles
        for (let b = a; b < particlesRef.current.length; b++) {
          const dx = particlesRef.current[a].x - particlesRef.current[b].x;
          const dy = particlesRef.current[a].y - particlesRef.current[b].y;
          const distance = dx * dx + dy * dy;

          if (distance < (width/7) * (height/7)) {
            const opacity = 1 - (distance / 20000);
            if (opacity > 0) {
              ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.15})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(particlesRef.current[a].x, particlesRef.current[a].y);
              ctx.lineTo(particlesRef.current[b].x, particlesRef.current[b].y);
              ctx.stroke();
            }
          }
        }

        // Connect to mouse
        const dx = particlesRef.current[a].x - mousePosition.current.x;
        const dy = particlesRef.current[a].y - mousePosition.current.y;
        const distance = dx * dx + dy * dy;
        const mouseConnectDistance = 20000; // Adjust for connection range

        if (distance < mouseConnectDistance) {
            const opacity = 1 - (distance / mouseConnectDistance);
            if (opacity > 0) {
              ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.2})`; // Slightly brighter for mouse connection
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(particlesRef.current[a].x, particlesRef.current[a].y);
              ctx.lineTo(mousePosition.current.x, mousePosition.current.y);
              ctx.stroke();
            }
        }
      }
    };

    initCanvas();
    animate();

    const handleResize = () => {
      initCanvas();
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [colors]); // Removed mousePosition from dependency array

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Base Gradient */}
      <div className="absolute inset-0 bg-slate-950" />
      
      {/* Animated Aura Blobs (Background Layer) */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          filter: ["hue-rotate(0deg)", "hue-rotate(90deg)", "hue-rotate(0deg)"],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full blur-[120px] opacity-40"
        style={{ backgroundColor: colors[0], x: x1, y: y1 }}
      />
      
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3],
          filter: ["hue-rotate(90deg)", "hue-rotate(180deg)", "hue-rotate(90deg)"],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full blur-[100px] opacity-40"
        style={{ backgroundColor: colors[1], x: x2, y: y2 }}
      />
      
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
          filter: ["hue-rotate(180deg)", "hue-rotate(270deg)", "hue-rotate(180deg)"],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 5 }}
        className="absolute -bottom-[10%] left-[20%] w-[50%] h-[50%] rounded-full blur-[80px] opacity-40"
        style={{ backgroundColor: colors[2], x: x3, y: y3 }}
      />

      {/* Canvas Particle Network (Top Layer) */}
      <canvas 
        ref={canvasRef}
        className="absolute inset-0 z-0 opacity-60"
      />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] opacity-20" />
    </div>
  );
};

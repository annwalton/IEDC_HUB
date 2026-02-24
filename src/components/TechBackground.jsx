import { useEffect, useRef } from "react";

const TechBackground = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    // --- CONFIGURATION ---
    const config = {
      particleCount: window.innerWidth < 768 ? 60 : 120, // More particles on desktop
      connectionDist: 120,
      mouseDist: 150,
      baseSpeed: 0.5,
      colors: ["#FFD700", "#FFFFFF", "#FF6B6B"], // Gold, White, Light Red
    };

    let particles = [];
    let mouse = { x: null, y: null };

    // Handle Resize
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Track Mouse
    window.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    window.addEventListener("mouseleave", () => {
      mouse.x = null;
      mouse.y = null;
    });

    // --- PARTICLE CLASS ---
    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * config.baseSpeed;
        this.vy = (Math.random() - 0.5) * config.baseSpeed;
        this.size = Math.random() * 2 + 1; // Size 1-3px
        this.color = config.colors[Math.floor(Math.random() * config.colors.length)];
        // Pulse Effect Variables
        this.baseSize = this.size;
        this.pulseSpeed = 0.05;
        this.pulseAngle = Math.random() * Math.PI * 2;
      }

      update() {
        // 1. Move
        this.x += this.vx;
        this.y += this.vy;

        // 2. Pulse Size
        this.pulseAngle += this.pulseSpeed;
        this.size = this.baseSize + Math.sin(this.pulseAngle) * 0.5;

        // 3. Bounce off edges
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        // 4. Mouse Gravity (The "Magnet" Effect)
        if (mouse.x != null) {
          let dx = mouse.x - this.x;
          let dy = mouse.y - this.y;
          let distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < config.mouseDist) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (config.mouseDist - distance) / config.mouseDist;
            
            // Gently pull towards mouse
            this.vx += forceDirectionX * force * 0.05;
            this.vy += forceDirectionY * force * 0.05;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, Math.abs(this.size), 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
      }
    }

    // Initialize
    for (let i = 0; i < config.particleCount; i++) {
      particles.push(new Particle());
    }

    // --- ANIMATION LOOP ---
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw Background Gradient
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      gradient.addColorStop(0, "#2b0000"); // Deep Maroon
      gradient.addColorStop(1, "#0f0000"); // Blackish
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 2. Update & Draw Particles
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // 3. Draw Connections (The "Network")
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < config.connectionDist) {
            const opacity = 1 - distance / config.connectionDist;
            ctx.strokeStyle = `rgba(255, 215, 0, ${opacity * 0.5})`; // Gold Lines
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
        
        // Connect to Mouse
        if (mouse.x != null) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < config.mouseDist) {
            ctx.strokeStyle = `rgba(255, 255, 255, 0.3)`; // White line to cursor
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", () => {});
      window.removeEventListener("mouseleave", () => {});
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 -z-10 w-full h-full" />;
};

export default TechBackground;
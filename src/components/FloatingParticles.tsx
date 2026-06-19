import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

interface FloatingParticlesProps {
  density?: "low" | "medium" | "high";
}

export default function FloatingParticles({ density = "medium" }: FloatingParticlesProps) {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate a fixed set of floating background particles
    const colors = [
      "rgba(139, 92, 246, 0.4)", // Purple
      "rgba(6, 182, 212, 0.4)",  // Cyan
      "rgba(236, 72, 153, 0.4)",  // Pink
      "rgba(255, 255, 255, 0.2)"  // Soft White
    ];

    const particleCounts = {
      low: 12,
      medium: 28,
      high: 50
    };

    const count = particleCounts[density];

    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1.5,
      duration: Math.random() * 12 + 8,
      delay: Math.random() * -5,
      color: colors[i % colors.length]
    }));

    setParticles(generated);
  }, [density]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Dynamic Nebulae Orbs */}
      <div className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-purple-600/10 blur-[120px] dark:bg-purple-950/15 animate-pulse-slow" />
      <div className="absolute -bottom-[10%] -right-[10%] w-[50vw] h-[50vw] rounded-full bg-cyan-600/10 blur-[100px] dark:bg-cyan-950/15 animate-pulse-slow" style={{ animationDelay: "2s" }} />

      {/* Grid Mesh */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"
      />

      {/* Floating Particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 10px ${p.color}`,
            animation: `float ${p.duration}s ease-in-out infinite`,
            animationDelay: `${p.delay}s`
          }}
        />
      ))}
    </div>
  );
}

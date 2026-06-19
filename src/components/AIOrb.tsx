interface AIOrbProps {
  status: "idle" | "thinking" | "success";
}

export default function AIOrb({ status }: AIOrbProps) {
  // Alter animation speeds and glows based on status
  const glowClass = {
    idle: "from-purple-500/30 via-pink-500/10 to-cyan-500/30 shadow-[0_0_50px_rgba(139,92,246,0.3)]",
    thinking: "from-cyan-400/50 via-purple-500/30 to-pink-500/50 shadow-[0_0_80px_rgba(6,182,212,0.6)] animate-pulse",
    success: "from-emerald-500/40 via-cyan-400/20 to-purple-500/40 shadow-[0_0_70px_rgba(16,185,129,0.5)]"
  }[status];

  const speedClass = {
    idle: "duration-[10s]",
    thinking: "duration-[2s] animate-spin",
    success: "duration-[6s]"
  }[status];

  return (
    <div className="relative w-48 h-48 mx-auto flex items-center justify-center p-4">
      {/* Outer Pulse Ring */}
      <div 
        className={`absolute inset-0 rounded-full bg-gradient-to-tr opacity-25 blur-xl transition-all ${glowClass}`} 
      />

      {/* Outer Orbital Orbit */}
      <div 
        className={`absolute w-full h-full rounded-full border border-dashed border-cyan-500/20 animate-spin ${
          status === "thinking" ? "duration-1000" : "duration-[18s]"
        }`} 
      />

      {/* Middle Orbital Orbit */}
      <div 
        className={`absolute w-[80%] h-[80%] rounded-full border border-purple-500/30 animate-spin transition-all ${speedClass}`}
        style={{ animationDirection: "reverse" }}
      />

      {/* Core Plasma Sphere */}
      <div className={`relative w-28 h-28 rounded-full bg-gradient-to-tr ${glowClass} flex items-center justify-center overflow-hidden transition-all duration-700`}>
        {/* Swirl Overlays */}
        <div className="absolute inset-2 rounded-full bg-slate-950/80 backdrop-blur-md flex items-center justify-center">
          <div className="relative w-22 h-22 rounded-full bg-gradient-to-br from-violet-600/20 via-cyan-500/10 to-fuchsia-600/20 flex items-center justify-center">
            {/* Inner Scanning Line/Pulse */}
            <div className={`w-14 h-14 rounded-full bg-cyan-400/10 flex items-center justify-center shadow-inner ${
              status === "thinking" ? "scale-125 duration-500 animate-ping" : "animate-pulse"
            }`}>
              <div className="w-6 h-6 rounded-full bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,1)]" />
            </div>
          </div>
        </div>
      </div>

      {/* Floating Sparkles around the orb */}
      <div className="absolute top-2 left-6 w-2 h-2 rounded-full bg-purple-400 opacity-60 animate-bounce" />
      <div className="absolute bottom-4 right-8 w-1.5 h-1.5 rounded-full bg-pink-400 opacity-70 animate-bounce" style={{ animationDelay: "1s" }} />
      <div className="absolute top-1/2 right-2 w-2 h-2 rounded-full bg-cyan-400 opacity-80 animate-ping" style={{ animationDelay: "1.5s" }} />
    </div>
  );
}

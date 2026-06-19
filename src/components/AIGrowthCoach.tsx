import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Sparkles, 
  Upload, 
  Sliders, 
  CheckSquare, 
  Square, 
  TrendingUp, 
  Clock, 
  Calendar, 
  MessageSquare, 
  Image as ImageIcon, 
  Video, 
  ArrowRight, 
  Link2, 
  RefreshCw, 
  Users, 
  Activity, 
  Award, 
  Map, 
  FileText, 
  ThumbsUp, 
  Smile, 
  CheckCircle, 
  Play, 
  RotateCcw,
  Sparkle
} from "lucide-react";

interface AIGrowthCoachProps {
  onSuccessNotification?: (msg: string) => void;
}

export default function AIGrowthCoach({ onSuccessNotification }: AIGrowthCoachProps) {
  // Input fields
  const [instUrl, setInstUrl] = useState("");
  const [ytUrl, setYtUrl] = useState("");
  const [captionText, setCaptionText] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  
  // Thumbnail
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [isImprovedThumbnail, setIsImprovedThumbnail] = useState(false);

  // States
  const [analyzeStatus, setAnalyzeStatus] = useState<"idle" | "scanning" | "success">("idle");
  const [showConfetti, setShowConfetti] = useState(false);
  
  // Simulated stats state (allows improving / rewriting)
  const [contentScore, setContentScore] = useState(88);
  const [hookVersion, setHookVersion] = useState(0);
  const [captionVersion, setCaptionVersion] = useState(0);
  const [hashtagList, setHashtagList] = useState([
    "#AItools", "#StudentHacks", "#TechTips", "#Productivity", "#StudySmart", "#DigitalCreator"
  ]);
  const [isImprovingThumbnailActive, setIsImprovingThumbnailActive] = useState(false);

  // Checklist state
  const [checklist, setChecklist] = useState([
    { id: 1, text: "Improve hook", completed: false, scoreReward: 3 },
    { id: 2, text: "Replace thumbnail", completed: false, scoreReward: 4 },
    { id: 3, text: "Add CTA", completed: false, scoreReward: 2 },
    { id: 4, text: "Schedule post between 7-8 PM", completed: false, scoreReward: 2 },
    { id: 5, text: "Republish optimized version", completed: false, scoreReward: 2 },
  ]);

  // Hook simulated library
  const hooksPool = [
    {
      original: "You won't believe this AI trick...",
      analyzed: ["Too generic", "Missing curiosity", "Weak emotional trigger"],
      options: [
        "I tested 17 AI tools and only one changed everything.",
        "Nobody talks about this AI hack."
      ]
    },
    {
      original: "Look at my design setup right now",
      analyzed: ["Fails to offer immediate value value", "First 3s contains no curiosity gap", "Lacks active verbs"],
      options: [
        "This $12 space accessory completely cured my workstation eye strain.",
        "The exact workflow secret that saved me 25 hours this single week."
      ]
    },
    {
      original: "Here is how to create templates faster",
      analyzed: ["Extremely academic tone", "No personal story connection", "Low dynamic tension"],
      options: [
        "I simplified 500 layers into exactly 1 key button.",
        "This template is basically a cheatcode for creators."
      ]
    }
  ];

  const captionsPool = [
    {
      original: "AI tools are useful for students.",
      optimized: "I tested 5 AI tools every student should know.\n\nThe last one saved me 3 hours every day.\n\nWhich one would you try?",
      improvements: ["Added curiosity", "Improved readability", "Added CTA (Call to Action)", "Shortened sentences"]
    },
    {
      original: "Check out my new travel layout in Tokyo.",
      optimized: "I lived inside an underground capsule for 48h to build this.\n\nHere’s why traditional travel content is officially dead.\n\nWould you spend a night here?",
      improvements: ["High sensory hook", "Curiosity loop", "CTA engagement focus", "Mobile-optimized line breaks"]
    }
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setUploadedFileName(file.name);
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) setThumbnailUrl(event.target.result as string);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const handleLocalUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFileName(file.name);
      if (file.type.startsWith("image/")) {
        const reader = new FileReader();
        reader.onload = (event) => {
          if (event.target?.result) setThumbnailUrl(event.target.result as string);
        };
        reader.readAsDataURL(file);
      }
    }
  };

  const triggerAnalysis = () => {
    setAnalyzeStatus("scanning");
    setTimeout(() => {
      setAnalyzeStatus("success");
      setContentScore(88);
      // reset checklist
      setChecklist(prev => prev.map(item => ({ ...item, completed: false })));
      if (onSuccessNotification) {
        onSuccessNotification("Omni Growth Strategy mapped out by AI Coach!");
      }
    }, 2000);
  };

  // Toggle dynamic checklist item. Improves the score & triggers confetti!
  const handleChecklistToggle = (id: number) => {
    setChecklist(prev => {
      const itemToUpdate = prev.find(item => item.id === id);
      if (!itemToUpdate) return prev;
      
      const newCompletedState = !itemToUpdate.completed;
      const scoreDiff = newCompletedState ? itemToUpdate.scoreReward : -itemToUpdate.scoreReward;
      
      const nextScore = Math.min(100, Math.max(30, contentScore + scoreDiff));
      setContentScore(nextScore);

      if (newCompletedState) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2500);
      }

      return prev.map(item => item.id === id ? { ...item, completed: newCompletedState } : item);
    });
  };

  const handleRegenHooks = () => {
    setHookVersion(prev => (prev + 1) % hooksPool.length);
    if (onSuccessNotification) onSuccessNotification("Generating custom interactive hooks...");
  };

  const handleRewriteCaption = () => {
    setCaptionVersion(prev => (prev + 1) % captionsPool.length);
    if (onSuccessNotification) onSuccessNotification("Caption restructured via cognitive optimizer.");
  };

  const handleGenerateMoreHashtags = () => {
    const freshTags = [
      ["#CreatorsLife", "#AIArt", "#Strategy101", "#MarketingTips", "#NoCodeTools", "#TechCrunch"],
      ["#ViralGrowth", "#InstaHacks", "#YouTubeLaunch", "#SubscribersSecret", "#EngagementMetrics", "#GrowthHacker"],
      ["#TechAesthetics", "#ObsidianFlow", "#MinimalCreator", "#CreatorEconomy", "#FigmaTips", "#SaaSGrowth"]
    ][Math.floor(Math.random() * 3)];
    setHashtagList(freshTags);
    if (onSuccessNotification) onSuccessNotification("Retrieved trending niche hashtags.");
  };

  // Thumbnail improver toggle
  const handleImproveThumbnail = () => {
    setIsImprovingThumbnailActive(true);
    setTimeout(() => {
      setIsImprovedThumbnail(prev => !prev);
      setIsImprovingThumbnailActive(false);
      
      // Give small bump in main score if thumb is improved
      if (!isImprovedThumbnail) {
        setContentScore(prev => Math.min(100, prev + 5));
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 2500);
      }
    }, 1500);
  };

  // Render Star Utility
  const renderStars = (count: number) => {
    return (
      <div className="flex gap-0.5 text-amber-400">
        {Array.from({ length: 5 }).map((_, idx) => (
          <span key={idx} className="text-sm">
            {idx < count ? "★" : "☆"}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12 relative">
      
      {/* SVG Confetti Overlay */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 flex items-center justify-center">
          <div className="absolute inset-x-0 top-0 h-screen overflow-hidden flex items-start justify-center">
            {Array.from({ length: 48 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  x: Math.random() * window.innerWidth - window.innerWidth / 2, 
                  y: -50,
                  rotate: 0,
                  opacity: 1 
                }}
                animate={{ 
                  y: window.innerHeight + 100,
                  rotate: Math.random() * 360,
                  opacity: 0
                }}
                transition={{ 
                  duration: 2 + Math.random() * 2, 
                  ease: "easeOut",
                  repeat: 0
                }}
                className="absolute w-2 h-4 sm:w-3 sm:h-6"
                style={{
                  backgroundColor: ["#A855F7", "#06B6D4", "#F43F5E", "#EAB308", "#10B981"][Math.floor(Math.random() * 5)],
                  borderRadius: "2px"
                }}
              />
            ))}
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] font-mono uppercase tracking-wider mb-2">
            <Sparkle className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            AI Growth Coach
          </div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-white">
            AI Growth Coach
          </h2>
          <p className="text-xs text-slate-400 max-w-xl mt-1">
            Your personal AI strategist for content growth. Map retention algorithms, optimize hooks, and design thumbnails.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={() => {
              setInstUrl("");
              setYtUrl("");
              setCaptionText("");
              setUploadedFileName(null);
              setThumbnailUrl(null);
              setAnalyzeStatus("idle");
              setContentScore(88);
            }}
            className="px-3.5 py-2 rounded-xl bg-slate-900 border border-white/5 text-slate-400 hover:text-white transition-all text-xs font-mono flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            RESET MODULE
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= SECTION 1: CONTENT INPUT ================= */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#111625] to-[#0A0D15] p-5 sm:p-6 rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] space-y-5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block font-bold">Content Input</span>
            <span className="text-[9px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 rounded-md border border-white/5">PRO LIVE</span>
          </div>

          <div className="space-y-4 text-left">
            {/* Instagram / YT inputs */}
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider">Instagram URL</label>
                <div className="relative">
                  <Link2 className="absolute left-3 top-2.5 w-3.5 h-3.5 text-pink-500" />
                  <input
                    type="text"
                    value={instUrl}
                    onChange={(e) => setInstUrl(e.target.value)}
                    placeholder="https://instagram.com/reel/..."
                    className="w-full bg-slate-950 border border-white/5 rounded-xl py-2.5 pl-9 pr-3 text-xs text-slate-200 outline-none focus:border-pink-500/50"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider">YouTube Video URL</label>
                <div className="relative">
                  <Link2 className="absolute left-3 top-2.5 w-3.5 h-3.5 text-red-500" />
                  <input
                    type="text"
                    value={ytUrl}
                    onChange={(e) => setYtUrl(e.target.value)}
                    placeholder="https://youtube.com/watch?v=..."
                    className="w-full bg-slate-950 border border-white/5 rounded-xl py-2.5 pl-9 pr-3 text-xs text-slate-200 outline-none focus:border-red-500/50"
                  />
                </div>
              </div>
            </div>

            {/* Custom caption field */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider">Paste Caption Draft</label>
              <textarea
                rows={3}
                value={captionText}
                onChange={(e) => setCaptionText(e.target.value)}
                placeholder="Write, paste or draft your caption hooks here to let coach optimize clarity and hook factors..."
                className="w-full bg-slate-950 border border-white/5 rounded-xl py-2.5 px-3 text-xs text-slate-300 outline-none resize-none focus:border-cyan-500/40"
              />
            </div>

            {/* Drag and drop panel */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider">Upload / Drag Video & Image Assets</label>
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => document.getElementById("native-coach-uploader")?.click()}
                className="border-2 border-dashed border-white/5 hover:border-white/10 bg-slate-950/40 hover:bg-slate-950/80 rounded-2xl p-6 text-center transition-all cursor-pointer min-h-[140px] flex flex-col items-center justify-center relative overflow-hidden"
              >
                <input 
                  type="file" 
                  id="native-coach-uploader" 
                  accept="video/mp4,video/quicktime,image/jpeg,image/png" 
                  className="hidden" 
                  onChange={handleLocalUpload} 
                />
                
                {uploadedFileName ? (
                  <div className="z-10 text-center space-y-1.5 p-2">
                    <CheckCircle className="w-8 h-8 text-emerald-400 mx-auto" />
                    <span className="text-xs font-semibold text-white block">{uploadedFileName}</span>
                    <span className="text-[9px] text-slate-500 block uppercase tracking-wider font-mono">File Linked for Analysis</span>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-cyan-400 animate-pulse mb-2" />
                    <span className="text-xs font-semibold text-slate-300 block">Drag & Drop Video or Image File</span>
                    <span className="text-[10px] text-slate-500 block mt-1">Supported formats: mp4, mov, jpg, png</span>
                  </>
                )}
              </div>
            </div>

            {/* Uploaded Thumbnail Showcase */}
            {thumbnailUrl && (
              <div className="bg-slate-950/80 p-3 rounded-2xl border border-white/5 flex items-center gap-3">
                <img 
                  src={thumbnailUrl} 
                  alt="Thumbnail" 
                  className="w-12 h-12 object-cover rounded-lg border border-white/10" 
                  referrerPolicy="no-referrer"
                />
                <div className="text-[10px] text-left">
                  <span className="text-white block font-semibold leading-none">Custom Thumbnail Detected</span>
                  <span className="text-slate-500 font-mono mt-1 block">Analyzing elements...</span>
                </div>
              </div>
            )}

            {/* Submit Action */}
            <button
              onClick={triggerAnalysis}
              disabled={analyzeStatus === "scanning"}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 hover:opacity-90 disabled:opacity-40 transition-opacity font-display font-bold text-xs text-white uppercase tracking-widest shadow-[0_0_35px_rgba(139,92,246,0.2)] flex items-center justify-center gap-2 cursor-pointer border border-white/10"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              Analyze Content Plan
            </button>
          </div>
        </div>

        {/* ================= RIGHT MAIN SECTION: AI REPORTS ================= */}
        <div className="lg:col-span-7 space-y-7">
          
          {/* IDLE PLACEHOLDER */}
          {analyzeStatus === "idle" && (
            <div className="p-16 h-full text-center bg-slate-950/20 rounded-[32px] border border-dashed border-white/5 flex flex-col items-center justify-center min-h-[580px] select-none text-slate-500">
              <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-purple-500/10 to-cyan-500/10 blur-xl animate-pulse" />
                <Sliders className="w-12 h-12 text-purple-400/80 animate-bounce" />
              </div>
              <h3 className="font-display font-extrabold text-white text-lg">Holographic Strategic Advisory</h3>
              <p className="text-xs text-slate-400 mt-2 max-w-[340px] leading-relaxed">
                Connect your channel logs, upload mock Reels or draft post titles to receive full performance telemetry benchmarks.
              </p>
              <div className="flex items-center gap-4 mt-8 text-[9px] font-mono text-slate-600">
                <span className="flex items-center gap-1"><Award className="w-3.5 h-3.5" /> Retention Analysis</span>
                <span className="flex items-center gap-1"><Smile className="w-3.5 h-3.5" /> Sentiment Mapping</span>
              </div>
            </div>
          )}

          {/* SCANNING ACTIVE SKELETON */}
          {analyzeStatus === "scanning" && (
            <div className="p-12 text-center bg-[#0C101A] rounded-[32px] border border-white/5 flex flex-col items-center justify-center min-h-[580px] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500" />
              <div className="space-y-6">
                <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/30 animate-spin" style={{ animationDuration: "3s" }} />
                  <div className="absolute w-[80%] h-[80%] rounded-full border-2 border-dashed border-purple-500/20 animate-spin" style={{ animationDirection:"reverse", animationDuration: "5s" }} />
                  <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 animate-pulse flex items-center justify-center shadow-lg">
                    <Activity className="w-6 h-6 text-white animate-spin" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-bold text-white text-base tracking-wide uppercase">Mapping Creative Retention Curve...</h4>
                  <p className="text-xs text-slate-400 max-w-[280px] mx-auto leading-relaxed">
                    Executing dynamic contrast review, CTA positioning, word entropy modeling, and primary user-growth metrics in the console...
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SUCCESS OUTPUT */}
          {analyzeStatus === "success" && (
            <div className="space-y-8 animate-fade-in text-left">
              
              {/* ================= SECTION 2: SCORE & 6 CARDS ================= */}
              <div className="bg-[#101422] p-5 sm:p-6 rounded-[28px] border border-white/10 shadow-xl space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block font-bold">AI Analysis Report</span>
                    <span className="text-xs text-slate-400 leading-tight block mt-0.5">Statistical benchmarks mapped via retention indexes</span>
                  </div>

                  {/* Overal Score badge block */}
                  <div className="bg-slate-950 border border-white/10 p-3 px-5 rounded-2xl flex items-center gap-3.5 shadow-inner">
                    <div className="text-right">
                      <span className="text-[8px] font-mono text-slate-500 uppercase block tracking-wider leading-none">Content Score</span>
                      <span className="text-xs font-mono font-bold text-slate-400 mt-1 block">Evaluation Index</span>
                    </div>
                    <div className="h-9 w-px bg-white/5" />
                    <div className="text-left">
                      <span className="text-2xl font-mono font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400 leading-none">
                        {contentScore}/100
                      </span>
                    </div>
                  </div>
                </div>

                {/* 6 Animated Cards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { label: "Hook Strength", val: 91, stars: 5, bg: "hover:border-purple-500/25" },
                    { label: "Retention Potential", val: 84, stars: 4, bg: "hover:border-pink-500/25" },
                    { label: "Caption Quality", val: 89, stars: 5, bg: "hover:border-cyan-500/25" },
                    { label: "Thumbnail Appeal", val: 76, stars: 4, bg: "hover:border-amber-500/25" },
                    { label: "Engagement Probability", val: 86, stars: 5, bg: "hover:border-emerald-500/25" },
                    { label: "Trend Alignment", val: 82, stars: 4, bg: "hover:border-indigo-500/25" }
                  ].map((card, i) => (
                    <div 
                      key={i} 
                      className={`bg-slate-950/60 p-4 rounded-xl border border-white/5 hover:bg-slate-950 transition-all flex flex-col justify-between min-h-[105px] group ${card.bg}`}
                    >
                      <span className="text-[10px] text-slate-300 font-light block leading-snug">{card.label}</span>
                      
                      <div className="mt-3.5 space-y-1">
                        <div className="flex items-baseline justify-between">
                          <span className="text-lg font-black font-mono text-white leading-none">{card.val}%</span>
                          {renderStars(card.stars)}
                        </div>
                        {/* Tiny bar indicator */}
                        <div className="w-full bg-slate-900/60 h-1 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full" style={{ width: `${card.val}%` }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* ================= SECTION 3: HOOK ANALYZER ================= */}
              <div className="bg-[#101422] p-5 sm:p-6 rounded-[28px] border border-white/10 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono text-pink-400 uppercase tracking-widest block font-bold">1st Stage Hook Analyzer</span>
                  <span className="p-1 px-2 rounded bg-pink-500/10 text-pink-400 text-[9px] font-mono font-bold uppercase">Attention Retention</span>
                </div>

                <div className="space-y-4">
                  <div className="p-3 bg-slate-950 rounded-xl border border-white/5 space-y-1">
                    <span className="text-[9px] font-mono text-slate-500 block uppercase">AI Detected Opening Hook:</span>
                    <p className="text-xs font-light text-slate-300 leading-relaxed">
                      "{hooksPool[hookVersion].original}"
                    </p>
                  </div>

                  <div>
                    <span className="text-[9px] font-mono text-slate-500 block uppercase mb-1.5">Attention Risk Analysis</span>
                    <div className="flex flex-wrap gap-2">
                      {hooksPool[hookVersion].analyzed.map((risk, idx) => (
                        <span key={idx} className="inline-flex items-center gap-1 text-[10px] p-1 px-2.5 bg-red-950/20 border border-red-500/20 text-red-400 rounded-lg">
                          <span className="w-1 h-1 rounded-full bg-red-400" />
                          {risk}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Suggestions block */}
                  <div className="p-4 bg-slate-950/60 rounded-2xl border border-white/5 space-y-3">
                    <span className="text-[9px] font-mono text-slate-500 block uppercase">Optimized Counter Hooks</span>
                    
                    <div className="space-y-2">
                      {hooksPool[hookVersion].options.map((option, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg bg-emerald-500/5 border border-emerald-500/15 flex items-start gap-1.5 hover:border-emerald-500/30 transition-colors">
                          <span className="text-[10px] bg-emerald-500 text-slate-950 font-bold px-1 rounded block leading-tight font-mono mt-0.5">TRY</span>
                          <span className="text-xs text-emerald-300 font-light font-sans">{option}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleRegenHooks}
                    className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-xs font-mono text-slate-300 hover:text-white border border-white/5 hover:border-white/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-purple-400 animate-spin" style={{ animationDuration: "10s" }} />
                    REGENERATE HOOKS
                  </button>
                </div>
              </div>

              {/* ================= SECTION 4: CAPTION OPTIMIZER ================= */}
              <div className="bg-[#101422] p-5 sm:p-6 rounded-[28px] border border-white/10 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">Caption Optimizer</span>
                  <span className="p-1 px-2 rounded bg-cyan-500/10 text-cyan-400 text-[9px] font-mono font-bold uppercase">Entropy Restructured</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-slate-500 block uppercase">User Caption Draft</span>
                    <div className="p-3.5 bg-slate-950 rounded-xl border border-white/5 text-xs text-slate-400 min-h-[110px] italic">
                      "{captionsPool[captionVersion].original}"
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-emerald-400 block uppercase font-bold">AI Restructured Caption</span>
                    <div className="p-3.5 bg-emerald-950/5 rounded-xl border border-emerald-500/15 text-xs text-emerald-200 min-h-[110px] whitespace-pre-line leading-relaxed font-light">
                      {captionsPool[captionVersion].optimized}
                    </div>
                  </div>
                </div>

                <div className="bg-slate-950/60 p-4 rounded-xl border border-white/5">
                  <span className="text-[9px] font-mono text-slate-500 block uppercase mb-2">Cognitive Enhancements Applied:</span>
                  <div className="grid grid-cols-2 gap-2 text-[10px]">
                    {captionsPool[captionVersion].improvements.map((imp, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-slate-300">
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span>{imp}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleRewriteCaption}
                  className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-xs font-mono text-slate-300 hover:text-white border border-white/5 hover:border-white/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: "12s" }} />
                  OPTIMIZE & REWRITE CAPTION
                </button>
              </div>

              {/* ================= SECTION 5: HASHTAG GENERATOR ================= */}
              <div className="bg-[#101422] p-5 sm:p-6 rounded-[28px] border border-white/10 shadow-xl space-y-4">
                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block font-bold border-b border-white/5 pb-2">Trending Hashtags</span>
                
                <div className="flex flex-wrap gap-2 pt-2">
                  {hashtagList.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="text-xs font-mono py-1 px-3 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/15 hover:border-cyan-400/30 text-cyan-300 rounded-lg select-all cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={handleGenerateMoreHashtags}
                  className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-xs font-mono text-slate-300 hover:text-white border border-white/5 hover:border-white/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                  GENERATE MORE HASHTAGS
                </button>
              </div>

              {/* ================= SECTION 6: THUMBNAIL REVIEW ================= */}
              <div className="bg-[#101422] p-5 sm:p-6 rounded-[28px] border border-white/10 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block font-bold">Thumbnail Visual Review</span>
                  <span className="p-1 px-2.5 rounded bg-amber-500/10 text-amber-400 text-[9px] font-mono font-bold uppercase">Vision AI Analyzer</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  {/* Thumbnail Side preview */}
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono text-slate-500 block uppercase">Original Draft Frame vs AI Optimized</span>
                    <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10 bg-slate-950 group">
                      
                      {/* Fake background canvas illustration */}
                      <div className="absolute inset-0 bg-gradient-to-tr from-[#1E293B] via-[#0B0F19] to-[#0A0E1A] flex items-center justify-center">
                        <div className="text-center p-3 relative">
                          <div className={`absolute top-0 left-12 w-14 h-14 bg-amber-500/20 rounded-full blur-xl transition-all ${isImprovedThumbnail ? "bg-yellow-400/40 opacity-100" : "opacity-30"}`} />
                          
                          <span className={`text-[10px] block font-mono text-slate-500 ${isImprovedThumbnail ? "text-yellow-400 animate-pulse font-bold" : ""}`}>
                            {isImprovedThumbnail ? "Cybernetic Center Profile ✓" : "Subject Offset LHS"}
                          </span>
                          
                          <h4 className={`text-base font-extrabold tracking-tight mt-1 leading-snug ${isImprovedThumbnail ? "text-yellow-400 uppercase text-lg underline decorative-amber-500" : "text-white/60"}`}>
                            {isImprovedThumbnail ? "AI TOOL DIARY HACK!" : "Title lacks proper contrast"}
                          </h4>
                          
                          <p className="text-[8px] text-slate-500 font-mono mt-1">
                            {isImprovedThumbnail ? "Contrast: 1.8:1 [MAXUM]" : "Contrast: Low (0.8:1)"}
                          </p>
                        </div>
                      </div>

                      {/* Top labels */}
                      <div className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-full text-[9px] font-mono bg-slate-900 border border-white/10 text-slate-300">
                        {isImprovedThumbnail ? "AI IMPROVED CORE" : "ORIGINAL BASE"}
                      </div>
                    </div>
                  </div>

                  {/* AI detect list */}
                  <div className="space-y-3.5">
                    <div>
                      <span className="text-[9px] font-mono text-slate-500 block uppercase mb-1.5">Vision Fault Blocks Detecing:</span>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <span className="text-red-400 font-mono">⚠</span>
                          <span>Low brightness profile</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <span className="text-red-400 font-mono">⚠</span>
                          <span>Poor text contrast ratios</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <span className="text-red-400 font-mono">⚠</span>
                          <span>Face occupies only 12% space</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-400">
                          <span className="text-red-400 font-mono">⚠</span>
                          <span>Too many elements causing confusion</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-white/5 space-y-1.5">
                      <span className="text-[9px] font-mono text-slate-500 block uppercase">Aesthetic Suggestions:</span>
                      <p className="text-[11px] text-slate-300 leading-relaxed font-light pl-2.5 border-l border-amber-500/50">
                        Increase contrast by 30%. Use 3-5 words only. Move subject to center. Add bold yellow text.
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleImproveThumbnail}
                  disabled={isImprovingThumbnailActive}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-450 font-display font-medium text-xs text-slate-950 uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-colors"
                >
                  {isImprovingThumbnailActive ? (
                    <>
                      <RotateCcw className="w-4 h-4 animate-spin" />
                      Vision Engine Modulating...
                    </>
                  ) : (
                    <>
                      <ImageIcon className="w-4 h-4 shrink-0" />
                      IMPROVE THUMBNAIL PREVIEW
                    </>
                  )}
                </button>
              </div>

              {/* ================= SECTION 7: AUDIENCE INSIGHTS ================= */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-2">
                <div className="bg-[#101422] p-5 sm:p-6 rounded-[28px] border border-white/10 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">Audience Insights</span>
                    <span className="text-[9px] font-mono text-cyan-400">89% Match</span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <span className="text-[9px] font-mono text-slate-500 uppercase block">Primary Audience target</span>
                      <div className="flex flex-wrap gap-1.5 mt-1.5">
                        <span className="p-1 px-2.5 bg-slate-950 border border-white/5 rounded-lg text-slate-300">18-24 years</span>
                        <span className="p-1 px-2.5 bg-slate-950 border border-white/5 rounded-lg text-slate-300">Students</span>
                        <span className="p-1 px-2.5 bg-slate-950 border border-white/5 rounded-lg text-slate-300">Tech Enthusiasts</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-[#101422] p-5 sm:p-6 rounded-[28px] border border-white/10 shadow-xl space-y-4">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block font-bold">Best Posting Times (UTC)</span>
                    <span className="text-[9px] font-mono text-slate-500 uppercase">Weekly metrics</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div className="p-2.5 bg-slate-950 rounded-xl border border-white/5 text-center">
                      <span className="text-[9px] font-mono text-slate-500 uppercase block">Tuesday</span>
                      <span className="text-sm font-bold text-white mt-1 block">7 PM Slot</span>
                    </div>
                    <div className="p-2.5 bg-slate-950 rounded-xl border border-white/5 text-center">
                      <span className="text-[9px] font-mono text-slate-500 uppercase block">Thursday</span>
                      <span className="text-sm font-bold text-white mt-1 block">8 PM Slot</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ================= SECTION 8: AI ACTION PLAN ================= */}
              <div className="bg-[#101422] p-5 sm:p-6 rounded-[28px] border border-white/10 shadow-xl space-y-4">
                <div>
                  <span className="text-[10px] font-mono text-pink-400 uppercase tracking-widest block font-bold">AI Action Plan Checklist</span>
                  <span className="text-[9px] text-slate-500 block leading-tight mt-0.5">Toggle complete elements to dynamically improve live content score results</span>
                </div>

                <div className="space-y-2.5">
                  {checklist.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleChecklistToggle(item.id)}
                      className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                        item.completed 
                          ? "bg-slate-950/80 border-emerald-500/20 text-slate-400" 
                          : "bg-slate-950 border-white/5 hover:border-white/10 text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {item.completed ? (
                          <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-500 shrink-0" />
                        )}
                        <span className={`text-xs ${item.completed ? "line-through" : ""}`}>{item.text}</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className={`text-[9px] font-mono p-1 px-1.5 rounded ${item.completed ? "bg-emerald-950/40 text-emerald-400" : "bg-slate-900 text-purple-400"}`}>
                          {item.completed ? "Applied ✓" : `+${item.scoreReward} Score`}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* ================= SECTION 9: MONTHLY GROWTH ROADMAP ================= */}
              <div className="bg-[#101422] p-5 sm:p-6 rounded-[28px] border border-white/10 shadow-xl space-y-4">
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold border-b border-white/5 pb-2">Monthly Growth Roadmap</span>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                  {[
                    { title: "Week 1", subtitle: "Educational Reels", bg: "border-purple-500/10 hover:border-purple-500/30", text: "text-purple-400" },
                    { title: "Week 2", subtitle: "Trending Topic Posts", bg: "border-pink-500/10 hover:border-pink-500/30", text: "text-pink-400" },
                    { title: "Week 3", subtitle: "Collaborations", bg: "border-cyan-500/10 hover:border-cyan-500/30", text: "text-cyan-400" },
                    { title: "Week 4", subtitle: "Audience Q&A", bg: "border-emerald-500/10 hover:border-emerald-500/30", text: "text-emerald-400" }
                  ].map((week, idx) => (
                    <div 
                      key={idx} 
                      className={`bg-slate-950/60 p-4 rounded-xl border transition-all text-center flex flex-col justify-between min-h-[95px] ${week.bg}`}
                    >
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block font-bold">{week.title}</span>
                      <h5 className={`text-xs font-semibold leading-snug mt-2 block ${week.text}`}>{week.subtitle}</h5>
                      <span className="text-[8px] text-slate-500 block uppercase font-mono mt-1">Growth phase</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}

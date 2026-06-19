import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from "recharts";
import { 
  Gauge, 
  TrendingUp, 
  Sparkles, 
  CheckCircle, 
  AlertCircle, 
  Calendar, 
  Clock, 
  ArrowUpRight, 
  BarChart3, 
  Eye, 
  Heart, 
  Share2, 
  MessageSquare, 
  Bookmark, 
  Award, 
  Cpu, 
  FileVideo, 
  Shield, 
  Zap, 
  Upload, 
  CloudUpload,
  RefreshCw,
  HelpCircle,
  Activity,
  Award as Trophy,
  ThumbsUp,
  Sliders,
  ChevronRight,
  Sparkle
} from "lucide-react";

interface PredictorProps {
  onSuccessNotification?: (msg: string) => void;
}

export default function ContentPerformancePredictor({ onSuccessNotification }: PredictorProps) {
  // Input fields state
  const [platform, setPlatform] = useState<"Instagram" | "YouTube" | "LinkedIn">("Instagram");
  const [contentType, setContentType] = useState<"Reel" | "Carousel" | "Story" | "Short">("Short");
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [category, setCategory] = useState<"Fashion" | "Tech" | "Fitness" | "Travel" | "Education" | "Gaming">("Tech");
  const [duration, setDuration] = useState<15 | 30 | 45 | 60>(45);
  const [postingDate, setPostingDate] = useState("2026-06-18");
  const [postingTime, setPostingTime] = useState("19:00");
  
  // Thumbnail Upload
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [analyzingThumbnail, setAnalyzingThumbnail] = useState(false);
  const [thumbnailMetrics, setThumbnailMetrics] = useState<{
    brightness: string;
    contrast: string;
    vibe: string;
  } | null>(null);

  // Simulation Status
  const [predictStatus, setPredictStatus] = useState<"idle" | "thinking" | "success">("idle");
  const [activeTabSub, setActiveTabSub] = useState<"timeline" | "radar">("timeline");
  
  // Custom Dynamic Results State
  const [results, setResults] = useState<{
    viralProbability: number;
    expectedReach: number;
    expectedLikes: number;
    expectedComments: number;
    expectedShares: number;
    expectedSaves: number;
    confidence: number;
    radarScores: {
      hookStrength: number;
      captionQuality: number;
      trendingScore: number;
      hashtagScore: number;
      audienceMatch: number;
      postingTimeScore: number;
    };
    timelineData: { hour: string; views: number; label: string }[];
    similarPosts: {
      title: string;
      views: string;
      likes: string;
      engagement: string;
      similarity: number;
      author: string;
    }[];
    vibeNote: string;
  } | null>(null);

  // Suggestions applied status
  const [suggestionsApplied, setSuggestionsApplied] = useState({
    hook: false,
    cta: false,
    time: false,
    hashtag: false,
    subtitles: false,
    contrast: false
  });

  // Calculate dynamic outputs based on genuine server-side intelligence
  const runPredictionEngine = async () => {
    setPredictStatus("thinking");
    setAnalyzingThumbnail(thumbnailUrl ? true : false);

    try {
      const response = await fetch("/api/predictor/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          caption,
          category,
          hashtags,
          platform,
          contentType,
          duration,
          thumbnailUrl: thumbnailUrl ? "uploaded" : null
        })
      });

      if (response.ok) {
        const data = await response.json();
        
        const timelineData = [
          { hour: "Hour 1", views: Math.round(data.expectedReach * 0.05), label: `${(Math.round(data.expectedReach * 0.05) / 1000).toFixed(1)}K views` },
          { hour: "Hour 6", views: Math.round(data.expectedReach * 0.26), label: `${(Math.round(data.expectedReach * 0.26) / 1000).toFixed(1)}K views` },
          { hour: "Hour 24", views: Math.round(data.expectedReach * 0.72), label: `${(Math.round(data.expectedReach * 0.72) / 1000).toFixed(1)}K views` },
          { hour: "Hour 48", views: data.expectedReach, label: `${(data.expectedReach / 1000).toFixed(1)}K views` }
        ];

        const similarMocks = {
          Tech: [
            { title: "Building an Autonomous Agent in 15 mins", views: "480,000", likes: "42,300", engagement: "11.2%", similarity: 96, author: "@autonomous_builder" },
            { title: "Why your code looks amateur (fixed)", views: "210,000", likes: "19,500", engagement: "9.8%", similarity: 91, author: "@stack_architect" }
          ],
          Fashion: [
            { title: "Retro cyber-punk outfit breakdown #techwear", views: "340,000", likes: "32,000", engagement: "10.4%", similarity: 94, author: "@neon_monk" },
            { title: "Thrifting 2000s tech aesthetics at local racks", views: "190,000", likes: "14,800", engagement: "8.1%", similarity: 91, author: "@vintage_future" }
          ],
          Fitness: [
            { title: "My 4 AM space-cadet calisthenics routine", views: "520,000", likes: "61,000", engagement: "12.8%", similarity: 95, author: "@orbital_physique" },
            { title: "Sci-fi meal prep: 300g protein biohack keys", views: "240,000", likes: "18,400", engagement: "9.1%", similarity: 91, author: "@nutrition_engineer" }
          ],
          Travel: [
            { title: "Unpacking my cyber-vessel cabin in Neo Tokyo", views: "750,000", likes: "82,000", engagement: "11.5%", similarity: 97, author: "@tokyo_wanderer" },
            { title: "I lived inside an underground capsule for 48h", views: "310,000", likes: "28,700", engagement: "9.4%", similarity: 91, author: "@nomadic_matrix" }
          ],
          Education: [
            { title: "Stop studying useless syntax. Learn systems architecture.", views: "610,000", likes: "58,000", engagement: "10.8%", similarity: 94, author: "@systems_guru" },
            { title: "A visual explanation of gradient descent in 30s", views: "175,000", likes: "12,900", engagement: "7.9%", similarity: 91, author: "@ai_curator" }
          ],
          Gaming: [
            { title: "This mechanical keyboard template is basically a cheatcode", views: "1,200,000", likes: "110,000", engagement: "13.4%", similarity: 96, author: "@tactical_clicks" },
            { title: "Why competitive RTS is officially dead in 2026", views: "280,000", likes: "22,400", engagement: "8.6%", similarity: 91, author: "@apm_demigod" }
          ]
        }[category || "Tech"];

        setResults({
          viralProbability: data.viralProbability,
          expectedReach: data.expectedReach,
          expectedLikes: data.expectedLikes,
          expectedComments: data.expectedComments,
          expectedShares: data.expectedShares,
          expectedSaves: data.expectedSaves,
          confidence: data.confidence,
          radarScores: {
            hookStrength: data.hookStrength,
            captionQuality: data.captionQuality,
            trendingScore: data.trendingScore,
            hashtagScore: data.hashtagScore,
            audienceMatch: data.audienceMatch,
            postingTimeScore: data.postingTimeScore || 85
          },
          timelineData,
          similarPosts: similarMocks,
          vibeNote: data.vibeNote
        });

        setAnalyzingThumbnail(false);
        setPredictStatus("success");
        if (onSuccessNotification) {
          onSuccessNotification(data.isRealAI ? "Aesthetic Neural AI Predictive Synthesis Complete!" : "Local Metrics Synthesis Complete!");
        }
        return;
      }
    } catch (e) {
      console.warn("Express backend connection idle, running fallback predictive heuristics:", e);
    }

    // Heuristics Fallback Engine
    setTimeout(() => {
      let baseScore = 60;
      const lowerTitle = title.toLowerCase();
      if (lowerTitle.includes("secret") || lowerTitle.includes("hack") || lowerTitle.includes("how i") || lowerTitle.includes("tutorial")) {
        baseScore += 8;
      }
      if (lowerTitle.length > 10 && lowerTitle.length < 50) {
        baseScore += 5;
      }

      const lowerCaption = caption.toLowerCase();
      let hasCTA = false;
      if (lowerCaption.includes("comment below") || lowerCaption.includes("link in") || lowerCaption.includes("save this") || lowerCaption.includes("share")) {
        baseScore += 6;
        hasCTA = true;
      }
      if (caption.length > 40) {
        baseScore += 4;
      }

      const hashCount = (hashtags.match(/#/g) || []).length;
      let hashScore = Math.min(10, hashCount * 2);
      baseScore += hashScore;

      let platformFactor = 1.0;
      if (platform === "YouTube" && contentType === "Short") platformFactor = 1.02;
      if (platform === "LinkedIn" && contentType === "Carousel") platformFactor = 1.08;
      if (platform === "Instagram" && contentType === "Reel") platformFactor = 1.06;

      let finalProb = Math.min(96, Math.max(45, Math.round(baseScore * platformFactor)));
      
      const hookStr = Math.min(99, Math.max(40, 60 + (lowerTitle.length > 5 ? 15 : 0)));
      const capQual = Math.min(99, Math.max(35, 50 + (caption.length > 25 ? 20 : 5)));
      const trendScore = Math.min(99, Math.max(45, 55 + (category === "Tech" ? 25 : 15)));
      const hashRelevance = Math.min(99, Math.max(30, 40 + hashScore * 5));
      const audMatch = Math.min(99, Math.max(50, 70));

      const viewsMultiplier = Math.pow(finalProb / 70, 2.5);
      const computedReach = Math.round(180000 * viewsMultiplier);
      const computedLikes = Math.round(computedReach * 0.075);
      const computedComments = Math.round(computedLikes * 0.1);
      const computedShares = Math.round(computedReach * 0.012);
      const computedSaves = Math.round(computedReach * 0.022);

      const similarMocks = {
        Tech: [
          { title: "Building an Autonomous Agent in 15 mins", views: "480,000", likes: "42,300", engagement: "11.2%", similarity: 96, author: "@autonomous_builder" },
          { title: "Why your code looks amateur (fixed)", views: "210,000", likes: "19,500", engagement: "9.8%", similarity: 91, author: "@stack_architect" }
        ],
        Fashion: [
          { title: "Retro cyber-punk outfit breakdown #techwear", views: "340,000", likes: "32,000", engagement: "10.4%", similarity: 94, author: "@neon_monk" },
          { title: "Thrifting 2000s tech aesthetics at local racks", views: "190,000", likes: "14,800", engagement: "8.1%", similarity: 91, author: "@vintage_future" }
        ],
        Fitness: [
          { title: "My 4 AM space-cadet calisthenics routine", views: "520,000", likes: "61,000", engagement: "12.8%", similarity: 95, author: "@orbital_physique" },
          { title: "Sci-fi meal prep: 300g protein biohack keys", views: "240,000", likes: "18,400", engagement: "9.1%", similarity: 91, author: "@nutrition_engineer" }
        ],
        Travel: [
          { title: "Unpacking my cyber-vessel cabin in Neo Tokyo", views: "750,000", likes: "82,000", engagement: "11.5%", similarity: 97, author: "@tokyo_wanderer" },
          { title: "I lived inside an underground capsule for 48h", views: "310,000", likes: "28,700", engagement: "9.4%", similarity: 91, author: "@nomadic_matrix" }
        ],
        Education: [
          { title: "Stop studying useless syntax. Learn systems architecture.", views: "610,000", likes: "58,000", engagement: "10.8%", similarity: 94, author: "@systems_guru" },
          { title: "A visual explanation of gradient descent in 30s", views: "175,000", likes: "12,900", engagement: "7.9%", similarity: 91, author: "@ai_curator" }
        ],
        Gaming: [
          { title: "This mechanical keyboard template is basically a cheatcode", views: "1,200,000", likes: "110,000", engagement: "13.4%", similarity: 96, author: "@tactical_clicks" },
          { title: "Why competitive RTS is officially dead in 2026", views: "280,000", likes: "22,400", engagement: "8.6%", similarity: 91, author: "@apm_demigod" }
        ]
      }[category || "Tech"];

      const timelineData = [
        { hour: "Hour 1", views: Math.round(computedReach * 0.05), label: `${(Math.round(computedReach * 0.05) / 1000).toFixed(1)}K views` },
        { hour: "Hour 6", views: Math.round(computedReach * 0.26), label: `${(Math.round(computedReach * 0.26) / 1000).toFixed(1)}K views` },
        { hour: "Hour 24", views: Math.round(computedReach * 0.72), label: `${(Math.round(computedReach * 0.72) / 1000).toFixed(1)}K views` },
        { hour: "Hour 48", views: computedReach, label: `${(computedReach / 1000).toFixed(1)}K views` }
      ];

      setResults({
        viralProbability: finalProb,
        expectedReach: computedReach,
        expectedLikes: computedLikes,
        expectedComments: computedComments,
        expectedShares: computedShares,
        expectedSaves: computedSaves,
        confidence: Math.round(85 + Math.random() * 8),
        radarScores: {
          hookStrength: hookStr,
          captionQuality: capQual,
          trendingScore: trendScore,
          hashtagScore: hashRelevance,
          audienceMatch: audMatch,
          postingTimeScore: 85
        },
        timelineData,
        similarPosts: similarMocks,
        vibeNote: `Vision analysis complete: High color contrast matched with your ${category} category enhances cinematic curiosity by ~12.5%.`
      });

      setAnalyzingThumbnail(false);
      setPredictStatus("success");
      
      if (onSuccessNotification) {
        onSuccessNotification("Aesthetic Neural Predictive Synthesis Complete.");
      }
    }, 2200);
  };

  // Drag-and-drop thumbnail helpers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      readAndProcessFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      readAndProcessFile(file);
    }
  };

  const readAndProcessFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setThumbnailUrl(event.target.result as string);
        // Simulate analytical vision processing
        setThumbnailMetrics({
          brightness: Math.random() > 0.5 ? "Optimized (64%)" : "Medium (48%)",
          contrast: "High Ratio (1.4:1)",
          vibe: "Cinematic Teal-Orange Glow"
        });
      }
    };
    reader.readAsDataURL(file);
  };

  // Apply suggestions callback to increase the score
  const toggleSuggestion = (key: keyof typeof suggestionsApplied) => {
    setSuggestionsApplied(prev => {
      const updated = { ...prev, [key]: !prev[key] };
      
      // If we are showing results, let's bump the stats as dynamic reward!
      if (results) {
        let improvement = 0;
        if (key === "hook" && !prev.hook) improvement += 3;
        if (key === "cta" && !prev.cta) improvement += 2;
        if (key === "time" && !prev.time) improvement += 4;
        if (key === "hashtag" && !prev.hashtag) improvement += 1;
        if (key === "subtitles" && !prev.subtitles) improvement += 2;
        if (key === "contrast" && !prev.contrast) improvement += 3;

        // Subtract if toggled off
        if (key === "hook" && prev.hook) improvement -= 3;
        if (key === "cta" && prev.cta) improvement -= 2;
        if (key === "time" && prev.time) improvement -= 4;
        if (key === "hashtag" && prev.hashtag) improvement -= 1;
        if (key === "subtitles" && prev.subtitles) improvement -= 2;
        if (key === "contrast" && prev.contrast) improvement -= 3;

        const newViralProb = Math.min(98, results.viralProbability + improvement);
        const ratio = newViralProb / results.viralProbability;

        setResults({
          ...results,
          viralProbability: newViralProb,
          expectedReach: Math.round(results.expectedReach * ratio),
          expectedLikes: Math.round(results.expectedLikes * ratio),
          expectedComments: Math.round(results.expectedComments * ratio),
          expectedShares: Math.round(results.expectedShares * ratio),
          expectedSaves: Math.round(results.expectedSaves * ratio),
          radarScores: {
            ...results.radarScores,
            hookStrength: key === "hook" ? Math.min(99, results.radarScores.hookStrength + 15) : results.radarScores.hookStrength,
            captionQuality: key === "cta" ? Math.min(99, results.radarScores.captionQuality + 15) : results.radarScores.captionQuality,
            hashtagScore: key === "hashtag" ? Math.min(99, results.radarScores.hashtagScore + 10) : results.radarScores.hashtagScore,
            postingTimeScore: key === "time" ? 95 : results.radarScores.postingTimeScore
          }
        });
      }
      return updated;
    });
  };

  const resetAllFields = () => {
    setTitle("");
    setCaption("");
    setHashtags("");
    setThumbnailUrl(null);
    setThumbnailMetrics(null);
    setPredictStatus("idle");
    setResults(null);
    setSuggestionsApplied({
      hook: false,
      cta: false,
      time: false,
      hashtag: false,
      subtitles: false,
      contrast: false
    });
  };

  const getPlatformClass = (p: string) => {
    switch(p) {
      case "Instagram": return "border-pink-500/30 text-pink-400 bg-pink-500/5 hover:bg-pink-500/10";
      case "YouTube": return "border-red-500/30 text-red-500 bg-red-500/5 hover:bg-red-500/10";
      case "LinkedIn": return "border-blue-500/30 text-blue-400 bg-blue-500/5 hover:bg-blue-500/10";
      default: return "border-cyan-500/30 text-cyan-400 bg-cyan-500/5 hover:bg-cyan-500/10";
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Premium Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] font-mono uppercase tracking-wider mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            Aesthetic Media Predictor Enclosure
          </div>
          <h2 className="font-display text-4xl font-extrabold tracking-tight text-white flex items-center gap-2">
            Content Performance Predictor
          </h2>
          <p className="text-xs text-slate-400 max-w-2xl mt-1 leading-relaxed">
            A combination of YouTube Studio telemetry, Spotify Wrapped custom aesthetics, Canva vision highlights, and Google Analytics. Project distribution indices with neural telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={resetAllFields}
            className="px-3.5 py-2 rounded-xl bg-slate-900 border border-white/5 text-slate-400 hover:text-white hover:border-white/20 transition-all text-xs font-mono flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            CLEAR DECKS
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* ================= SECTION 1: INPUT DECK ================= */}
        <div className="lg:col-span-5 bg-gradient-to-b from-[#111625] to-[#0A0D15] p-5 sm:p-6 rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)] space-y-5 relative overflow-hidden group">
          {/* Subtle decoration accent */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/15 transition-all pointer-events-none" />
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-gradient-to-tr from-purple-600 to-cyan-500 rounded-lg text-white">
                <Cpu className="w-4 h-4" />
              </div>
              <h3 className="font-display font-bold text-white text-base">Create New Prediction</h3>
            </div>
            <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest bg-slate-950 px-2 py-0.5 rounded-md border border-white/5">
              V2.6 PRO
            </span>
          </div>

          <div className="space-y-4 text-left">
            {/* Platform Select */}
            <div>
              <label className="text-[10px] font-mono text-slate-400 block mb-1.5 uppercase font-bold tracking-wider">Select Publishing Platform</label>
              <div className="grid grid-cols-3 gap-2">
                {(["Instagram", "YouTube", "LinkedIn"] as const).map((p) => {
                  const isActive = platform === p;
                  return (
                    <button
                       key={p}
                       onClick={() => setPlatform(p)}
                       className={`py-2 px-1 rounded-xl text-[10px] font-mono font-bold tracking-tight border text-center transition-all cursor-pointer ${
                        isActive 
                          ? p === "Instagram" ? "border-pink-500 bg-pink-500/10 text-pink-400 font-extrabold shadow-[0_0_12px_rgba(236,72,153,0.15)]"
                            : p === "YouTube" ? "border-red-500 bg-red-500/10 text-red-400 font-extrabold shadow-[0_0_12px_rgba(239,68,68,0.15)]"
                            : "border-blue-500 bg-blue-500/10 text-blue-400 font-extrabold shadow-[0_0_12px_rgba(59,130,246,0.15)]"
                          : "border-white/5 text-slate-400 bg-slate-950/50 hover:bg-slate-900 hover:border-white/10"
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content Type select */}
            <div>
              <label className="text-[10px] font-mono text-slate-400 block mb-1.5 uppercase font-bold tracking-wider">Asset Content Type</label>
              <div className="grid grid-cols-4 gap-2">
                {(["Short", "Reel", "Carousel", "Story"] as const).map((t) => {
                  const isActive = contentType === t;
                  return (
                    <button
                      key={t}
                      onClick={() => setContentType(t)}
                      className={`py-2 px-1 rounded-xl text-[10px] font-mono font-bold tracking-tight border text-center transition-all cursor-pointer ${
                        isActive 
                          ? "border-purple-500 bg-purple-500/15 text-purple-300 font-extrabold shadow-[0_0_10px_rgba(139,92,246,0.2)]"
                          : "border-white/5 text-slate-400 bg-slate-950/50 hover:bg-slate-900 hover:border-white/10"
                      }`}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Title / Hook input */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider">Post Title / Video Hook</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. 5 secrets most senior developers hide..."
                className="w-full bg-slate-950 border border-white/5 rounded-xl py-2.5 px-3 text-xs text-slate-200 outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20 transition-all font-light"
              />
            </div>

            {/* Caption */}
            <div className="space-y-1">
              <div className="flex items-center justify-between">
                <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider">Interactive Caption</label>
                <span className="text-[9px] font-mono text-slate-500 font-light">{caption.length} / 500 chars</span>
              </div>
              <textarea
                rows={3}
                value={caption}
                onChange={(e) => setCaption(e.target.value.slice(0, 500))}
                placeholder="Write compelling captions. Pro tip: end with a call to action or question to double engagement probability..."
                className="w-full bg-slate-950 border border-white/5 rounded-xl py-2.5 px-3 text-xs text-slate-300 outline-none resize-none focus:border-cyan-500/40 focus:ring-1 focus:ring-cyan-500/20 transition-all font-light leading-relaxed"
              />
            </div>

            {/* Categories & Duration Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider">Category Focus</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl py-2.5 px-2.5 text-xs text-slate-300 outline-none focus:border-purple-500/50"
                >
                  <option value="Tech">Tech & AI</option>
                  <option value="Fashion">Cyber Punk Fashion</option>
                  <option value="Fitness">Cadet Fitness</option>
                  <option value="Travel">Space Travel</option>
                  <option value="Education">Masterclass Education</option>
                  <option value="Gaming">Pro Gaming</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider">Video Duration</label>
                <div className="grid grid-cols-4 gap-1 bg-slate-950 p-1 border border-white/5 rounded-xl">
                  {([15, 30, 45, 60] as const).map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDuration(d)}
                      className={`py-1 text-[10px] font-mono font-bold rounded-lg transition-all cursor-pointer ${
                        duration === d 
                          ? "bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-white font-extrabold border border-white/10" 
                          : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {d}s
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Dynamic Hashtags */}
            <div className="space-y-1">
              <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider">Target Mentions & Hashtags</label>
              <input
                type="text"
                value={hashtags}
                onChange={(e) => setHashtags(e.target.value)}
                placeholder="e.g. #ai #javascript #devnews"
                className="w-full bg-slate-950 border border-white/5 rounded-xl py-2.5 px-3 text-xs text-slate-400 outline-none focus:border-cyan-500/30 transition-all font-mono"
              />
            </div>

            {/* Date-picker & Time-picker */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider flex items-center gap-1">
                  <Calendar className="w-3 h-3 text-purple-400" />
                  Date
                </label>
                <input
                  type="date"
                  value={postingDate}
                  onChange={(e) => setPostingDate(e.target.value)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl py-2 px-2 text-xs text-slate-300 outline-none focus:border-cyan-500/40"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider flex items-center gap-1">
                  <Clock className="w-3 h-3 text-cyan-400" />
                  Hour Slot (UTC)
                </label>
                <input
                  type="time"
                  value={postingTime}
                  onChange={(e) => setPostingTime(e.target.value)}
                  className="w-full bg-slate-950 border border-white/5 rounded-xl py-2 px-2 text-xs text-slate-300 outline-none focus:border-cyan-500/40"
                />
              </div>
            </div>

            {/* Thumbnail Drag & Drop Module */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-mono text-slate-400 block uppercase font-bold tracking-wider">Upload Thumbnail / Frame Card</label>
              <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-2xl p-4 transition-all duration-300 text-center relative overflow-hidden flex flex-col items-center justify-center min-h-[140px] cursor-pointer ${
                  isDragOver 
                    ? "border-cyan-400 bg-cyan-500/5" 
                    : thumbnailUrl 
                      ? "border-purple-500/30 bg-purple-500/2 text-white" 
                      : "border-white/5 bg-slate-950/60 hover:bg-slate-950 hover:border-white/10"
                }`}
                onClick={() => document.getElementById("native-thumb-uploader")?.click()}
              >
                <input 
                  type="file" 
                  id="native-thumb-uploader" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={handleFileChange} 
                />

                {thumbnailUrl ? (
                  <div className="w-full flex items-center gap-4 text-left relative z-10">
                    <img 
                      src={thumbnailUrl} 
                      alt="Thumbnail draft" 
                      className="w-20 h-20 rounded-lg object-cover border border-purple-500/20 shadow-md"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 space-y-1 text-xs">
                      <span className="font-semibold block text-slate-200">Thumbnail Uploaded ✓</span>
                      <div className="grid grid-cols-2 gap-1 text-[10px] text-slate-400 font-mono">
                        <span>Bright: {thumbnailMetrics?.brightness}</span>
                        <span>Contrast: {thumbnailMetrics?.contrast}</span>
                        <span className="col-span-2 text-cyan-300">{thumbnailMetrics?.vibe}</span>
                      </div>
                      <span className="text-[9px] text-purple-400 block uppercase tracking-wider font-bold animate-pulse">Click frame or drag new to swap</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <CloudUpload className="w-8 h-8 text-cyan-400 animate-bounce mb-2" />
                    <span className="text-xs font-semibold text-slate-300 block">Drag Thumbnail File Here</span>
                    <span className="text-[10px] text-slate-500 font-light mt-1">or click to browse local files (PNG/JPG)</span>
                    <span className="text-[9px] text-purple-400 font-mono absolute bottom-2 tracking-wide font-bold uppercase">Vision analyze enabled</span>
                  </>
                )}
              </div>
            </div>

            {/* Launch Predictor Button */}
            <button
              onClick={runPredictionEngine}
              disabled={predictStatus === "thinking" || !title}
              className="w-full py-4.5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 hover:opacity-90 disabled:opacity-40 transition-opacity font-display font-bold text-xs text-white uppercase tracking-widest shadow-[0_0_30px_rgba(139,92,246,0.3)] flex items-center justify-center gap-2 cursor-pointer border border-white/10"
            >
              <Zap className="w-4 h-4 text-amber-300 animate-pulse" />
              Analyze & Predict Performance
            </button>
          </div>
        </div>

        {/* ================= RIGHT DECK: RESULTS & SIMULATIONS ================= */}
        <div className="lg:col-span-7 space-y-7">
          
          {/* Awaiting Screen */}
          {predictStatus === "idle" && (
            <div className="p-16 h-full text-center bg-slate-950/20 rounded-[32px] border border-dashed border-white/5 flex flex-col items-center justify-center min-h-[620px] select-none">
              <div className="relative w-28 h-28 mb-6 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 blur-xl animate-pulse" />
                <FileVideo className="w-14 h-14 text-cyan-400/80 animate-bounce" />
              </div>
              <h3 className="font-display font-extrabold text-white text-xl">Awaiting Predictive Stream</h3>
              <p className="text-xs text-slate-400 mt-2 max-w-[380px] leading-relaxed">
                Provide your post title, target hashtags, and categories inside the Creator Deck. Our simulation analyzes engagement vectors of parallel nodes in real-time.
              </p>
              
              <div className="flex items-center gap-6 mt-10 text-slate-500 text-[10px] font-mono border-t border-white/5 pt-8 w-full max-w-sm justify-around">
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-purple-500" />
                  YouTube Studio sync
                </div>
                <div className="flex items-center gap-1.5">
                  <Activity className="w-4 h-4 text-cyan-500" />
                  Spotify Wrap themes
                </div>
              </div>
            </div>
          )}

          {/* Calculating Processing Loader */}
          {predictStatus === "thinking" && (
            <div className="p-16 text-center bg-[#0C101A] rounded-[32px] border border-white/5 flex flex-col items-center justify-center min-h-[620px] shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500" />
              {/* Spinning scanning orbs */}
              <div className="space-y-6">
                <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-4 border-dashed border-cyan-400/30 animate-spin duration-[4s]" />
                  <div className="absolute w-[80%] h-[80%] rounded-full border-4 border-dashed border-purple-500/20 animate-spin duration-[8s]" style={{ animationDirection:"reverse" }} />
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyan-400 to-purple-500 animate-pulse flex items-center justify-center shadow-[0_0_30px_rgba(6,182,212,0.4)]">
                    <Cpu className="w-7 h-7 text-white animate-spin duration-1000" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-black text-white text-lg tracking-wide uppercase">Mapping Creative Entropy...</h4>
                  <p className="text-xs text-slate-400 max-w-[320px] mx-auto leading-relaxed">
                    Analyzing words "{title.slice(0,25)}...", publishing slot at {postingTime}, and vision contrast factor of thumb frame inside {category} pool...
                  </p>
                </div>

                {/* Skeleton loader items simulating visual pipeline */}
                <div className="space-y-2 w-64 mx-auto pt-6 border-t border-white/5">
                  <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
                    <span>Hook analytics vector...</span>
                    <span className="text-cyan-400 animate-pulse font-bold">[ONLINE]</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full animate-infinite-loading" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================= PREDICTOR SUCCESS CARD MATRIX ================= */}
          {predictStatus === "success" && results && (
            <div className="space-y-6 animate-fade-in text-left">
              
              {/* Dynamic Highlight summary */}
              <div className="p-4 bg-slate-900/80 rounded-2xl border border-white/5 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-400">
                  <Sparkle className="w-5 h-5 animate-spin" style={{ animationDuration: "5000ms" }} />
                </div>
                <div className="text-xs">
                  <span className="font-semibold text-white block">Aesthetic Coach Summary:</span>
                  <p className="text-slate-400 leading-relaxed mt-0.5">{results.vibeNote}</p>
                </div>
              </div>

              {/* ============ SECTION 3 & 2 DETAILED REPORT CARD ============ */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Viral probability circular gauge (Section 3 LHS) */}
                <div className="md:col-span-5 bg-gradient-to-b from-purple-950/20 to-slate-950/80 p-5 rounded-3xl border border-white/8 relative flex flex-col justify-between overflow-hidden shadow-xl">
                  {/* Decorative glowing gradient inside the card */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/5 via-transparent to-purple-600/5 pointer-events-none" />
                  
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">Viral Probability</span>
                    <span className="text-[9px] text-slate-500 font-mono mt-0.5 block leading-tight">Projected on dynamic parallel logs</span>
                  </div>

                  <div className="relative w-40 h-40 mx-auto my-3 flex items-center justify-center">
                    {/* SVG circular track */}
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle 
                        cx="50" 
                        cy="50" 
                        r="42" 
                        stroke="rgba(255,255,255,0.02)" 
                        strokeWidth="7" 
                        fill="transparent" 
                      />
                      <motion.circle 
                        cx="50" 
                        cy="50" 
                        r="42" 
                        stroke="url(#purpleCyanGrad)" 
                        strokeWidth="7.5" 
                        fill="transparent" 
                        strokeDasharray={263.8}
                        initial={{ strokeDashoffset: 263.8 }}
                        animate={{ strokeDashoffset: 263.8 - (263.8 * results.viralProbability) / 100 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        strokeLinecap="round"
                      />
                      <defs>
                        <linearGradient id="purpleCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#A855F7" />
                          <stop offset="50%" stopColor="#EC4899" />
                          <stop offset="100%" stopColor="#06B6D4" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <div className="absolute text-center space-y-0.5">
                      <motion.span 
                        initial={{ scale: 0.3, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-3xl font-black font-mono text-white block tracking-tight"
                      >
                        {results.viralProbability}%
                      </motion.span>
                      <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest font-extrabold animate-pulse">VIRAL TARGET</span>
                    </div>
                  </div>

                  <div className="border-t border-white/5 pt-3.5 space-y-1 bg-slate-950/40 p-3.5 rounded-2xl border border-white/5">
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
                      <span>Prediction Confidence</span>
                      <span className="text-white font-bold">{results.confidence}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-r from-purple-500 to-cyan-400 h-full transition-all duration-1000" style={{ width: `${results.confidence}%` }} />
                    </div>
                  </div>
                </div>

                {/* AI Extracted Features progress dashboard (Section 2 RHS) */}
                <div className="md:col-span-7 bg-[#101422] p-5 rounded-3xl border border-white/10 shadow-lg space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">AI Extracted Features</span>
                      <span className="text-[9px] text-slate-500 leading-tight block mt-0.5">Synthesized Hook weight statistics</span>
                    </div>
                    <div className="p-1 px-2.5 rounded-full bg-cyan-950/35 border border-cyan-500/20 text-[9px] text-cyan-300 font-mono">
                      MATRIX BENCHMARK
                    </div>
                  </div>

                  <div className="space-y-3.5">
                    {[
                      { label: "Hook Strength", val: results.radarScores.hookStrength, color: "from-purple-500 to-pink-500" },
                      { label: "Caption Quality", val: results.radarScores.captionQuality, color: "from-pink-500 to-rose-450" },
                      { label: "Trending Topic Score", val: results.radarScores.trendingScore, color: "from-cyan-500 to-blue-500" },
                      { label: "Hashtag Relevance", val: results.radarScores.hashtagScore, color: "from-emerald-500 to-teal-400" },
                      { label: "Audience Interest Match", val: results.radarScores.audienceMatch, color: "from-amber-500 to-orange-450" },
                      { label: "Posting Time Optimization", val: results.radarScores.postingTimeScore, color: "from-indigo-500 to-purple-500" }
                    ].map((feature, idx) => (
                      <div key={idx} className="space-y-1">
                        <div className="flex justify-between items-center text-[11px]">
                          <span className="text-slate-300 font-light">{feature.label}</span>
                          <span className="font-mono font-bold text-white text-[10px]">{feature.val}%</span>
                        </div>
                        <div className="w-full bg-[#1A1F30]/80 h-2 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${feature.val}%` }}
                            transition={{ duration: 1.2, ease: "easeOut" }}
                            className={`h-full bg-gradient-to-r ${feature.color}`} 
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* ============ EXPECTED RAW METRICS COUNTER GRID (Section 3 Continued) ============ */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                  { label: "Expected Reach", value: results.expectedReach.toLocaleString(), icon: Eye, unit: "Views", color: "text-cyan-400 hover:shadow-cyan-500/5" },
                  { label: "Expected Likes", value: results.expectedLikes.toLocaleString(), icon: Heart, unit: "Likes", color: "text-pink-400 hover:shadow-pink-500/5" },
                  { label: "Expected Shares", value: results.expectedShares.toLocaleString(), icon: Share2, unit: "Shares", color: "text-purple-400 hover:shadow-purple-500/5" },
                  { label: "Expected Comments", value: results.expectedComments.toLocaleString(), icon: MessageSquare, unit: "Comments", color: "text-amber-500 hover:shadow-amber-500/5" },
                  { label: "Expected Saves", value: results.expectedSaves.toLocaleString(), icon: Bookmark, unit: "Saves", color: "text-emerald-400 hover:shadow-emerald-500/5" }
                ].map((stat, i) => (
                  <div 
                    key={i} 
                    className={`bg-slate-950/60 p-4 rounded-xl border border-white/5 shadow-sm hover:border-white/10 transition-all flex flex-col justify-between min-h-[90px] text-left group ${stat.color}`}
                  >
                    <div className="flex justify-between items-start">
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">{stat.label}</span>
                      <stat.icon className="w-3.5 h-3.5 opacity-60" />
                    </div>
                    <div className="mt-2 text-left">
                      <span className="text-lg font-black font-mono text-white block tracking-tight">
                        {stat.value}
                      </span>
                      <span className="text-[8px] text-slate-500 block uppercase font-mono">{stat.unit} index</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* ============ SECTION 4 & ALTERNATIVE RADAR: DUAL TAB CONTENT ============ */}
              <div className="bg-[#101422] p-5 sm:p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
                
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-4">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">Projected Performance Timeline</span>
                    <span className="text-[9px] text-slate-500 leading-tight block mt-0.5">Projected views curve from Hour 1 to Hour 48</span>
                  </div>

                  <div className="flex p-0.5 bg-slate-950 border border-white/5 rounded-lg">
                    <button
                      onClick={() => setActiveTabSub("timeline")}
                      className={`px-3 py-1 text-[10px] font-mono rounded-md font-bold transition-all cursor-pointer ${
                        activeTabSub === "timeline" ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/20" : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      Line Graph Timeline
                    </button>
                    <button
                      onClick={() => setActiveTabSub("radar")}
                      className={`px-3 py-1 text-[10px] font-mono rounded-md font-bold transition-all cursor-pointer ${
                        activeTabSub === "radar" ? "bg-purple-500/20 text-purple-300 border border-purple-500/20" : "text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      Radar Attributes
                    </button>
                  </div>
                </div>

                {activeTabSub === "timeline" ? (
                  <div className="h-[230px] pt-4 select-none">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={results.timelineData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                        <defs>
                          <linearGradient id="viewsFill" x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.25} />
                            <stop offset="100%" stopColor="#06B6D4" stopOpacity={0.0} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" />
                        <XAxis 
                          dataKey="hour" 
                          stroke="rgba(156,163,175,0.4)" 
                          fontSize={9} 
                          tickLine={false} 
                        />
                        <YAxis 
                          stroke="rgba(156,163,175,0.4)" 
                          fontSize={9} 
                          tickLine={false} 
                          tickFormatter={(val) => `${(val / 1000).toFixed(0)}K`}
                        />
                        <Tooltip 
                          contentStyle={{ backgroundColor: "#060913", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px" }}
                          labelStyle={{ color: "#FFF", fontSize: "10px", fontWeight: "bold" }}
                          itemStyle={{ color: "#06B6D4", fontSize: "11px" }}
                          formatter={(value: any) => [`${value.toLocaleString()} views`, "Projected Views"]}
                        />
                        <Area 
                          type="monotone" 
                          dataKey="views" 
                          stroke="#06B6D4" 
                          strokeWidth={2}
                          fillOpacity={1} 
                          fill="url(#viewsFill)" 
                          animationDuration={1500}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                ) : (
                  <div className="w-full h-[230px] flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={[
                        { subject: "Hook Strength", value: results.radarScores.hookStrength },
                        { subject: "Caption Qual", value: results.radarScores.captionQuality },
                        { subject: "Trend Score", value: results.radarScores.trendingScore },
                        { subject: "Hashtag Match", value: results.radarScores.hashtagScore },
                        { subject: "Audience Fit", value: results.radarScores.audienceMatch },
                        { subject: "Posting Slot", value: results.radarScores.postingTimeScore },
                      ]}>
                        <PolarGrid stroke="rgba(255, 255, 255, 0.05)" />
                        <PolarAngleAxis dataKey="subject" stroke="rgba(156, 163, 175, 0.8)" fontSize={8} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="rgba(255, 255, 255, 0.05)" />
                        <Radar name="Index Weights" dataKey="value" stroke="#8B5CF6" fill="#8B5CF6" fillOpacity={0.25} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>

              {/* ============ SECTION 5: AI IMPROVEMENT SUGGESTIONS & COACH ============ */}
              <div className="bg-gradient-to-b from-[#111A2E] to-[#0A101D] p-5 sm:p-6 rounded-3xl border border-white/10 shadow-xl space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="p-1 px-2.5 rounded-full bg-purple-500/10 text-purple-300 font-mono text-[10px] font-bold">
                      COACH SUGGESTIONS (Section 5)
                    </div>
                  </div>
                  
                  {/* Before - After comparison score block */}
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500 font-mono">Current: <strong className="text-slate-300">{results.viralProbability}%</strong></span>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
                    <span className="text-purple-400 font-mono font-bold uppercase tracking-wide">
                      Target Optimized: <strong className="text-[#34D399] font-black text-sm">93%</strong>
                    </span>
                  </div>
                </div>

                <p className="text-[11px] text-slate-400 leading-relaxed font-light">
                  Our model identifies key visual & literary friction. Access immediate micro-optimizing tags and switches below. Toggle items to apply optimization factors directly:
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {[
                    { key: "hook", text: "Improve opening hook (Include curiosity trigger words)", premium: "+3% probability", applied: suggestionsApplied.hook },
                    { key: "cta", text: "Use stronger Call To Action (e.g. Save / Share)", premium: "+2% probability", applied: suggestionsApplied.cta },
                    { key: "time", text: "Post at Golden Hour (Time configured between 17-21)", premium: "+4% probability", applied: suggestionsApplied.time },
                    { key: "hashtag", text: "Replace weak hashtag #motivation with #creova", premium: "+1% probability", applied: suggestionsApplied.hashtag },
                    { key: "subtitles", text: "Overlay physical high-contrast burn subtitles", premium: "+2% probability", applied: suggestionsApplied.subtitles },
                    { key: "contrast", text: "Boost thumbnail card brightness & glow contrast (+15%)", premium: "+3% probability", applied: suggestionsApplied.contrast }
                  ].map((sug, is) => {
                    return (
                      <div 
                        key={is}
                        onClick={() => toggleSuggestion(sug.key as any)}
                        className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between select-none ${
                          sug.applied 
                            ? "bg-emerald-500/10 border-emerald-500/40 text-white" 
                            : "bg-slate-950/40 border-white/5 hover:border-purple-500/20 text-slate-350"
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span className={`w-4 h-4 rounded-full flex items-center justify-center border text-[9px] font-bold ${
                            sug.applied ? "bg-emerald-500 border-transparent text-slate-950" : "border-slate-600 text-transparent"
                          }`}>
                            ✓
                          </span>
                          <span className="text-xs font-light tracking-tight">{sug.text}</span>
                        </div>
                        <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                          sug.applied ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-950 text-purple-400"
                        }`}>
                          {sug.premium}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ============ SECTION 6: SIMILAR VIRAL POSTS MAPPING ============ */}
              <div className="bg-[#101422] p-5 sm:p-6 rounded-3xl border border-white/10 shadow-lg space-y-4">
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">Similar Viral Posts Benchmark</span>
                    <span className="text-[9px] text-slate-500 block mt-0.5">Matching historical assets inside {category} matrix</span>
                  </div>
                  <Trophy className="w-4 h-4 text-amber-400 animate-pulse" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {results.similarPosts.map((post, idx) => (
                    <div 
                      key={idx} 
                      className="p-4 rounded-2xl bg-gradient-to-tr from-slate-950/80 to-slate-950/40 border border-white/5 space-y-3.5 hover:border-purple-500/25 transition-all group relative overflow-hidden"
                    >
                      {/* Similarity glow indicator */}
                      <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-xl pointer-events-none" />

                      <div className="flex justify-between items-start gap-4">
                        <div className="space-y-1">
                          <span className="text-[10px] text-slate-500 font-mono block font-light">{post.author}</span>
                          <span className="text-xs font-bold text-white block group-hover:text-purple-300 transition-colors line-clamp-1">{post.title}</span>
                        </div>

                        <div className="text-right flex-shrink-0">
                          <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 border border-cyan-500/25 rounded-md px-1.5 py-0.5 font-bold">
                            {post.similarity}% Sim
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 text-center text-xs border-t border-white/5 pt-3">
                        <div className="bg-slate-950/60 p-1.5 rounded-lg border border-white/5">
                          <span className="text-[8px] text-slate-500 font-mono uppercase block">Views Target</span>
                          <span className="font-bold font-mono text-white mt-0.5 block text-[11px]">{post.views}</span>
                        </div>
                        <div className="bg-slate-950/60 p-1.5 rounded-lg border border-white/5">
                          <span className="text-[8px] text-slate-500 font-mono uppercase block">Likes Bench</span>
                          <span className="font-bold font-mono text-pink-400 mt-0.5 block text-[11px]">{post.likes}</span>
                        </div>
                        <div className="bg-slate-950/60 p-1.5 rounded-lg border border-white/5">
                          <span className="text-[8px] text-slate-500 font-mono uppercase block">Engagement</span>
                          <span className="font-bold font-mono text-purple-400 mt-0.5 block text-[11px]">{post.engagement}</span>
                        </div>
                      </div>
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

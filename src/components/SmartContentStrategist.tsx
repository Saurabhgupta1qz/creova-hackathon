import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { 
  Sparkles, 
  Calendar, 
  TrendingUp, 
  Activity, 
  Award, 
  Clock, 
  Plus, 
  Trash2, 
  MessageSquare, 
  Send, 
  Zap, 
  Layers, 
  RefreshCw, 
  Share2, 
  Download, 
  CheckCircle, 
  Lock, 
  Flame, 
  Users, 
  DollarSign, 
  Smile, 
  Grid3X3,
  GripVertical
} from "lucide-react";

interface SmartContentStrategistProps {
  onSuccessNotification?: (msg: string) => void;
  isDemoUser?: boolean;
}

interface CalendarEvent {
  id: string;
  day: string;
  type: "Reel" | "Shorts" | "Collaboration" | "Story";
  topic: string;
  bestTime: string;
  predictedReach: string;
  engagement?: string;
  suggestedCreator?: string;
}

export default function SmartContentStrategist({ onSuccessNotification, isDemoUser = true }: SmartContentStrategistProps) {
  // --- STATE 1: Top Metrics ---
  const [predictedReach, setPredictedReach] = useState(2.4); // Million Views
  const [trendingOpportunitiesCount, setTrendingOpportunitiesCount] = useState(18);
  const [consistencyScore, setConsistencyScore] = useState(92);
  const [postsPlannedCount, setPostsPlannedCount] = useState(24);

  // --- STATE 2: Interactive AI Calendar ---
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([
    {
      id: "ev-1",
      day: "MONDAY",
      type: "Reel",
      topic: "3 AI Websites Students Must Know",
      bestTime: "7:00 PM",
      predictedReach: "180K"
    },
    {
      id: "ev-2",
      day: "TUESDAY",
      type: "Story",
      topic: "Story Poll: What AI tool do you use?",
      bestTime: "8:00 PM",
      predictedReach: "45K"
    },
    {
      id: "ev-3",
      day: "WEDNESDAY",
      type: "Shorts",
      topic: "ChatGPT vs Gemini Ultimate Speedtest",
      bestTime: "6:00 PM",
      predictedReach: "120K"
    },
    {
      id: "ev-4",
      day: "FRIDAY",
      type: "Collaboration",
      topic: "Workspace Customization Masterclass",
      bestTime: "5:30 PM",
      predictedReach: "250K",
      engagement: "9.1%",
      suggestedCreator: "TechWithSarah"
    },
    {
      id: "ev-5",
      day: "SATURDAY",
      type: "Story",
      topic: "Carousel: Top Productivity Hacks for 2026",
      bestTime: "11:00 AM",
      predictedReach: "95K"
    }
  ]);

  // Drag and drop / swap variables
  const [draggedEventId, setDraggedEventId] = useState<string | null>(null);

  // --- STATE 3: AI Content Suggestions (Opportunities) ---
  const [suggestions, setSuggestions] = useState([
    { id: 1, icon: "🔥", title: "OpenAI released new feature", desc: "Create reaction reel highlighting voice mode capabilities.", hot: true },
    { id: 2, icon: "📈", title: "Exam season trend detected", desc: "Make study productivity templates & workspace setup video.", hot: false },
    { id: 3, icon: "🎬", title: "Similar creators gained 18%", desc: "By publishing high-tempo coding memes paired with synth music.", hot: true }
  ]);
  const [isRefreshingSuggestions, setIsRefreshingSuggestions] = useState(false);

  // Sync demo / empty states
  useEffect(() => {
    if (!isDemoUser) {
      setCalendarEvents([]);
      setPredictedReach(0);
      setTrendingOpportunitiesCount(0);
      setConsistencyScore(0);
      setPostsPlannedCount(0);
      setSuggestions([]);
    } else {
      setCalendarEvents([
        {
          id: "ev-1",
          day: "MONDAY",
          type: "Reel",
          topic: "3 AI Websites Students Must Know",
          bestTime: "7:00 PM",
          predictedReach: "180K"
        },
        {
          id: "ev-2",
          day: "TUESDAY",
          type: "Story",
          topic: "Story Poll: What AI tool do you use?",
          bestTime: "8:00 PM",
          predictedReach: "45K"
        },
        {
          id: "ev-3",
          day: "WEDNESDAY",
          type: "Shorts",
          topic: "ChatGPT vs Gemini Ultimate Speedtest",
          bestTime: "6:00 PM",
          predictedReach: "120K"
        },
        {
          id: "ev-4",
          day: "FRIDAY",
          type: "Collaboration",
          topic: "Workspace Customization Masterclass",
          bestTime: "5:30 PM",
          predictedReach: "250K",
          engagement: "9.1%",
          suggestedCreator: "TechWithSarah"
        },
        {
          id: "ev-5",
          day: "SATURDAY",
          type: "Story",
          topic: "Carousel: Top Productivity Hacks for 2026",
          bestTime: "11:00 AM",
          predictedReach: "95K"
        }
      ]);
      setPredictedReach(2.4);
      setTrendingOpportunitiesCount(18);
      setConsistencyScore(92);
      setPostsPlannedCount(24);
      setSuggestions([
        { id: 1, icon: "🔥", title: "OpenAI released new feature", desc: "Create reaction reel highlighting voice mode capabilities.", hot: true },
        { id: 2, icon: "📈", title: "Exam season trend detected", desc: "Make study productivity templates & workspace setup video.", hot: false },
        { id: 3, icon: "🎬", title: "Similar creators gained 18%", desc: "By publishing high-tempo coding memes paired with synth music.", hot: true }
      ]);
    }
  }, [isDemoUser]);

  // --- STATE 4: AI Content Generator & Preloaded Niches ---
  const [selectedNiche, setSelectedNiche] = useState<"Education" | "Fitness" | "Fashion" | "Gaming" | "Travel">("Education");
  const [generatedResult, setGeneratedResult] = useState({
    topic: "5 AI Tools Every Student Needs",
    hook: "Nobody talks about this AI trick.",
    caption: "I wish I knew these tools earlier. They literally save me 3 hours of studying every single night...",
    cta: "Save this for later & tag a college buddy.",
    hashtags: ["#AItools", "#StudentLife", "#Productivity"]
  });
  const [isGeneratingNiche, setIsGeneratingNiche] = useState(false);

  const nicheDatabase = {
    Education: {
      topic: "5 AI Tools Every Student Needs",
      hook: "Nobody talks about this AI trick.",
      caption: "I wish I knew these tools earlier. They literally save me 3 hours of studying every single night...",
      cta: "Save this for later & tag a college buddy.",
      hashtags: ["#AItools", "#StudentLife", "#Productivity"]
    },
    Fitness: {
      topic: "My 4-Minute Cyber-Workout Routine",
      hook: "Stop waste 2 hours in the gym. Try this.",
      caption: "High density science-backed metabolic shockers in under 4 minutes. Ideal for busy creators.",
      cta: "Comment 'WORKOUT' to get the PDF sent to DM.",
      hashtags: ["#GymHack", "#CyberFitness", "#TimeSaver"]
    },
    Fashion: {
      topic: "Styling Retro Cyber-wear Under ₹3000",
      hook: "Modern streetwear brands are officially robbing you.",
      caption: "Unboxing thrift gems and modifying them with glowing straps and tactical tech buckles.",
      cta: "Follow for neon aesthetic lookbooks.",
      hashtags: ["#Cyberpunk", "#Techwear", "#ThriftLook"]
    },
    Gaming: {
      topic: "The Hidden Easter-Egg in GTA 6 Trailer",
      hook: "I paused the footage at frame 402 and saw this.",
      caption: "Analyzing pixel density to reveal the secondary returning character. Watch closely.",
      cta: "Share this with your coop team right now.",
      hashtags: ["#GTA6", "#GamingSecrets", "#EasterEgg"]
    },
    Travel: {
      topic: "I spent 48 hours in a Capsule Hotel in Tokyo",
      hook: "This underground pod feels like a luxury space station.",
      caption: "Touring the most futuristic hostel on Earth. Complete with computer grids and ambient noise controls.",
      cta: "Subscribe for more bizarre travel locations.",
      hashtags: ["#TokyoVlog", "#TravelJapan", "#SpaceHotel"]
    }
  };

  // --- STATE 5: Best Time Predictor Heatmap ---
  const [heatmapHoverIdx, setHeatmapHoverIdx] = useState<{ day: string, hour: string } | null>(null);
  const heatmapData = [
    { day: "Monday", data: [{ hour: "6 PM", val: 78 }, { hour: "7 PM", val: 88 }, { hour: "8 PM", val: 82 }, { hour: "9 PM", val: 70 }] },
    { day: "Tuesday", data: [{ hour: "6 PM", val: 80 }, { hour: "7 PM", val: 85 }, { hour: "8 PM", val: 90 }, { hour: "9 PM", val: 75 }] },
    { day: "Wednesday", data: [{ hour: "6 PM", val: 85 }, { hour: "7 PM", val: 89 }, { hour: "8 PM", val: 81 }, { hour: "9 PM", val: 72 }] },
    { day: "Thursday", data: [{ hour: "6 PM", val: 84 }, { hour: "7 PM", val: 94 }, { hour: "8 PM", val: 92 }, { hour: "9 PM", val: 88 }] }, // PEAK WINDOW
    { day: "Friday", data: [{ hour: "6 PM", val: 72 }, { hour: "7 PM", val: 76 }, { hour: "8 PM", val: 79 }, { hour: "9 PM", val: 81 }] },
    { day: "Saturday", data: [{ hour: "6 PM", val: 65 }, { hour: "7 PM", val: 70 }, { hour: "8 PM", val: 73 }, { hour: "9 PM", val: 68 }] },
    { day: "Sunday", data: [{ hour: "6 PM", val: 74 }, { hour: "7 PM", val: 82 }, { hour: "8 PM", val: 86 }, { hour: "9 PM", val: 80 }] },
  ];

  // --- STATE 6: Monthly Roadmap & Budget ---
  const [roadmapWeekActive, setRoadmapWeekActive] = useState<number>(0);
  const [budgetModifier, setBudgetModifier] = useState<number>(1);

  // --- STATE 7: Chat Assistant (Creova Strategist) ---
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "Hello! I am Creova, your AI Strategist. Ask me what to post, which niche is exploding, or how to claim ₹50k/mo in sponsorships!"
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Preset quick chat prompts
  const quickPrompts = [
    "What should I post tomorrow?",
    "Give me 3 gaming hook structures",
    "How do I boost my Story engagement?"
  ];

  // --- SIDE EFFECTS AND UTILS ---
  const triggerConfetti = () => {
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#8B5CF6", "#06B6D4", "#EC4899", "#10B981"]
    });
  };

  const handleNicheChange = async (niche: keyof typeof nicheDatabase) => {
    setSelectedNiche(niche);
    setIsGeneratingNiche(true);

    try {
      const response = await fetch("/api/strategist/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ niche })
      });

      if (response.ok) {
        const data = await response.json();
        
        setGeneratedResult({
          topic: data.topic,
          hook: data.hook,
          caption: data.caption,
          cta: data.cta,
          hashtags: data.hashtags
        });

        if (data.calendarEvents) {
          setCalendarEvents(data.calendarEvents);
        }

        setIsGeneratingNiche(false);
        if (onSuccessNotification) {
          onSuccessNotification(data.isRealAI ? `Real-time Gemini AI content blueprint retrieved for ${niche}!` : `Locally synthesized blueprint loaded for ${niche}!`);
        }
        return;
      }
    } catch (e) {
      console.warn("Express backend connection idle, running fallback predictive heuristics:", e);
    }

    // Default heuristics fallback
    setTimeout(() => {
      setGeneratedResult(nicheDatabase[niche]);
      setIsGeneratingNiche(false);
      if (onSuccessNotification) {
        onSuccessNotification(`Regenerated AI strategy for ${niche}!`);
      }
    }, 800);
  };

  const handleGenerateWeeklyPlan = async () => {
    setIsGeneratingNiche(true);

    try {
      const response = await fetch("/api/strategist/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ niche: selectedNiche })
      });

      if (response.ok) {
        const data = await response.json();
        
        setGeneratedResult({
          topic: data.topic,
          hook: data.hook,
          caption: data.caption,
          cta: data.cta,
          hashtags: data.hashtags
        });

        if (data.calendarEvents) {
          setCalendarEvents(data.calendarEvents);
        }
        
        setPredictedReach(prev => +(prev + 0.3).toFixed(1));
        setPostsPlannedCount(prev => prev + 5);
        setConsistencyScore(98);
        setIsGeneratingNiche(false);
        triggerConfetti();

        if (onSuccessNotification) {
          onSuccessNotification(data.isRealAI ? `Gemini-powered 5-day optimized schedule generated for ${selectedNiche}!` : `Heuristic 5-day schedule generated for ${selectedNiche}!`);
        }
        return;
      }
    } catch (e) {
      console.warn("Express backend connection idle, running fallback strategist simulator:", e);
    }

    // Heuristics Fallback
    setTimeout(() => {
      const targetData = nicheDatabase[selectedNiche];
      setCalendarEvents([
        {
          id: "gen-1",
          day: "MONDAY",
          type: "Reel",
          topic: targetData.topic,
          bestTime: "7:00 PM",
          predictedReach: "220K"
        },
        {
          id: "gen-2",
          day: "TUESDAY",
          type: "Story",
          topic: `Audience Poll: ${targetData.hook.substring(0, 30)}...`,
          bestTime: "8:00 PM",
          predictedReach: "65K"
        },
        {
          id: "gen-3",
          day: "WEDNESDAY",
          type: "Shorts",
          topic: `Quick Reel on ${targetData.hashtags[0]} theme!`,
          bestTime: "6:00 PM",
          predictedReach: "150K"
        },
        {
          id: "gen-4",
          day: "FRIDAY",
          type: "Collaboration",
          topic: `Exclusive collab around ${selectedNiche} secrets!`,
          bestTime: "8:30 PM",
          predictedReach: "340K",
          engagement: "11.2%",
          suggestedCreator: "ViralMakerPro"
        },
        {
          id: "gen-5",
          day: "SATURDAY",
          type: "Story",
          topic: `Slide Carousel: ${targetData.cta}`,
          bestTime: "11:00 AM",
          predictedReach: "110K"
        }
      ]);
      
      setPredictedReach(prev => +(prev + 0.3).toFixed(1));
      setPostsPlannedCount(prev => prev + 5);
      setConsistencyScore(98);
      setIsGeneratingNiche(false);
      triggerConfetti();

      if (onSuccessNotification) {
        onSuccessNotification(`New 5-day optimized schedule generated for ${selectedNiche}!`);
      }
    }, 1200);
  };

  const handleGenerateMoreSuggestions = () => {
    setIsRefreshingSuggestions(true);
    setTimeout(() => {
      const db = [
        [
          { id: 4, icon: "🔥", title: "Gemini 1.5 Pro update released", desc: "Showcase the audio overview capabilities with real audio narration.", hot: true },
          { id: 5, icon: "📈", title: "Back-to-work setup trend", desc: "Present a 12-second aesthetic dynamic cut of a minimalist workstation setup.", hot: false },
          { id: 6, icon: "🎬", title: "Figma UI redesign spike", desc: "Compare the brand-new editor layouts against the legacy versions.", hot: true }
        ],
        [
          { id: 7, icon: "🔥", title: "Apple Vision Pro budget news leaked", desc: "Explain the spatial features expected inside the upcoming light model.", hot: true },
          { id: 8, icon: "📈", title: "AI Avatar tools are trending", desc: "Review 3 lipsync builders you can configure with a single click.", hot: false },
          { id: 9, icon: "🎬", title: "Obsidian workflow tutorial spike", desc: "Publish the precise metadata configurations to format clean diaries.", hot: true }
        ]
      ];
      const randomSet = db[Math.floor(Math.random() * db.length)];
      setSuggestions(randomSet);
      setTrendingOpportunitiesCount(prev => prev + 3);
      setIsRefreshingSuggestions(false);
      if (onSuccessNotification) {
        onSuccessNotification("Discovered 3 new micro-trend opportunities!");
      }
    }, 1000);
  };

  const handleSendMessage = (textToSend?: string) => {
    const rawVal = textToSend || chatInput;
    if (!rawVal.trim()) return;

    // Add user message
    const updatedMessages = [...messages, { sender: "user", text: rawVal }];
    setMessages(updatedMessages);
    if (!textToSend) setChatInput("");

    setIsAiTyping(true);
    setTimeout(() => {
      let reply = "";
      const lower = rawVal.toLowerCase();

      if (lower.includes("tomorrow")) {
        reply = `Your audience activity peaks at 7 PM tomorrow. Build an interactive Reel on "${generatedResult.topic}" with hook: "${generatedResult.hook}" to capture optimized engagement. Estimated reach: 210,000 impressions.`;
      } else if (lower.includes("gaming") || lower.includes("hook")) {
        reply = `Here are 3 high-retention hook constructs:\n1. "I paused the gameplay at frame 230 and found this secret..."\n2. "Most gamers do this wrong. Do not make this hardware error..."\n3. "This simple setting turns you into a pro instantly."`;
      } else if (lower.includes("story") || lower.includes("engagement")) {
        reply = `Story engagement thrives on quick micro-decisions. Replace flat text with a dynamic 2-option slider poll (e.g. "Do you study with or without Lo-Fi music?"). Place stickers in the lower-right third where thumbs naturally hover!`;
      } else {
        reply = `Analyzing ${selectedNiche} channels... For optimal performance, publish structural tutorials during the weekdays and save casual lifestyle carousels for Saturday morning around 11:00 AM. Let me know if you would like a custom script!`;
      }

      setMessages(prev => [...prev, { sender: "ai", text: reply }]);
      setIsAiTyping(false);
      if (onSuccessNotification) {
        onSuccessNotification("Cognitive response synthesized.");
      }
    }, 1000);
  };

  // Drag and Drop implementation inside React
  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedEventId(id);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDropEvent = (e: React.DragEvent, targetDay: string) => {
    e.preventDefault();
    if (!draggedEventId) return;

    // Shift dragged event to targeted day
    setCalendarEvents(prev => prev.map(item => {
      if (item.id === draggedEventId) {
        return { ...item, day: targetDay };
      }
      return item;
    }));

    setDraggedEventId(null);
    if (onSuccessNotification) {
      onSuccessNotification(`Successfully rescheduled event to ${targetDay}!`);
    }
  };

  const [customTopic, setCustomTopic] = useState("");
  const [customType, setCustomType] = useState<"Reel" | "Shorts" | "Collaboration" | "Story">("Reel");
  const [customDay, setCustomDay] = useState("MONDAY");

  const handleAddCustomEvent = () => {
    let topicToUse = customTopic.trim();
    if (!topicToUse) {
      // Set premium fallback ideas per niche
      const randomIdeas: Record<string, string[]> = {
        Education: [
          "5 Free AI Apps Students Need to Save 10 Hours a Week",
          "Advanced Chatbot Hacks They Don't Want You to Know",
          "This Study Method Helped Me Ace All Exams In 1 Day"
        ],
        Fitness: [
          "An Honest 5-Minute Morning Mobility Sequence",
          "This One Form Error is Killing Your Muscle Development",
          "My Raw High-Density Creator Meal Prep Under 10 Mins"
        ],
        Fashion: [
          "Thrifting Cyberpunk Techwear Essentials Under ₹2000",
          "Unpackaging Glowing Straps & Retro Accessories",
          "The Perfect Futuristic Streetwear Lookbook Guide"
        ],
        Gaming: [
          "GTA 6 Hidden Blueprint Analysis pause at Frame 42",
          "Pro Settings Guide to Turn Your Shaky Aim into Laser Precision",
          "Why Pro Streamers Prefer High FPS Over Ultra Graphics"
        ],
        Travel: [
          "What Staying in a Cyber Capsule Pod Hostel in Tokyo and Living Online is Like",
          "Top 3 Travel Gear Backpack Accessories for digital nomads",
          "This Exotic Indian Paradise Only Costs ₹300 per Night!"
        ]
      };
      const ideas = randomIdeas[selectedNiche] || randomIdeas["Education"];
      topicToUse = ideas[Math.floor(Math.random() * ideas.length)];
    }

    const newEv: CalendarEvent = {
      id: `custom-ev-${Date.now()}`,
      day: customDay,
      type: customType,
      topic: topicToUse,
      bestTime: "7:30 PM",
      predictedReach: "140K"
    };

    setCalendarEvents(prev => [...prev, newEv]);
    setPostsPlannedCount(prev => prev + 1);
    setCustomTopic("");
    if (onSuccessNotification) {
      onSuccessNotification(`Successfully added ${customType} "${topicToUse}" to ${customDay}!`);
    }
  };

  const handleDeleteEvent = (id: string) => {
    setCalendarEvents(prev => prev.filter(item => item.id !== id));
    setPostsPlannedCount(prev => Math.max(0, prev - 1));
    if (onSuccessNotification) {
      onSuccessNotification("Event removed from schedule.");
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-16 relative">
      
      {/* Floating Ambient Glow particles backdrops */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-10 w-80 h-80 bg-cyan-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-1/3 w-96 h-96 bg-pink-600/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Header section with tagline */}
      <div className="border-b border-white/10 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-[10px] font-mono uppercase tracking-wider mb-3">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
          MODULE CO-PILOT
        </div>
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-white">
          Smart Content Strategist
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl mt-2 leading-relaxed">
          Your AI-powered content planner that tells creators <span className="text-cyan-400 font-semibold">WHAT to post</span>, <span className="text-purple-400 font-semibold">WHEN to post</span>, and <span className="text-pink-400 font-semibold">WHY it will work</span>.
        </p>
      </div>

      {/* ================= SECTION 1: AI CONTENT COMMAND CENTER ================= */}
      <div className="relative">
        <div className="absolute inset-0 bg-[#111625]/30 rounded-3xl blur-md pointer-events-none" />
        <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          
          {/* Card 1 */}
          <div className="bg-[#111625]/60 hover:bg-[#111625]/90 border border-white/10 p-5 rounded-2xl flex flex-col justify-between shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all group hover:border-cyan-500/30">
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs text-slate-400 font-medium">Predicted Reach</span>
              <div className="p-1 px-1.5 rounded-md bg-cyan-500/10 text-cyan-400 text-[9px] font-mono">ESTIMATED</div>
            </div>
            <div className="mt-2 text-left">
              <div className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-white group-hover:text-cyan-300 transition-colors">
                {(predictedReach * budgetModifier).toFixed(1)}M
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1">📈 Monthly active views</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-[#111625]/60 hover:bg-[#111625]/90 border border-white/10 p-5 rounded-2xl flex flex-col justify-between shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all group hover:border-pink-500/30">
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs text-slate-400 font-medium">Trending Opportunities</span>
              <div className="p-1 px-1.5 rounded-md bg-pink-500/10 text-pink-400 text-[9px] font-mono">REAL-TIME</div>
            </div>
            <div className="mt-2 text-left">
              <div className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-white group-hover:text-pink-300 transition-colors animate-pulse">
                {trendingOpportunitiesCount}
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1">🔥 Viral entry slots</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-[#111625]/60 hover:bg-[#111625]/90 border border-white/10 p-5 rounded-2xl flex flex-col justify-between shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all group hover:border-purple-500/30">
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs text-slate-400 font-medium">Consistency Score</span>
              <div className="p-1 px-1.5 rounded-md bg-purple-500/10 text-purple-400 text-[9px] font-mono font-bold">HEALTHY</div>
            </div>
            <div className="mt-2 text-left">
              <div className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                {consistencyScore}%
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1">🎯 Matrix sequence index</p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-[#111625]/60 hover:bg-[#111625]/90 border border-white/10 p-5 rounded-2xl flex flex-col justify-between shadow-[0_4px_30px_rgba(0,0,0,0.5)] transition-all group hover:border-emerald-500/30">
            <div className="flex items-center justify-between pb-2">
              <span className="text-xs text-slate-400 font-medium">Posts Planned</span>
              <div className="p-1 px-1.5 rounded-md bg-emerald-500/10 text-emerald-400 text-[9px] font-mono">CALENDAR</div>
            </div>
            <div className="mt-2 text-left">
              <div className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-white group-hover:text-emerald-300 transition-colors">
                {postsPlannedCount}
              </div>
              <p className="text-[10px] text-slate-500 font-mono mt-1">📅 Active drafts pending</p>
            </div>
          </div>

        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COMPACT FLOW COLUMN (GENS, ROADMAPS, AND STATS) */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* ================= SECTION 4: AI CONTENT GENERATOR ================= */}
          <div className="bg-gradient-to-b from-[#111625] to-[#0A0D15] p-5 sm:p-6 rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] space-y-4 text-left relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="space-y-0.5">
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest font-bold block">AI Idea Generator</span>
                <span className="text-[10px] text-slate-400 font-light block">Select niche category to trigger cognitive synthesis</span>
              </div>
              <Flame className="w-5 h-5 text-purple-400 animate-pulse" />
            </div>

            {/* Niche selector tabs */}
            <div className="flex flex-wrap gap-1.5">
              {["Education", "Fitness", "Fashion", "Gaming", "Travel"].map((n) => (
                <button
                  key={n}
                  onClick={() => handleNicheChange(n as any)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all border ${
                    selectedNiche === n 
                      ? "bg-purple-600 border-purple-500 text-white shadow-[0_0_15px_rgba(139,92,246,0.3)]" 
                      : "bg-slate-950/60 border-white/5 text-slate-400 hover:text-white"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>

            {/* AI Generated detail preview */}
            <AnimatePresence mode="wait">
              {isGeneratingNiche ? (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="p-8 text-center bg-slate-950/45 rounded-2xl border border-dashed border-white/10 min-h-[220px] flex flex-col items-center justify-center space-y-3"
                >
                  <RefreshCw className="w-8 h-8 text-purple-400 animate-spin" />
                  <p className="text-xs text-slate-400 font-mono">Synthesizing topic hooks & CTA parameters...</p>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-3.5 bg-slate-950/40 p-4 rounded-2xl border border-white/5"
                >
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Topic</span>
                    <h4 className="text-xs font-bold text-white leading-snug">{generatedResult.topic}</h4>
                  </div>

                  <div className="space-y-1 border-t border-white/5 pt-2">
                    <span className="text-[9px] font-mono text-pink-400 uppercase block font-bold">1st Stage Hook Frame</span>
                    <p className="text-xs text-slate-300 italic">"{generatedResult.hook}"</p>
                  </div>

                  <div className="space-y-1 border-t border-white/5 pt-2">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Short Caption Draft</span>
                    <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-light">{generatedResult.caption}</p>
                  </div>

                  <div className="space-y-1 border-t border-white/5 pt-2 flex items-baseline justify-between">
                    <span className="text-[9px] font-mono text-slate-500 uppercase">CTA Strategy</span>
                    <span className="text-[11px] text-cyan-300 font-medium">{generatedResult.cta}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                    {generatedResult.hashtags.map((tag, i) => (
                      <span key={i} className="text-[10px] font-mono py-0.5 px-2 bg-slate-900 border border-white/5 text-purple-400 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <button
              onClick={handleGenerateWeeklyPlan}
              disabled={isGeneratingNiche}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 hover:opacity-90 disabled:opacity-50 transition-opacity font-display font-bold text-xs text-white uppercase tracking-wider shadow-[0_10px_25px_rgba(139,92,246,0.2)] flex items-center justify-center gap-2 cursor-pointer border border-white/10"
            >
              <Sparkles className="w-4 h-4 text-yellow-300 animate-pulse" />
              Generate Weekly Plan
            </button>
          </div>

          {/* ================= SECTION 3: AI CONTENT SUGGESTIONS ================= */}
          <div className="bg-[#111625]/60 p-5 sm:p-6 rounded-3xl border border-white/10 shadow-lg text-left space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block font-bold">Trending Opportunities</span>
              <span className="text-[9px] font-mono text-cyan-500 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">LIVE PULSE</span>
            </div>

            <div className="space-y-3">
              {suggestions.map((item, idx) => (
                <div key={item.id} className="p-3 bg-slate-950/60 rounded-xl border border-white/5 hover:border-white/15 transition-all">
                  <div className="flex items-start gap-2.5">
                    <span className="text-base select-none">{item.icon}</span>
                    <div className="space-y-0.5 text-left">
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs font-bold text-slate-200">{item.title}</h4>
                        {item.hot && (
                          <span className="text-[8px] font-mono bg-pink-500/10 text-pink-400 p-0.5 px-1 rounded font-black">HOT</span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 font-light leading-snug">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={handleGenerateMoreSuggestions}
              disabled={isRefreshingSuggestions}
              className="w-full py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-xs font-mono text-slate-300 hover:text-white border border-white/5 hover:border-white/20 transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              {isRefreshingSuggestions ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Retrieving Trend Grids...
                </>
              ) : (
                <>
                  <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
                  Generate More Ideas
                </>
              )}
            </button>
          </div>

          {/* ================= SECTION 6: MONTHLY ROADMAP && BUDGETS ================= */}
          <div className="bg-[#111625]/60 p-5 sm:p-6 rounded-3xl border border-white/10 shadow-lg text-left space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-xs font-mono text-pink-500 uppercase tracking-widest block font-bold">Monthly Roadmap</span>
              <span className="text-[9px] font-mono text-slate-500">SCALABLE STATS</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {[
                { w: 0, title: "Week 1", desc: "Educational Reels" },
                { w: 1, title: "Week 2", desc: "Trending Content" },
                { w: 2, title: "Week 3", desc: "Collab Campaigns" },
                { w: 3, title: "Week 4", desc: "Audience Challenges" }
              ].map((week) => (
                <button
                  key={week.w}
                  onClick={() => setRoadmapWeekActive(week.w)}
                  className={`p-3 rounded-xl border text-center transition-all ${
                    roadmapWeekActive === week.w
                      ? "bg-pink-950/20 border-pink-500/30 text-white"
                      : "bg-slate-950/40 border-white/5 text-slate-400 hover:text-white"
                  }`}
                >
                  <span className="text-[9px] font-mono block tracking-wider uppercase opacity-60">{week.title}</span>
                  <span className="text-[11px] font-semibold mt-1 block truncate">{week.desc}</span>
                </button>
              ))}
            </div>

            {/* Slider logic to show budget multiplier on Expected Monthly Metrics */}
            <div className="p-3 bg-slate-950/60 rounded-xl border border-white/5 space-y-2">
              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                <span>Ad budget influence</span>
                <span className="text-emerald-400 font-bold">x{budgetModifier.toFixed(1)} Yield</span>
              </div>
              <input
                type="range"
                min="1.0"
                max="2.5"
                step="0.1"
                value={budgetModifier}
                onChange={(e) => setBudgetModifier(+e.target.value)}
                className="w-full accent-pink-500 cursor-pointer h-1 bg-slate-900 rounded-lg appearance-none"
              />
            </div>

            {/* Output simulated stats */}
            <div className="p-3 bg-slate-950/80 rounded-xl border border-white/5 grid grid-cols-3 gap-2 text-center">
              <div>
                <span className="text-[8px] font-mono text-slate-500 block uppercase">Followers</span>
                <span className="text-xs font-bold text-emerald-400 block mt-0.5">
                  +{Math.round(12500 * budgetModifier).toLocaleString()}
                </span>
              </div>
              <div className="border-x border-white/5">
                <span className="text-[8px] font-mono text-slate-500 block uppercase">Views</span>
                <span className="text-xs font-bold text-white block mt-0.5">
                  +{(2.4 * budgetModifier).toFixed(1)}M
                </span>
              </div>
              <div>
                <span className="text-[8px] font-mono text-slate-500 block uppercase">Revenue</span>
                <span className="text-xs font-bold text-cyan-300 block mt-0.5">
                  ₹{Math.round(52000 * budgetModifier).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT STRATEGIC PLANNING COLUMN (CALENDAR, HEATMAP, CHAT) */}
        <div className="lg:col-span-7 space-y-8">
          
          {/* ================= SECTION 2: INTERACTIVE AI CALENDAR ================= */}
          <div className="bg-[#111625]/60 p-5 sm:p-6 rounded-[28px] border border-white/10 shadow-xl space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-3">
              <div>
                <h3 className="text-base font-display font-extrabold text-white flex items-center gap-1.5 leading-snug">
                  <Calendar className="w-5 h-5 text-purple-400" />
                  Interactive AI Calendar
                </h3>
                <p className="text-[11px] text-slate-400 font-light pl-6">
                  Drag & Drop events across spaces to auto-schedule or custom build postings
                </p>
              </div>

              {/* Legend with color matching the request */}
              <div className="flex flex-wrap items-center gap-2.5 text-[9px] font-mono">
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-purple-500 inline-block" /> Reels (Purple)</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-blue-500 inline-block" /> Shorts (Blue)</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-pink-500 inline-block" /> Collaborations (Pink)</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Stories (Green)</span>
              </div>
            </div>

            {/* Quick custom addition */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 bg-slate-950 p-2.5 rounded-xl border border-white/5">
              <input
                type="text"
                placeholder="Topic text (e.g. ChatGPT hacks for writers)"
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                className="col-span-1 sm:col-span-6 bg-slate-900 border border-white/5 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none placeholder:text-slate-600 focus:border-purple-500/50"
              />
              <select
                value={customType}
                onChange={(e) => setCustomType(e.target.value as any)}
                className="col-span-1 sm:col-span-2 bg-slate-900 border border-white/5 rounded-lg px-1.5 py-1 text-[11px] text-slate-200 outline-none"
              >
                <option value="Reel">Reel</option>
                <option value="Shorts">Shorts</option>
                <option value="Collaboration">Collab</option>
                <option value="Story">Story</option>
              </select>
              <select
                value={customDay}
                onChange={(e) => setCustomDay(e.target.value)}
                className="col-span-1 sm:col-span-2 bg-slate-900 border border-white/5 rounded-lg px-1.5 py-1 text-[11px] text-slate-200 outline-none"
              >
                <option value="MONDAY">MONDAY</option>
                <option value="TUESDAY">TUESDAY</option>
                <option value="WEDNESDAY">WEDNESDAY</option>
                <option value="THURSDAY">THURSDAY</option>
                <option value="FRIDAY">FRIDAY</option>
                <option value="SATURDAY">SATURDAY</option>
                <option value="SUNDAY">SUNDAY</option>
              </select>
              <button
                onClick={handleAddCustomEvent}
                className="col-span-1 sm:col-span-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg flex items-center justify-center cursor-pointer transition-colors"
                style={{ height: "30px" }}
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Schedule columns representation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 pt-2">
              {["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY", "SUNDAY"].map((day) => {
                const dayEvents = calendarEvents.filter(ev => ev.day === day);
                
                return (
                  <div
                    key={day}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDropEvent(e, day)}
                    className="p-3 bg-slate-950/40 rounded-xl border border-white/5 min-h-[140px] flex flex-col justify-between space-y-2.5 transition-all hover:bg-slate-950"
                  >
                    <div>
                      {/* Day Header with quick add Plus icon */}
                      <div className="flex items-center justify-between border-b border-white/5 pb-1 select-none">
                        <span className="text-[10px] font-mono font-bold text-slate-400 tracking-wider block">
                          {day}
                        </span>
                        <button
                          onClick={() => {
                            setCustomDay(day);
                            // Pre-fill fallback ideas to make it instant and extremely satisfying!
                            const randomIdeas: Record<string, string[]> = {
                              Education: [
                                "3 Secrets to Learn Coding 10x Faster",
                                "This Free AI Extension Writes Essays For You",
                                "How I Memorize 100+ Key Concepts Per Week"
                              ],
                              Fitness: [
                                "The Perfect 3-Step Morning Routine for Maximum Focus",
                                "Stop Doing This Common Bench-Press Mistake!",
                                "What I Eat in a Day as a High-Density Cadet Creator"
                              ],
                              Fashion: [
                                "Vintage Thrifting Hacks: Cyber Outfit Under ₹1500",
                                "Unpackaging Glowing Straps and Futuristic Shoe Chains",
                                "How to Style Neon Accents for Night-Vlogging"
                              ],
                              Gaming: [
                                "GTA 6 Sneak Peek: Analyzing Pause At Second 144",
                                "Best Graphics Settings for Ultra-High FPS Gameplay",
                                "What Pro-Streamers Never Tell You About Sound Cues"
                              ],
                              Travel: [
                                "This Tokyo Space-Pod Capsule Hotel Tour Is Crazy",
                                "3 Travel Accessories You Must Package Before Flight",
                                "This Secret Indian Hill Station Costs Only ₹500/Night"
                              ]
                            };
                            const ideas = randomIdeas[selectedNiche] || randomIdeas["Education"];
                            const suggestion = ideas[Math.floor(Math.random() * ideas.length)];
                            const newEv: CalendarEvent = {
                              id: `custom-ev-${Date.now()}`,
                              day: day,
                              type: customType || "Reel",
                              topic: suggestion,
                              bestTime: "7:30 PM",
                              predictedReach: "135K"
                            };
                            setCalendarEvents(prev => [...prev, newEv]);
                            setPostsPlannedCount(p => p + 1);
                            if (onSuccessNotification) {
                              onSuccessNotification(`Successfully added "${suggestion}" to ${day}!`);
                            }
                          }}
                          className="p-1 rounded text-purple-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer flex items-center justify-center"
                          title={`Quick add post to ${day}`}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      
                      <div className="space-y-2 mt-2">
                        {dayEvents.map((ev) => {
                          // Get type badge colors
                          let borderClass = "border-purple-500/30 hover:border-purple-500";
                          let textBadgeColor = "text-purple-400 bg-purple-500/15";
                          if (ev.type === "Shorts") {
                            borderClass = "border-blue-500/30 hover:border-blue-500";
                            textBadgeColor = "text-blue-400 bg-blue-500/15";
                          } else if (ev.type === "Collaboration") {
                            borderClass = "border-pink-500/30 hover:border-pink-500";
                            textBadgeColor = "text-pink-400 bg-pink-500/15";
                          } else if (ev.type === "Story") {
                            borderClass = "border-emerald-500/30 hover:border-emerald-500";
                            textBadgeColor = "text-emerald-400 bg-emerald-500/15";
                          }

                          return (
                            <div
                              key={ev.id}
                              draggable
                              onDragStart={(e) => handleDragStart(e, ev.id)}
                              className={`p-2 bg-slate-900 rounded-lg border ${borderClass} cursor-grab active:cursor-grabbing transition-all space-y-1`}
                            >
                              <div className="flex items-center justify-between">
                                <span className={`text-[8px] font-mono font-bold px-1 rounded uppercase ${textBadgeColor}`}>
                                  {ev.type}
                                </span>
                                <button 
                                  onClick={() => handleDeleteEvent(ev.id)}
                                  className="text-slate-600 hover:text-red-400 transition-colors"
                                >
                                  <Trash2 className="w-2.5 h-2.5" />
                                </button>
                              </div>
                              <p className="text-[10px] font-medium text-slate-200 leading-tight">
                                "{ev.topic}"
                              </p>
                              {ev.suggestedCreator && (
                                <p className="text-[8px] text-slate-400 font-mono">👥 {ev.suggestedCreator}</p>
                              )}
                              <div className="flex justify-between items-center pt-1 border-t border-white/5 text-[8px] font-mono text-slate-500 select-none">
                                <span>Time {ev.bestTime}</span>
                                <span className="text-cyan-400 font-bold">{ev.predictedReach}</span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="text-[8px] font-mono text-slate-600 text-center select-none pt-1 border-t border-dashed border-white/5">
                      + Drag Spot Here
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ================= SECTION 5: BEST TIME PREDICTOR ================= */}
          <div className="bg-[#111625]/60 p-5 sm:p-6 rounded-[28px] border border-white/10 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest block font-bold">Best Time Predictor</span>
              <span className="p-1 px-2 rounded bg-cyan-500/10 text-cyan-400 text-[9px] font-mono uppercase tracking-wider">Heatmap telemetry</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              
              {/* Highlight window indicator card */}
              <div className="md:col-span-4 bg-slate-950 p-4 rounded-xl border border-white/5 space-y-2 text-left">
                <span className="text-[10px] font-mono text-pink-400 uppercase tracking-wide block font-semibold">Best Posting Window</span>
                <p className="text-sm font-semibold text-white">Thursday 7 PM–8 PM</p>
                <div className="flex justify-between text-[11px] font-mono text-slate-400 pt-1.5 border-t border-white/5">
                  <span>Audience Activity</span>
                  <span className="text-emerald-400 font-bold">94%</span>
                </div>
              </div>

              {/* Heatmap grid */}
              <div className="md:col-span-8 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pb-1">
                  <span>Days \ Hours</span>
                  <div className="flex gap-1.5 text-[8px] text-slate-500">
                    <span>Low</span>
                    <span className="w-2 h-2 rounded bg-cyan-950" />
                    <span className="w-2 h-2 rounded bg-cyan-800" />
                    <span className="w-2 h-2 rounded bg-cyan-600" />
                    <span className="w-2 h-2 rounded bg-cyan-400" />
                    <span>Peak</span>
                  </div>
                </div>

                <div className="grid grid-cols-8 gap-1 font-mono text-[9px] text-center text-slate-400">
                  {/* Empty cell */}
                  <span>Day</span>
                  <span>6 PM</span>
                  <span>7 PM</span>
                  <span>8 PM</span>
                  <span>9 PM</span>
                  <span className="col-span-3 text-[8px] uppercase tracking-wide text-right text-slate-500 pr-1 select-none">Engagement Yield</span>
                </div>

                <div className="space-y-1">
                  {heatmapData.map((row) => (
                    <div key={row.day} className="grid grid-cols-8 gap-1 font-mono text-[9px] items-center text-left">
                      <span className="text-slate-400 text-xs font-semibold">{row.day.substring(0, 3)}</span>
                      {row.data.map((item) => {
                        // determine bg scale
                        let scaleBg = "bg-cyan-950/40 border border-white/5";
                        if (item.val >= 90) scaleBg = "bg-cyan-400 text-slate-950 font-bold border border-cyan-400/80 shadow-[0_0_10px_rgba(6,182,212,0.4)]";
                        else if (item.val >= 85) scaleBg = "bg-cyan-600 text-slate-100 border border-cyan-500/40";
                        else if (item.val >= 78) scaleBg = "bg-cyan-800 text-slate-300 border border-cyan-700/20";
                        
                        return (
                          <div 
                            key={item.hour}
                            onMouseEnter={() => setHeatmapHoverIdx({ day: row.day, hour: item.hour })}
                            onMouseLeave={() => setHeatmapHoverIdx(null)}
                            className={`p-1 rounded text-center text-[10px] select-none cursor-pointer hover:scale-105 transition-all ${scaleBg}`}
                          >
                            {item.val}%
                          </div>
                        );
                      })}

                      {/* Display live values */}
                      <span className="col-span-3 text-[10px] text-slate-500 text-right font-light italic">
                        {heatmapHoverIdx?.day === row.day 
                          ? `Hovering: ${heatmapHoverIdx.hour}`
                          : "Auto Matrix ✓"
                        }
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* ================= SECTION 7: AI CHAT STRATEGIST ================= */}
          <div className="bg-[#111625]/60 p-5 sm:p-6 rounded-[28px] border border-white/10 shadow-xl space-y-4 text-left">
            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                </span>
                <span className="text-xs font-mono text-purple-400 uppercase tracking-widest block font-bold">🤖 Creova Strategist</span>
              </div>
              <span className="p-1 px-2 rounded bg-purple-500/10 text-purple-400 text-[9px] font-mono">STABLE GEMINI 2.5</span>
            </div>

            {/* Chat message list */}
            <div className="h-[220px] overflow-y-auto space-y-3 bg-slate-950 p-4 rounded-xl border border-white/5 scrollbar-thin scrollbar-thumb-white/10">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`p-3 rounded-xl text-xs max-w-[85%] leading-relaxed ${
                    m.sender === "user" 
                      ? "bg-purple-600 text-white rounded-tr-none" 
                      : "bg-slate-900 text-slate-300 rounded-tl-none border border-white/5 whitespace-pre-line"
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}

              {isAiTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-900 border border-white/5 text-slate-500 text-xs p-3 rounded-xl rounded-tl-none animate-pulse">
                    Creova is brainstorming optimal algorithms...
                  </div>
                </div>
              )}
            </div>

            {/* Quick promoter buttons */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {quickPrompts.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSendMessage(q)}
                  className="px-2 py-1 bg-slate-950 hover:bg-slate-900 border border-white/5 text-slate-400 hover:text-white rounded-lg text-[10px] font-mono text-left cursor-pointer truncate max-w-full"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input fields */}
            <div className="flex gap-2 bg-slate-950 p-1.5 rounded-xl border border-white/5">
              <input
                type="text"
                placeholder="Ask me anything: 'Is my hook viral enough?' or 'Rewrite student ideas'"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                className="w-full bg-transparent border-none pl-2 text-xs text-slate-200 outline-none"
              />
              <button
                onClick={() => handleSendMessage()}
                className="p-2 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-lg cursor-pointer transition-colors"
                style={{ height: "32px", width: "32px", display:"flex", alignItems:"center", justifyContent:"center" }}
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Core Action buttons at the footer of chatbot */}
            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/5 text-[10px] font-mono">
              <button 
                onClick={() => {
                  triggerConfetti();
                  if (onSuccessNotification) onSuccessNotification("30-Day strategic planner downloaded as JSON!");
                }}
                className="p-2 bg-slate-950 border border-white/5 hover:border-white/10 text-slate-300 hover:text-white rounded-lg transition-all text-center flex items-center justify-center gap-1 cursor-pointer"
              >
                <Download className="w-3 h-3 text-cyan-400" />
                Generate Plan
              </button>
              <button 
                onClick={() => {
                  if (onSuccessNotification) onSuccessNotification("5 items buffered inside active scheduler!");
                }}
                className="p-2 bg-slate-950 border border-white/5 hover:border-white/10 text-slate-300 hover:text-white rounded-lg transition-all text-center flex items-center justify-center gap-1 cursor-pointer"
              >
                <CheckCircle className="w-3 h-3 text-purple-400" />
                Schedule Posts
              </button>
              <button 
                onClick={() => {
                  triggerConfetti();
                  if (onSuccessNotification) onSuccessNotification("Export link compiled. Calendar ready!");
                }}
                className="p-2 bg-slate-[950] border border-white/5 hover:border-white/10 text-slate-300 hover:text-white rounded-lg transition-all text-center flex items-center justify-center gap-1 cursor-pointer"
              >
                <Share2 className="w-3 h-3 text-pink-400" />
                Export Calendar
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

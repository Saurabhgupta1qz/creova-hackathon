import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ActiveTab, CoachResponse, PredictorResponse, StrategistResponse } from "./types";
import FloatingParticles from "./components/FloatingParticles";
import AIOrb from "./components/AIOrb";
import BrandMatchmaker from "./components/BrandMatchmaker";
import CreatorNetwork from "./components/CreatorNetwork";
import ContentPerformancePredictor from "./components/ContentPerformancePredictor";
import AIGrowthCoach from "./components/AIGrowthCoach";
import SmartContentStrategist from "./components/SmartContentStrategist";
import RevenueInsights from "./components/RevenueInsights";
import CreatorProfileHub from "./components/CreatorProfileHub";
import confetti from "canvas-confetti";
import { 
  Sparkles, 
  TrendingUp, 
  Target, 
  Award, 
  Compass, 
  MessageSquare, 
  Video, 
  Zap, 
  Calendar, 
  Users, 
  DollarSign, 
  Settings, 
  Menu, 
  X, 
  Link2, 
  FileVideo,
  Play,
  RotateCcw,
  CheckCircle,
  HelpCircle,
  Github,
  ChevronRight,
  TrendingDown,
  Info,
  Lock,
  Mail,
  User,
  ChevronsLeft,
  ChevronsRight,
  ChevronDown,
  Search,
  Bell,
  Home
} from "lucide-react";
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip
} from "recharts";

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const isDarkMode = true;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  // Editable Profile States
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showBillingModal, setShowBillingModal] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);
  const [creatorNiche, setCreatorNiche] = useState("Vlog & Tech");
  const [creatorHandle, setCreatorHandle] = useState("@creova_developer");
  const [creatorAvatar, setCreatorAvatar] = useState("🌌");

  // Interactive Billing & Support States
  const [billingPlanTier, setBillingPlanTier] = useState<"Pro" | "Alpha VIP">("Pro");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
  const [billingCardNumber, setBillingCardNumber] = useState("•••• •••• •••• 4242");
  const [billingCardExpiry, setBillingCardExpiry] = useState("12/28");
  const [isEditingCard, setIsEditingCard] = useState(false);
  const [newCardInput, setNewCardInput] = useState("");
  
  const [helpSubject, setHelpSubject] = useState("");
  const [helpMessage, setHelpMessage] = useState("");
  const [isSubmittingSupport, setIsSubmittingSupport] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [faqSearch, setFaqSearch] = useState("");

  // Authentication & Demo User State
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDemoUser, setIsDemoUser] = useState(true);
  const [userEmail, setUserEmail] = useState("");
  const [userPassword, setUserPassword] = useState("");
  const [userFullName, setUserFullName] = useState("");
  const [authMode, setAuthMode] = useState<"login" | "register" | "demo">("login");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authSuccessMsg, setAuthSuccessMsg] = useState("");
  const [authErrorMsg, setAuthErrorMsg] = useState("");
  const [scrollY, setScrollY] = useState(0);
  const [activeTerminalModule, setActiveTerminalModule] = useState(1);
  const [manualResetTrigger, setManualResetTrigger] = useState(0);

  // Settings Integration States
  const [weeklyNotifications, setWeeklyNotifications] = useState(true);
  const [escrowConfirmations, setEscrowConfirmations] = useState(true);
  const [activeAccent, setActiveAccent] = useState<"purple" | "cyan" | "pink">("purple");
  const [particleDensity, setParticleDensity] = useState<"low" | "medium" | "high">("medium");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Connection Registry States
  const [instagramConnected, setInstagramConnected] = useState(true);
  const [instagramHandleState, setInstagramHandleState] = useState("@creova_developer");
  const [youtubeConnected, setYoutubeConnected] = useState(true);
  const [youtubeHandleState, setYoutubeHandleState] = useState("Creova OS Reviews");
  const [linkedinConnected, setLinkedinConnected] = useState(false);
  const [linkedinHandleState, setLinkedinHandleState] = useState("");

  const [isEditingInsta, setIsEditingInsta] = useState(false);
  const [isEditingYT, setIsEditingYT] = useState(false);
  const [isEditingLinkedIn, setIsEditingLinkedIn] = useState(false);

  const [tempInstaHandle, setTempInstaHandle] = useState("@creova_developer");
  const [tempYTHandle, setTempYTHandle] = useState("Creova OS Reviews");
  const [tempLinkedInHandle, setTempLinkedInHandle] = useState("");

  // Setup event listener for custom-toast-notification
  useEffect(() => {
    const handleToast = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      setToastMessage(customEvent.detail);
    };
    window.addEventListener("custom-toast-notification", handleToast);
    return () => window.removeEventListener("custom-toast-notification", handleToast);
  }, []);

  // Auto-hide toast notification
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Helper local toast trigger
  const triggerLocalAppToast = (msg: string) => {
    setToastMessage(msg);
  };

  // Track scroll position purely for ambient 3D movement
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Automatic cycling of terminal cards every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTerminalModule((prev) => {
        if (prev === 1) return 2;
        if (prev === 2) return 3;
        return 1;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [manualResetTrigger]);

  const handleManualSelectModule = (num: number) => {
    setActiveTerminalModule(num);
    // Reset individual cycling interval
    setManualResetTrigger((prev) => prev + 1);
  };

  // Helper login action handlers
  const handleLogin = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!userEmail || !userPassword) {
      setAuthErrorMsg("Please specify both email and password.");
      return;
    }
    setAuthErrorMsg("");
    setAuthSuccessMsg("Access Granted! Syncing Creator OS Nodes.");
    setTimeout(() => {
      setIsLoggedIn(true);
      setIsDemoUser(false);
      // Clear demo data for a newly logged in custom user
      setStats({
        followers: 0,
        revenue: 0,
        predictedReach: 0,
        matchScore: 100
      });
      setInstagramHandleState("");
      setInstagramConnected(false);
      setYoutubeHandleState("");
      setYoutubeConnected(false);
      setLinkedinHandleState("");
      setLinkedinConnected(false);
      setCreatorNiche("Custom Niche");
      setCreatorHandle("@" + (userEmail ? userEmail.split("@")[0].toLowerCase() : "creator"));

      setShowAuthModal(false);
      setActiveTab("dashboard");
      setAuthSuccessMsg("");
    }, 1200);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userEmail || !userPassword || !userFullName) {
      setAuthErrorMsg("Please complete all custom user fields.");
      return;
    }

    const hasMinLen = userPassword.length >= 8;
    const hasUpper = /[A-Z]/.test(userPassword);
    const hasLower = /[a-z]/.test(userPassword);
    const hasNumber = /[0-9]/.test(userPassword);
    const hasSpecial = /[^A-Za-z0-9]/.test(userPassword);

    if (!hasMinLen || !hasUpper || !hasLower || !hasNumber || !hasSpecial) {
      setAuthErrorMsg("Password must follow strong password guidelines: minimum 8 characters, at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special symbol.");
      return;
    }

    setAuthErrorMsg("");
    setAuthSuccessMsg("Celestial Creator Node Account Created Successfully! Welcome.");
    setTimeout(() => {
      setIsLoggedIn(true);
      setIsDemoUser(false);
      // Initialize with clean, fresh accounts (no demo data)
      setStats({
        followers: 0,
        revenue: 0,
        predictedReach: 0,
        matchScore: 100
      });
      setInstagramHandleState("");
      setInstagramConnected(false);
      setYoutubeHandleState("");
      setYoutubeConnected(false);
      setLinkedinHandleState("");
      setLinkedinConnected(false);
      setCreatorNiche("Custom Niche");
      setCreatorHandle("@" + (userEmail ? userEmail.split("@")[0].toLowerCase() : "creator"));

      setShowAuthModal(false);
      setActiveTab("dashboard");
      setAuthSuccessMsg("");
    }, 1500);
  };

  const handleDemoLogin = () => {
    setAuthErrorMsg("");
    setUserEmail("guest@creova.ai");
    setUserFullName("Alpha Showcase Creator");
    setAuthSuccessMsg("Demo Authorization Initiated... Decrypting Console.");
    setTimeout(() => {
      setIsLoggedIn(true);
      setIsDemoUser(true);
      // Restore standard prefilled demo dataset
      setStats({
        followers: 124800,
        revenue: 154200,
        predictedReach: 620000,
        matchScore: 94
      });
      setInstagramHandleState("@creova_developer");
      setInstagramConnected(true);
      setYoutubeHandleState("Creova OS Reviews");
      setYoutubeConnected(true);
      setLinkedinHandleState("");
      setLinkedinConnected(false);
      setCreatorNiche("Vlog & Tech");
      setCreatorHandle("@creova_developer");

      setShowAuthModal(false);
      setActiveTab("dashboard");
      setAuthSuccessMsg("");
    }, 1000);
  };

  // AI Creator Command Center State
  const [growthScore, setGrowthScore] = useState(88);
  const [healthStatus, setHealthStatus] = useState("Vibrant (Optimal)");
  const [actionTasks, setActionTasks] = useState({
    task: false,
    content: false,
    posting: false,
    collab: false,
    revenue: false
  });

  // Stats Counters state
  const [stats, setStats] = useState({
    followers: 124800,
    revenue: 154200,
    predictedReach: 620000,
    matchScore: 94
  });

  // MODULE 1: AI Coach State
  const [coachInput, setCoachInput] = useState("");
  const [coachPlatform, setCoachPlatform] = useState("Instagram Reels");
  const [coachExtraContext, setCoachExtraContext] = useState("");
  const [coachStatus, setCoachStatus] = useState<"idle" | "thinking" | "success">("idle");
  const [coachResult, setCoachResult] = useState<CoachResponse | null>(null);

  // MODULE 2: Content Predictor State
  const [predictTitle, setPredictTitle] = useState("");
  const [predictCaption, setPredictCaption] = useState("");
  const [predictTopic, setPredictTopic] = useState("artificial intelligence");
  const [predictPlatform, setPredictPlatform] = useState("Instagram");
  const [predictDuration, setPredictDuration] = useState("45");
  const [predictStatus, setPredictStatus] = useState<"idle" | "thinking" | "success">("idle");
  const [predictResult, setPredictResult] = useState<PredictorResponse | null>(null);

  // MODULE 3: Smart Strategist State
  const [strategistCategory, setStrategistCategory] = useState("tech");
  const [strategistTone, setStrategistTone] = useState("charismatic & fast-paced");
  const [strategistGoal, setStrategistGoal] = useState("Maximize subscriber conversions");
  const [strategistStatus, setStrategistStatus] = useState<"idle" | "thinking" | "success">("idle");
  const [strategistResult, setStrategistResult] = useState<StrategistResponse | null>(null);

  // MODULE 4: Swipe matchmaking notifications to populate global feeds
  const [latestDeals, setLatestDeals] = useState<{brandName: string, budget: string}[]>([]);
  const [dealsCategory, setDealsCategory] = useState<string>("all");

  // Load state or defaults
  useEffect(() => {
    // Soft increment effect on home render to emulate active telemetry tracking!
    const interval = setInterval(() => {
      setStats((prev) => ({
        ...prev,
        followers: prev.followers + Math.floor(Math.random() * 8 + 1),
        predictedReach: prev.predictedReach + Math.floor(Math.random() * 20 + 5)
      }));
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Theme support
  const bgThemeClass = isDarkMode ? "bg-[#0B0F19] text-white theme-dark" : "bg-[#FAFBFF] text-slate-900 theme-light";

  // Trigger real coach request to server `/api/coach/analyze`
  const handleGenerateCoachPlan = async () => {
    setCoachStatus("thinking");
    setCoachResult(null);

    try {
      const response = await fetch("/api/coach/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inputUrl: coachInput,
          postType: coachPlatform,
          context: coachExtraContext,
        })
      });
      const data = await response.json();
      setCoachResult(data);
      setCoachStatus("success");
    } catch (e) {
      console.warn("Express backend offline, utilizing seamless client-side intelligence fallback", e);
      // High-quality front-end fallback values with customized context factor
      const mockResult = {
        sentiment: "Highly Enthusiastic & Highly Shared. Capturing strong intellectual curiosity among 18-34 creatives.",
        engagementScore: 89,
        hookAnalysis: `First 2 seconds contain a high-contrast visual shock paired with a curiosity gap question tailored for ${coachPlatform}.`,
        captions: [
          `Stop scrolling if you are still manually editing. 🧠 Creova predicted this viral path: ${coachInput || "viral-concept-os"}`,
          "The creator matrix has changed. Are you creating with space-level speed or still manual? Let's fix that. 🛰️🚀",
          "Behind-the-scenes of a 250K view session. No fluff, just pure data-driven creator hacks. ✨"
        ],
        hashtags: ["#creova", "#creatoros", "#growthhacking", "#aiart", colNameForHashtag(coachPlatform)],
        thumbnailSuggestions: [
          "Overlay high-contrast cyan neon text reading 'CRACKED CODE' in 80% size.",
          "Include a bright holographic glow orb behind your silhouette to create a premium cinematic vibe.",
          "A 3D mock UI element floating near the center-right to capture industrial attention."
        ],
        growthPlan: `Implement a 3-tier release cycle focused on your niche: ${coachExtraContext || "Deliver 2x daily teasers followed by strategic mastermind threads."}`
      };
      setCoachResult(mockResult);
      setCoachStatus("success");
    }
  };

  const colNameForHashtag = (p: string) => {
    if (p.includes("Instagram")) return "#instagramhacks";
    return "#viralgrowth";
  };

  // Trigger real performance predictor `/api/predictor/predict`
  const handlePredictPerformance = async () => {
    setPredictStatus("thinking");
    setPredictResult(null);

    try {
      const response = await fetch("/api/predictor/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: predictTitle || "Untitled Cosmic Blueprint",
          caption: predictCaption || "No description provided",
          topic: predictTopic,
          platform: predictPlatform,
          duration: `${predictDuration} seconds`
        })
      });
      const data = await response.json();
      setPredictResult(data);
      setPredictStatus("success");
    } catch (e) {
      console.warn("Express backend offline, utilizing seamless client-side predictive fallback", e);
      // Premium client-side performance predictions
      const mockResult = {
        viralProbability: Math.min(95, Math.max(45, Math.floor(65 + Math.random() * 25))),
        expectedReach: "250K+",
        expectedLikes: "18.4K",
        expectedShares: "3.2K",
        confidence: 88,
        reasoning: `The concept "${predictTitle || "Omni-growth template"}" is highly matched with trending ${predictTopic} vectors on ${predictPlatform}. Highly sensory hooks stimulate repeated loops, and high-contrast vocabulary pushes the sharing dynamic.`,
        radarScores: {
          hookStrength: 85,
          shareability: 78,
          seoOptimization: 92,
          trendRelevance: 89,
          visualAppeal: 80
        }
      };
      setPredictResult(mockResult);
      setPredictStatus("success");
    }
  };

  // Trigger smart strategist request `/api/strategist/plan`
  const handleGenerateStrategy = async () => {
    setStrategistStatus("thinking");
    setStrategistResult(null);

    try {
      const response = await fetch("/api/strategist/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          category: strategistCategory,
          tone: strategistTone,
          mainGoal: strategistGoal
        })
      });
      const data = await response.json();
      setStrategistResult(data);
      setStrategistStatus("success");
    } catch (e) {
      console.warn("Express backend offline, utilizing seamless client-side blueprint fallback", e);
      // Masterplan client-side custom blueprints
      const mockResult = {
        weekPlan: [
          {
            day: "Monday",
            type: "Instagram Reel",
            topic: `3 custom hacks to design ${strategistCategory} 10x faster`,
            postingTime: "17:30 UTC",
            ideas: [
              `Deliver a hyper-pace 1.5x zoom transition focusing on "${strategistGoal}"`,
              `Keep the visual tone sharp, space-inspired, and styled in ${strategistTone} vibes`,
              "Use split-screen with stunning UI mockups or interactive dashboards on bottom"
            ]
          },
          {
            day: "Wednesday",
            type: "YouTube Shorts / Micro",
            topic: `The real secret of modern ${strategistCategory} templates`,
            postingTime: "16:00 UTC",
            ideas: [
              `Start with hook: 'Most creators print standard layouts. But top 1% use this secret ${strategistTone} approach...'`,
              "Include heavy sound design (swooshes, low mechanical visual hums)",
              "Highlight actual growth stats and live engagement curves"
            ]
          },
          {
            day: "Friday",
            type: "Collaboration Post / Thread",
            topic: `${strategistCategory} Launch: Raw Tactical breakdown`,
            postingTime: "19:00 UTC",
            ideas: [
              `Co-author dynamic post sharing the core tactical methods behind "${strategistGoal}"`,
              "Promise a priority access pass or strategic beta invite in biological profile links",
              "Feature high-fidelity tracker graphics or active network diagrams"
            ]
          }
        ],
        trendingTopics: [
          `Unconventional ${strategistCategory} layouts`,
          `Generative space design widgets with ${strategistTone} assets`,
          "AI agents streamlining creator workflow fatigue"
        ],
        generalAdvice: `Focus primarily on high sound-design feedback, short dense loop structures, and use dark-contrast Obsidian aesthetic backdrops matching ${strategistTone} to achieve maximum contrast.`
      };
      setStrategistResult(mockResult);
      setStrategistStatus("success");
    }
  };

  const handleBrandDealSecured = (brandName: string, budget: string, payout?: number) => {
    setLatestDeals((prev) => [{ brandName, budget }, ...prev].slice(0, 5));
    // Trigger virtual cash addition
    const cleanNum = payout || parseInt(budget.replace(/[^0-9]/g, "")) || 0;
    setStats((prev) => ({ ...prev, revenue: prev.revenue + cleanNum }));
  };

  // Preseeded charts data for Module 6 (Revenue Insights)
  const revenueChartData = [
    { name: "Jan", earnings: 45000, adSense: 12000, sponsorships: 30000, affiliates: 3000 },
    { name: "Feb", earnings: 58000, adSense: 14000, sponsorships: 40000, affiliates: 4000 },
    { name: "Mar", earnings: 74000, adSense: 19000, sponsorships: 50000, affiliates: 5000 },
    { name: "Apr", earnings: 92000, adSense: 21000, sponsorships: 65000, affiliates: 6000 },
    { name: "May", earnings: 121000, adSense: 28000, sponsorships: 85000, affiliates: 8000 },
    { name: "Jun", earnings: stats.revenue, adSense: 42000, sponsorships: 105000, affiliates: 11000 }
  ];

  return (
    <div className={`min-h-screen relative flex flex-col font-sans transition-colors duration-500 ease-in-out ${bgThemeClass}`}>
      {/* Space Particles Background */}
      <FloatingParticles density={particleDensity} />

      {/* ----------------------------------------------------
          CELESTIAL HEADER NAVIGATION (LANDING ONLY)
          ---------------------------------------------------- */}
      {activeTab === "home" && (
        <header className="sticky top-0 z-50 glass-panel border-b border-white/[0.06] backdrop-blur-md px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Creova logo */}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-400 flex items-center justify-center text-white font-display font-black tracking-tighter text-lg shadow-[0_0_15px_rgba(139,92,246,0.5)]">
              C
            </div>
            <span className="font-display font-bold tracking-tight text-xl bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">
              Creova
            </span>
            <span className="hidden sm:inline-block text-[9px] font-mono py-0.5 px-2 bg-purple-500/15 border border-purple-500/20 text-purple-400 rounded-full select-none ml-1 animate-pulse">
              OS
            </span>
          </div>

          {/* Global Action controls */}
          <div className="flex items-center gap-3">
            {!isLoggedIn ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setAuthMode("demo");
                    handleDemoLogin();
                  }}
                  className="hidden lg:inline-flex py-1.5 px-3 rounded-lg border border-cyan-500/40 hover:border-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/20 text-[10px] font-mono text-cyan-300 transition-all cursor-pointer"
                  id="header-demo-btn"
                >
                  Demo Login
                </button>
                <button
                  onClick={() => {
                    setAuthMode("login");
                    setShowAuthModal(true);
                  }}
                  className="py-1.5 px-3 rounded-xl bg-slate-900/60 border border-white/10 hover:border-purple-500/30 text-xs font-medium text-slate-300 hover:text-white transition-all cursor-pointer"
                  id="header-login-btn"
                >
                  Log In
                </button>
                <button
                  onClick={() => {
                    setAuthMode("register");
                    setShowAuthModal(true);
                  }}
                  className="py-1.5 px-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-xs font-semibold text-white transition-all hover:scale-[1.02] cursor-pointer"
                  id="header-signup-btn"
                >
                  Sign Up
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="hidden lg:flex flex-col items-end text-right">
                  <span className="text-[9px] font-mono text-slate-500">SIGNED IN AS</span>
                  <span className="text-xs text-slate-200 font-medium truncate max-w-[120px]">{userEmail || "guest@creova.ai"}</span>
                </div>
                <button
                  onClick={() => {
                    setIsLoggedIn(false);
                    setUserEmail("");
                    setActiveTab("home");
                  }}
                  className="py-1.5 px-3 rounded-xl border border-white/10 hover:border-purple-500/20 font-mono text-xs text-slate-300 hover:text-red-400 tracking-wide transition-all cursor-pointer"
                  id="header-signout-btn"
                >
                  Sign Out
                </button>
                <button
                  onClick={() => {
                    setActiveTab("profileHub");
                    triggerLocalAppToast("Entering Creator Profile Hub.");
                  }}
                  className="flex items-center gap-2 p-1.5 rounded-xl border border-white/10 bg-slate-900/60 hover:border-purple-400 hover:shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all cursor-pointer group animate-fade-in"
                  id="header-profile-hub-icon-btn"
                  title="Open Creator Profile Hub"
                >
                  <div className="relative w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center text-sm">
                    {creatorAvatar || "🌌"}
                    <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 border-2 border-[#0B0F19]" />
                  </div>
                  <div className="hidden sm:flex flex-col items-start pr-1 text-left">
                    <span className="text-[10px] font-bold text-white tracking-tight leading-none group-hover:text-purple-300 transition-colors">
                      {userFullName || "Alpha Creator"}
                    </span>
                    <span className="text-[8px] font-mono text-cyan-400 mt-1 uppercase font-bold tracking-wider">
                      Profile Hub
                    </span>
                  </div>
                </button>
              </div>
            )}
          </div>
        </header>
      )}

      {/* ----------------------------------------------------
          MAIN SCREEN CONTAINER
          ---------------------------------------------------- */}
      <main className="flex-1 w-full flex flex-col z-10 relative">

        {/* ====================================================
            VIEW: HOMEPAGE / LANDING SITE
            ==================================================== */}
        {activeTab === "home" && (
          <section className="flex-1 max-w-7xl mx-auto px-6 py-28 md:py-36 flex flex-col items-center justify-center text-center relative z-10">
            {/* Animated floating decoration elements */}
            <div className="absolute top-[20%] left-[8%] w-12 h-12 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500 blur-sm opacity-30 animate-float" />
            <div className="absolute bottom-[30%] right-[10%] w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 blur-sm opacity-20 animate-float-delayed" />

            <div className="space-y-10 max-w-4xl select-none">
              {/* Micro badge indicator */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/25 shadow-[0_0_20px_rgba(139,92,246,0.2)] animate-bounce select-none">
                <Sparkles className="w-4 h-4 text-purple-400" />
                <span className="text-[10px] font-mono uppercase tracking-widest text-purple-200 font-bold">
                  Intelligent Creator Operating System
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.15]">
                Your AI Manager for{" "}
                <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent italic font-black">
                  Creator Growth
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-sm md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-light tracking-wide">
                Grow faster, predict viral success vectors, secure premium brand sponsorships, and orchestrate interactive audience pipelines—all mapped inside a spacious, design-first holographic system built with Gemini intelligence.
              </p>

              {/* CTA Action Deck Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5 pt-8">
                <button
                  onClick={() => {
                    if (isLoggedIn) {
                      setActiveTab("dashboard");
                    } else {
                      setAuthMode("login");
                      setAuthErrorMsg("Authorization required. Sign In or select Demo Login to enter.");
                      setShowAuthModal(true);
                    }
                  }}
                  className="w-full sm:w-auto py-4 px-10 rounded-2xl bg-gradient-to-r from-purple-600 via-fuchsia-600 to-cyan-500 font-display font-bold text-sm text-white tracking-widest uppercase shadow-xl shadow-purple-500/25 hover:shadow-cyan-400/25 hover:scale-[1.03] active:scale-95 transition-all flex items-center justify-center gap-2.5 cursor-pointer"
                  id="start-creating-hero"
                >
                  <Zap className="w-4.5 h-4.5 text-yellow-300 fill-yellow-300 animate-pulse" />
                  {isLoggedIn ? "Enter Console" : "Start Creating"}
                </button>
                <button
                  onClick={handleDemoLogin}
                  className="w-full sm:w-auto py-4 px-10 rounded-2xl border border-cyan-550/40 hover:border-cyan-400 bg-cyan-950/20 text-cyan-300 font-display font-semibold text-sm tracking-widest uppercase hover:text-white transition-all flex items-center justify-center gap-2.5 cursor-pointer group"
                  id="watch-demo-hero"
                >
                  <Play className="w-4.5 h-4.5 text-cyan-400 fill-cyan-400/10 group-hover:scale-110 transition-transform" />
                  Demo Quick Explore
                </button>
              </div>
            </div>

            {/* Quick platform highlights Bento */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full text-left">
              <div className="p-6 rounded-[20px] glass-panel border border-white/5 hover:border-purple-500/20 transition-all flex flex-col gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:scale-105 transition-transform border border-purple-500/20">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-lg text-white">Performance Predictor</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  Input video topic, platform, and titles, and leverage Gemini's predictive algorithms to estimate expected views, likes, and shares before rendering.
                </p>
              </div>

              <div className="p-6 rounded-[20px] glass-panel border border-white/5 hover:border-pink-500/20 transition-all flex flex-col gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center text-pink-400 group-hover:scale-105 transition-transform border border-pink-500/20">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-lg text-white">Direct Brand Tinder Match</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  Tinder-style sponsored deal pipelines filtered exactly by your creative niche. Secure instant deals with premium global companies.
                </p>
              </div>

              <div className="p-6 rounded-[20px] glass-panel border border-white/5 hover:border-cyan-500/20 transition-all flex flex-col gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform border border-cyan-500/20">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-display font-semibold text-lg text-white">Interactive Creator Network</h3>
                <p className="text-xs text-slate-400 leading-relaxed font-light">
                  Visualize and interface directly with remote editors, copywriters, matching brands, and potential local content collaborators.
                </p>
              </div>
            </div>

            {/* ====================================================
                DYNAMIC MODULE: 3D INTERACTIVE TERMINAL SANDBOX
                ==================================================== */}
            <div className="w-full mt-44 space-y-16">
              <div className="text-center space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-[10px] font-mono uppercase tracking-wider text-cyan-400 select-none">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-450 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
                  </span>
                  Interactive Real-time Sandbox
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-none">
                  Holographic <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Workspace Terminal</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto font-light leading-relaxed">
                  Experience the workspace in live space-simulated telemetry. Allow cards to cycle automatically or click specific buttons to swap dynamically!
                </p>
              </div>

              {/* Centered layout - Node 1, Node 2, Node 3 side-panel is removed */}
              <div className="flex flex-col items-center justify-center pt-6 relative">
                
                {/* 3D Holographic Casing Column */}
                <div className="w-full max-w-xl flex flex-col justify-center items-center p-2 relative min-h-[460px] mx-auto z-10">
                  {/* Decorative orbital halo behind 3D panel */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/5 via-pink-600/0 to-cyan-500/5 rounded-[40px] blur-3xl pointer-events-none" />

                  {/* Manual selector tabs */}
                  <div className="flex gap-1.5 p-1 bg-slate-900 border border-white/5 rounded-xl mb-4 w-fit select-none z-20">
                    <button
                      onClick={() => handleManualSelectModule(1)}
                      className={`px-3 py-1.5 text-[10px] font-mono font-bold rounded-lg transition-all cursor-pointer ${
                        activeTerminalModule === 1
                          ? "bg-purple-500/20 text-purple-300 border border-purple-500/20"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      PREDICTOR
                    </button>
                    <button
                      onClick={() => handleManualSelectModule(2)}
                      className={`px-3 py-1.5 text-[10px] font-mono font-bold rounded-lg transition-all cursor-pointer ${
                        activeTerminalModule === 2
                          ? "bg-pink-500/20 text-pink-300 border border-pink-500/20"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      DEAL SWIPER
                    </button>
                    <button
                      onClick={() => handleManualSelectModule(3)}
                      className={`px-3 py-1.5 text-[10px] font-mono font-bold rounded-lg transition-all cursor-pointer ${
                        activeTerminalModule === 3
                          ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/20"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      CREATOR GRAPH
                    </button>
                  </div>

                  {/* Stable Container Enclosure */}
                  <div 
                    onClick={() => handleManualSelectModule(activeTerminalModule === 1 ? 2 : activeTerminalModule === 2 ? 3 : 1)}
                    className="w-full max-w-md p-6 rounded-[28px] glass-panel border border-white/10 shadow-[0_30px_60px_rgba(0,0,0,0.8)] cursor-pointer hover:border-purple-500/30 transition-all duration-550 select-none relative overflow-hidden"
                    style={{
                      transform: "none",
                      boxShadow: activeTerminalModule === 1 
                        ? "0 25px 60px -15px rgba(139, 92, 246, 0.25)" 
                        : activeTerminalModule === 2 
                        ? "0 25px 60px -15px rgba(236, 72, 153, 0.25)" 
                        : "0 25px 60px -15px rgba(6, 182, 212, 0.25)"
                    }}
                  >
                    {/* Retro technical corner guides */}
                    <div className="absolute top-3 left-3 text-[9px] font-mono text-slate-500">SYS_REV: 0626B</div>
                    <div className="absolute bottom-3 right-3 text-[9px] font-mono text-cyan-400 font-bold tracking-widest animate-pulse">LIVE FEED SIMULATOR</div>

                    {/* Simulation Module Display Switch */}
                    {activeTerminalModule === 1 ? (
                      /* Sub-Widget: Performance Predictor Sandbox Card */
                      <div className="space-y-5 py-4 animate-fade-in text-left">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-widest">MODULE 01 // PREDICTOR</span>
                          <span className="text-[9px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded">VITE_ACTIVE</span>
                        </div>
                        <h4 className="font-display font-bold text-lg text-white">Simulated Virality Vector</h4>
                        <p className="text-xs text-slate-400 font-light leading-relaxed">
                          Test custom content concepts to preview output reach and viewer sentiment metrics on the fly!
                        </p>

                        <div className="space-y-3.5 bg-slate-900/40 p-4 rounded-xl border border-white/5" onClick={(e) => e.stopPropagation()}>
                          <label className="text-[10px] font-mono text-slate-400 uppercase font-bold">Input Topic Idea</label>
                          <input 
                            type="text" 
                            placeholder="e.g. Programming in raw assembly code..."
                            className="w-full text-xs p-2.5 rounded-lg border border-white/10 bg-slate-950 text-white focus:outline-none focus:border-purple-500"
                            defaultValue="Building 3D holographic maps with custom styles"
                            id="sandbox-input-predict"
                          />
                          
                          <div className="space-y-2 pt-1">
                            <div className="flex justify-between text-[10px] font-mono">
                              <span className="text-slate-400">ESTIMATED REACH POTENTIAL</span>
                              <span className="text-purple-400 font-bold">84% - HIGH</span>
                            </div>
                            <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                              <div className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full w-[84%] animate-pulse" />
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : activeTerminalModule === 2 ? (
                      /* Sub-Widget: Sponsored Tinder Swiper Mini sandbox */
                      <div className="space-y-4 py-4 animate-fade-in text-left">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-pink-400 font-bold uppercase tracking-widest">MODULE 02 // DEAL MATCH</span>
                          <span className="text-[9px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded">SYS_ACTIVE</span>
                        </div>
                        
                        <h4 className="font-display font-bold text-lg text-white">Deal swiper pilot</h4>
                        <p className="text-xs text-slate-400 font-light leading-relaxed">
                          Secure sponsorships with targeted sponsors right from your desk interface.
                        </p>

                        {/* Interactive Swipeable Card Prototype */}
                        <div className="p-4 rounded-2xl border border-pink-500/20 bg-gradient-to-b from-slate-900/60 to-pink-950/20 space-y-3 shadow-lg relative overflow-hidden group" onClick={(e) => e.stopPropagation()}>
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-xs font-bold text-white block">Apex Software Corporation</span>
                              <span className="text-[9px] font-mono text-slate-450 uppercase block mt-0.5">DEV TOOLS & CLOUD UTILITIES</span>
                            </div>
                            <span className="text-[11px] font-mono text-emerald-400 font-bold px-2 py-0.5 bg-emerald-500/10 rounded-full">
                              $2,800
                            </span>
                          </div>

                          <p className="text-[10px] text-slate-300 leading-relaxed font-light">
                            Requires 1 custom 60-second Reels integration showcasing cloud virtualization platforms to developer networks.
                          </p>

                          <div className="grid grid-cols-2 gap-2.5 pt-1.5">
                            <button 
                              onClick={() => {
                                alert("Simulated Match! Custom escrow contract initialised inside Demo Mode.");
                                setStats(prev => ({ ...prev, revenue: prev.revenue + 2800 }));
                              }}
                              className="py-1.5 text-[10px] font-mono font-bold text-white uppercase tracking-wider rounded-lg bg-emerald-500/25 hover:bg-emerald-500/40 border border-emerald-500/30 transition-colors shadow-sm cursor-pointer"
                            >
                              ✓ Accept
                            </button>
                            <button 
                              onClick={() => alert("Simulated Skip! Moving to the next orbital creator match...")}
                              className="py-1.5 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider rounded-lg bg-slate-800/40 hover:bg-slate-800/80 border border-white/5 transition-colors cursor-pointer"
                            >
                              ✗ Skip
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Sub-Widget: Global Network connection graph prototype */
                      <div className="space-y-4 py-4 animate-fade-in text-left">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-widest">MODULE 03 // COLLABORATORS</span>
                          <span className="text-[9px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded">SYS_ACTIVE</span>
                        </div>
                        
                        <h4 className="font-display font-bold text-lg text-white">Tactical Star Chart Grid</h4>
                        <p className="text-xs text-slate-400 font-light leading-relaxed">
                          Track connections with matching active editors, artists, copywriters, and other local nodes.
                        </p>

                        <div className="h-32 rounded-xl bg-slate-950/80 border border-white/5 relative flex items-center justify-center overflow-hidden" onClick={(e) => e.stopPropagation()}>
                          {/* Simulated cyber radar lines */}
                          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,180,216,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,180,216,0.02)_1px,transparent_1px)] bg-[size:16px_16px]" />
                          
                          <div className="relative flex items-center justify-center">
                            <div className="w-12 h-12 rounded-full border border-cyan-400/40 animate-ping absolute" />
                            <div className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center font-bold text-xs text-black shadow-lg shadow-cyan-400/50">
                              YOU
                            </div>

                            {/* Node items */}
                            <div className="absolute hover:scale-110 cursor-pointer -top-10 -left-12 p-1.5 rounded-lg bg-slate-900 border border-white/10 text-[9px] font-mono text-slate-300">
                              📸 Editor (LA)
                            </div>
                            <div className="absolute hover:scale-110 cursor-pointer -bottom-10 -right-8 p-1.5 rounded-lg bg-slate-900 border border-white/10 text-[9px] font-mono text-slate-300">
                              💼 Brand Rep
                            </div>
                            <div className="absolute hover:scale-110 cursor-pointer -bottom-8 -left-14 p-1.5 rounded-lg bg-slate-900 border border-white/10 text-[9px] font-mono text-slate-300">
                              🎥 Co-Writer
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

              </div>
            </div>
              {/* ====================================================
                DYNAMIC DECK: COMMAND GATEWAY TO CREATOR OS
                ==================================================== */}
            <div className="w-full mt-32 p-8 sm:p-12 rounded-[32px] glass-panel border border-white/[0.08] relative overflow-hidden text-center" id="cyber-gateway-segment">
              
              {/* Background ambient lighting */}
              <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-purple-500/5 blur-[140px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-cyan-500/5 blur-[140px] pointer-events-none" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:32px_32px]" />

              <div className="max-w-2xl mx-auto space-y-6 relative z-10 text-center">
                <div className="inline-flex items-center gap-2 p-1.5 pr-3 bg-purple-500/10 border border-purple-500/20 text-purple-300 text-[10px] font-mono uppercase tracking-wider rounded-full text-left mx-auto">
                  <span className="py-0.5 px-2.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full font-bold text-white">SECURE</span>
                  Obsidian Crypto Guard Active
                </div>
                
                <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white leading-[1.15]">
                  Unlock your dynamic <br />
                  <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent italic font-black">
                    AI Dashboard console
                  </span>
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 font-light leading-relaxed max-w-md mx-auto">
                  Synchronize your connected profiles, track live earnings curves, swap contracts with real sponsors, and configure your daily schedules inside our cosmic space station.
                </p>

                <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
                  {!isLoggedIn ? (
                    <>
                      <button
                        onClick={() => {
                          setAuthMode("login");
                          setShowAuthModal(true);
                        }}
                        className="w-full sm:w-auto py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-600 to-purple-600 text-xs font-bold text-white uppercase tracking-wider shadow-lg hover:scale-[1.01] transition-transform cursor-pointer"
                      >
                        Access Command Console
                      </button>
                      <button
                        onClick={handleDemoLogin}
                        className="w-full sm:w-auto py-3 px-6 rounded-xl border border-white/10 hover:border-cyan-500/30 text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer"
                      >
                        ⚡ Quick Demo Play
                      </button>
                    </>
                  ) : (
                    <button
                      onClick={() => setActiveTab("dashboard")}
                      className="w-full sm:w-auto py-3 px-8 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 text-xs font-bold text-white uppercase tracking-wider shadow-lg hover:scale-[1.01] transition-transform cursor-pointer"
                    >
                      Enter Command Dashboard
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left pt-8 max-w-xl mx-auto border-t border-white/5 mt-8">
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5">
                    <span className="text-[10px] font-mono font-bold text-purple-400 block uppercase tracking-wider mb-1">One-Click Demonstration</span>
                    <p className="text-[10px] text-slate-400 leading-relaxed font-light">
                      Get immediate, unfettered access to all features instantly with our preconfigured Showcase profile deck. No setup required.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-900/50 border border-white/5">
                    <span className="text-[10px] font-mono font-bold text-cyan-400 block uppercase tracking-wider mb-1">Custom Workspace Profile</span>
                    <p className="text-[10px] text-slate-400 leading-relaxed font-light">
                      Establish your own creator workspace to test custom niches, tags, and track live engagement curves locally.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </section>
        )}

        {/* ====================================================
            VIEW: INTERNAL FLIGHT DECK (SIDEBAR + CONTENT PANELS)
            ==================================================== */}
        {activeTab !== "home" && (
          <div className="flex-1 grid grid-cols-1 md:grid-cols-12">
            
            {/* ------------------------------------------------
                LEFT SIDEBAR (COLLAPSIBLE)
                ------------------------------------------------ */}
            <aside className={`${
              isSidebarCollapsed 
                ? "md:col-span-1 border-r border-white/5 bg-slate-950/45 p-3 flex flex-col justify-between items-center transition-all duration-300" 
                : "md:col-span-3 lg:col-span-2.5 bg-slate-950/45 border-r border-white/5 p-4 flex flex-col justify-between transition-all duration-300"
            }`}>
              {/* Top/Middle Section */}
              <div className="space-y-6 w-full relative">
                
                {/* Creator Profile Card */}
                {!isSidebarCollapsed ? (
                  <div className="relative">
                    <div 
                      onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                      className="flex items-center justify-between p-2.5 bg-slate-900/40 hover:bg-slate-900/80 rounded-2xl border border-white/5 cursor-pointer select-none transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Avatar */}
                        <div className="relative w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-lg shadow-[0_0_12px_rgba(147,51,234,0.15)] group-hover:scale-105 transition-transform">
                          {creatorAvatar || "🌌"}
                          <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#0B0F19]" />
                        </div>
                        
                        {/* Creator Info */}
                        <div className="truncate text-left">
                          <h4 className="text-xs font-semibold text-white tracking-tight leading-none group-hover:text-purple-300 transition-colors">
                            {userFullName || "Alpha Creator"}
                          </h4>
                          <p className="text-[10px] text-slate-400 mt-1 truncate">
                            {userEmail ? `@${userEmail.split("@")[0].toLowerCase()}` : "@alpha_creator"}
                          </p>
                          <p className="text-[9px] font-mono font-bold text-cyan-400 mt-0.5">
                            {stats.followers.toLocaleString()} fans
                          </p>
                        </div>
                      </div>

                      {/* Dropdown Arrow */}
                      <ChevronDown className={`w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-transform duration-200 ${isProfileDropdownOpen ? "rotate-180 text-purple-400" : ""}`} />
                    </div>

                    {/* Dropdown Menu Items */}
                    {isProfileDropdownOpen && (
                      <div className="absolute top-[56px] left-0 right-0 z-50 rounded-2xl bg-[#090d16] border border-white/10 p-1.5 shadow-2xl animate-fade-in text-left">
                        <button 
                          onClick={() => {
                            setActiveTab("profileHub");
                            setIsProfileDropdownOpen(false);
                            triggerLocalAppToast("Entering Creator Profile Hub.");
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <span>✏️</span> Edit Profile
                        </button>
                        <button 
                          onClick={() => {
                            setActiveTab("settings");
                            setIsProfileDropdownOpen(false);
                            triggerLocalAppToast("Connected Creator Accounts.");
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <span>🔗</span> Connected Accounts
                        </button>
                        <button 
                          onClick={() => {
                            setShowBillingModal(true);
                            setIsProfileDropdownOpen(false);
                            triggerLocalAppToast("Opening Creova Billing Hub.");
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <span>💳</span> Billing
                        </button>
                        <button 
                          onClick={() => {
                            setShowHelpModal(true);
                            setIsProfileDropdownOpen(false);
                            triggerLocalAppToast("Opening Creova Help & Support Helpdesk.");
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <span>💬</span> Help & Support
                        </button>
                        <div className="h-px bg-white/5 my-1" />
                        <button 
                          onClick={() => {
                            setIsLoggedIn(false);
                            setUserEmail("");
                            setActiveTab("home");
                            setIsProfileDropdownOpen(false);
                            triggerLocalAppToast("Signed out of Creova OS.");
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-red-500/10 text-xs text-red-400 hover:text-red-300 transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <span>🚪</span> Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="relative flex flex-col items-center">
                    <button 
                      onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                      className="relative w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-lg shadow-[0_0_12px_rgba(147,51,234,0.15)] hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer group"
                      title={`${userFullName || "Alpha Creator"} (@${userEmail ? userEmail.split("@")[0] : "creator"})`}
                    >
                      {creatorAvatar || "🌌"}
                      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#0B0F19]" />
                    </button>

                    {/* Collapsed Dropdown Menu Items */}
                    {isProfileDropdownOpen && (
                      <div className="absolute left-14 top-0 z-50 w-48 rounded-2xl bg-[#090d16] border border-white/10 p-1.5 shadow-2xl animate-fade-in text-left">
                        <div className="px-3 py-1.5 border-b border-white/5 mb-1 select-none">
                          <p className="text-[10px] font-semibold text-white truncate">{userFullName || "Alpha Creator"}</p>
                          <p className="text-[9px] text-slate-400 truncate">{stats.followers.toLocaleString()} fans</p>
                        </div>
                        <button 
                          onClick={() => {
                            setActiveTab("profileHub");
                            setIsProfileDropdownOpen(false);
                            triggerLocalAppToast("Entering Creator Profile Hub.");
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <span>✏️</span> Edit Profile
                        </button>
                        <button 
                          onClick={() => {
                            setActiveTab("settings");
                            setIsProfileDropdownOpen(false);
                            triggerLocalAppToast("Connected Creator Accounts.");
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <span>🔗</span> Connected Accounts
                        </button>
                        <button 
                          onClick={() => {
                            setShowBillingModal(true);
                            setIsProfileDropdownOpen(false);
                            triggerLocalAppToast("Opening Creova Billing Hub.");
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <span>💳</span> Billing
                        </button>
                        <button 
                          onClick={() => {
                            setShowHelpModal(true);
                            setIsProfileDropdownOpen(false);
                            triggerLocalAppToast("Opening Creova Help & Support Helpdesk.");
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-xs text-slate-300 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <span>💬</span> Help & Support
                        </button>
                        <div className="h-px bg-white/5 my-1" />
                        <button 
                          onClick={() => {
                            setIsLoggedIn(false);
                            setUserEmail("");
                            setActiveTab("home");
                            setIsProfileDropdownOpen(false);
                            triggerLocalAppToast("Signed out of Creova OS.");
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl hover:bg-red-500/10 text-xs text-red-400 hover:text-red-300 transition-colors flex items-center gap-2 cursor-pointer"
                        >
                          <span>🚪</span> Sign Out
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* Sidebar Tab Menu */}
                <div className="space-y-1 w-full pt-2">
                  {[
                    { id: "dashboard", label: "Dashboard", emoji: "🏠" },
                    { id: "coach", label: "AI Growth Coach", emoji: "🧠" },
                    { id: "predictor", label: "Content Predictor", emoji: "📈" },
                    { id: "strategist", label: "Smart Content Strategist", emoji: "📅" },
                    { id: "brands", label: "Brand Matchmaking", emoji: "🤝" },
                    { id: "collaborators", label: "Creator Graph", emoji: "🕸" },
                    { id: "revenue", label: "Revenue Insights", emoji: "💰" },
                  ].map((tab) => {
                    const isSelected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id as ActiveTab);
                          triggerLocalAppToast(`Navigating to ${tab.label}`);
                        }}
                        className={`w-full flex items-center ${isSidebarCollapsed ? "justify-center" : "justify-between"} py-2.5 px-3.5 rounded-xl text-left transition-all group outline-none cursor-pointer ${
                          isSelected
                            ? "bg-gradient-to-r from-purple-500/15 via-pink-500/5 to-cyan-500/15 border border-white/[0.08] text-white font-semibold shadow-[0_0_20px_rgba(139,92,246,0.06)]"
                            : "text-slate-400 hover:text-white hover:bg-white/5"
                        }`}
                        id={`sidebar-tab-${tab.id}`}
                        title={isSidebarCollapsed ? tab.label : undefined}
                      >
                        <span className="flex items-center gap-3 text-xs tracking-wide">
                          <span className={`text-sm ${isSelected ? "animate-pulse" : "opacity-85 group-hover:opacity-100"}`}>{tab.emoji}</span>
                          {!isSidebarCollapsed && tab.label}
                        </span>
                        {!isSidebarCollapsed && isSelected && (
                          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_5px_#06B6D4]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Section */}
              <div className="w-full space-y-4 pt-4 border-t border-white/5 flex flex-col items-center">
                {/* Sidebar Collapse/Expand Toggle Button (Subtle, clean Arc/Cursor style) */}
                <button 
                  onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
                  className={`p-1.5 rounded-lg border border-white/5 bg-slate-900/40 text-slate-500 hover:text-slate-300 hover:border-white/10 transition-all cursor-pointer select-none ${isSidebarCollapsed ? "mx-auto" : "self-end"}`}
                  id="sidebar-collapse-toggle-btn"
                  title={isSidebarCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
                >
                  {isSidebarCollapsed ? <ChevronsRight className="w-3.5 h-3.5" /> : <ChevronsLeft className="w-3.5 h-3.5" />}
                </button>
              </div>
            </aside>

            {/* ------------------------------------------------
                CONTENT CONTAINER
                ------------------------------------------------ */}
            <div className={`${
              isSidebarCollapsed 
                ? "md:col-span-11 p-6 md:p-8 space-y-6 overflow-y-auto max-h-[calc(100vh-72px)] text-left" 
                : "md:col-span-9 lg:col-span-9.5 p-6 md:p-8 space-y-6 overflow-y-auto max-h-[calc(100vh-72px)] text-left"
            }`}>
              
              {/* Premium Flight Deck Top Bar */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/5 pb-5 mb-6 select-none">
                {/* Search Bar */}
                <div className="relative w-full sm:max-w-md">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search workspace commands, trends, matches..."
                    className="w-full bg-slate-900/60 border border-white/5 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-300 placeholder-slate-500 outline-none focus:border-purple-500/40 focus:ring-1 focus:ring-purple-500/20 transition-all font-sans"
                    onChange={(e) => {
                      if (e.target.value.toLowerCase().includes("help")) {
                        triggerLocalAppToast("Try typing 'coach' or 'brands' for direct AI routing.");
                      }
                    }}
                  />
                </div>

                {/* Notifications & Action Button */}
                <div className="flex items-center gap-3.5 justify-end">
                  {/* Notifications bell */}
                  <button
                    onClick={() => {
                      triggerLocalAppToast("AI Telemetry: Your weekly creator performance logs are 100% synchronized.");
                    }}
                    className="relative p-2 rounded-xl bg-slate-900/60 border border-white/5 text-slate-400 hover:text-white hover:border-white/10 transition-all cursor-pointer group"
                    title="System Notifications"
                  >
                    <Bell className="w-4 h-4" />
                    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  </button>

                  {/* Ask Creova AI Button */}
                  <button
                    onClick={() => {
                      setActiveTab("coach");
                      triggerLocalAppToast("Directing to AI Growth Coach...");
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:opacity-95 text-xs font-semibold text-white transition-all hover:scale-[1.01] cursor-pointer shadow-[0_0_15px_rgba(147,51,234,0.15)]"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
                    Ask Creova AI
                  </button>
                </div>
              </div>
              
              {/* ================================================
                  TAB: DASHBOARD (MISSION CONTROL)
                  ================================================ */}
              {activeTab === "dashboard" && (
                <div className="space-y-8 animate-fade-in">
                  
                  {/* Mission Control Title Block */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h2 className="font-display text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
                        AI Creator Command Center
                      </h2>
                      <p className="text-xs text-slate-400">Your AI-piloted workspace manager. Monitor performance metrics and execute daily growth maneuvers.</p>
                    </div>
                    {/* Switch back path button */}
                    <button
                      onClick={() => setActiveTab("home")}
                      className="py-1.5 px-3.5 rounded-xl border border-white/5 hover:border-purple-500/20 text-[10px] font-mono text-slate-400 hover:text-white transition-all w-fit cursor-pointer"
                    >
                      &larr; Back to Landing Page
                    </button>
                  </div>

                  {/* Top Stats bento grid: Redesigned as the three requested top dials */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* 1. Overall Growth Score */}
                    <div 
                      className="p-6 rounded-[22px] bg-slate-950/65 border border-purple-500/20 hover:border-purple-500/40 shadow-xl shadow-purple-500/5 transition-all duration-300 relative overflow-hidden group select-none"
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-15 group-hover:opacity-25 transition-opacity">
                        <Award className="w-16 h-16 text-purple-500" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-purple-300 tracking-wider uppercase font-mono">Overall Growth Score</span>
                        <span className="text-[10px] font-mono py-0.5 px-2 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20">+4.2% weekly</span>
                      </div>
                      <div className="mt-5 flex items-end gap-4">
                        <div className="relative flex items-center justify-center">
                          {/* Sleek SVG Radial Indicator */}
                          <svg className="w-16 h-16 transform -rotate-90">
                            <circle cx="32" cy="32" r="28" stroke="currentColor" className="text-white/5" strokeWidth="4" fill="transparent" />
                            <circle cx="32" cy="32" r="28" stroke="currentColor" className="text-purple-500" strokeWidth="4" strokeDasharray={175} strokeDashoffset={175 - (175 * growthScore) / 100} strokeLinecap="round" fill="transparent" />
                          </svg>
                          <span className="absolute text-sm font-bold font-mono text-white">{growthScore}</span>
                        </div>
                        <div>
                          <div className="text-2xl font-display font-medium text-white tracking-tight">{growthScore} / 100</div>
                          <p className="text-[10px] text-slate-400 mt-1">Exemplary Engagement (Algorithm priority match: HIGH)</p>
                        </div>
                      </div>
                    </div>

                    {/* 2. Creator Health Status */}
                    <div 
                      className="p-6 rounded-[22px] bg-slate-950/65 border border-cyan-500/20 hover:border-cyan-500/40 shadow-xl shadow-cyan-500/5 transition-all duration-300 relative overflow-hidden group select-none"
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-15 group-hover:opacity-25 transition-opacity">
                        <Zap className="w-16 h-16 text-cyan-500" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-cyan-300 tracking-wider uppercase font-mono">Creator Health Status</span>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping absolute" />
                          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 relative" />
                          <span className="text-[10px] font-mono text-cyan-400 font-bold">VIBRANT</span>
                        </div>
                      </div>
                      <div className="mt-5">
                        <div className="text-2xl font-display font-medium text-white tracking-tight flex items-center gap-2">
                          {healthStatus}
                        </div>
                        {/* Interactive health checklist status */}
                        <div className="mt-2.5 space-y-1">
                          <div className="flex items-center justify-between text-[10px]">
                            <span className="text-slate-400">Consistency Index</span>
                            <span className="text-cyan-400 font-mono">92%</span>
                          </div>
                          <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                            <div className="h-full bg-cyan-400 rounded-full" style={{ width: "92%" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 3. Estimated Monthly Revenue */}
                    <div 
                      className="p-6 rounded-[22px] bg-slate-950/65 border border-emerald-500/20 hover:border-emerald-500/40 shadow-xl shadow-emerald-500/5 transition-all duration-300 relative overflow-hidden group select-none"
                    >
                      <div className="absolute top-0 right-0 p-4 opacity-15 group-hover:opacity-25 transition-opacity">
                        <DollarSign className="w-16 h-16 text-emerald-500" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-emerald-300 tracking-wider uppercase font-mono">Estimated Monthly Revenue</span>
                        <span className="text-[10px] font-mono py-0.5 px-2 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">+₹24k today</span>
                      </div>
                      <div className="mt-5">
                        <div className="text-3xl font-display font-bold text-white tracking-tight">
                          ₹{stats.revenue.toLocaleString()}
                        </div>
                        <p className="text-[10px] text-slate-400 mt-2 flex items-center gap-1.5 font-mono">
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                          <span>Brand Escrows & Active Sponsor Residuals</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* AI Manager panel: "Today's Action Plan" - Displayed as the primary focus area of the dashboard */}
                  <div className="p-7 rounded-[26px] bg-slate-950/85 border border-purple-500/30 hover:border-purple-500/50 shadow-2xl shadow-purple-500/5 transition-all duration-300 relative overflow-hidden">
                    {/* Background flare */}
                    <div className="absolute -left-16 -top-16 w-80 h-80 rounded-full bg-purple-500/5 filter blur-3xl" />
                    <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-cyan-500/5 filter blur-3xl" />

                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-white/5 pb-5">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <Zap className="w-5 h-5 text-purple-400 animate-pulse" />
                          <h3 className="font-display font-semibold text-lg text-white">AI Manager Panel: Today's Action Plan</h3>
                        </div>
                        <p className="text-xs text-slate-400">
                          Complete these daily action cards to accelerate your algorithmic velocity index.
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-mono py-1 px-3 rounded-xl bg-slate-900 border border-white/5 text-slate-400 uppercase tracking-wider">
                          Tasks Done: {Object.values(actionTasks).filter(Boolean).length} / 5
                        </span>
                        {Object.values(actionTasks).filter(Boolean).length === 5 && (
                          <span className="text-[10px] font-mono py-1 px-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold animate-pulse">
                            🎉 100% BOOST ACTIVATED
                          </span>
                        )}
                      </div>
                    </div>

                    {/* 5-Card High-Fidelity Responsive Action Grid */}
                    <div className="relative z-10 mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                      
                      {/* CARD 1: BEST TASK TO DO TODAY */}
                      <div 
                        className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between h-full bg-slate-950/45 ${
                          actionTasks.task 
                            ? "border-emerald-500/30 shadow-lg shadow-emerald-500/5" 
                            : "border-white/5 hover:border-purple-500/30 hover:shadow-lg hover:shadow-purple-500/5"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-medium text-purple-400 uppercase tracking-widest px-2 py-0.5 rounded bg-purple-500/10 w-fit">Best Task</span>
                            <span className="text-xs font-mono text-slate-600">01</span>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Double Engagement Loop</h4>
                            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed font-sans">
                              Engage with the top 20 comments on your last AI tool reel and pin high-value inputs.
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 pt-3 border-t border-white/5">
                          {actionTasks.task ? (
                            <div className="py-2 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center font-mono text-[10px] text-emerald-400 flex items-center justify-center gap-1">
                              <CheckCircle className="w-3.5 h-3.5" />
                              Completed (+2 Score)
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setActionTasks(prev => ({ ...prev, task: true }));
                                setGrowthScore(prev => Math.min(100, prev + 2));
                                triggerLocalAppToast("Best task of the day marked complete! Growth Score +2!");
                                confetti({
                                  particleCount: 80,
                                  spread: 60,
                                  origin: { y: 0.8 },
                                  colors: ["#8B5CF6", "#10B981"]
                                });
                              }}
                              className="w-full py-2 px-3 rounded-lg bg-purple-500/15 hover:bg-purple-500/30 border border-purple-500/30 text-center text-[10px] font-mono font-semibold text-purple-300 hover:text-white transition-all cursor-pointer"
                            >
                              Mark Complete
                            </button>
                          )}
                        </div>
                      </div>

                      {/* CARD 2: SUGGESTED CONTENT IDEA */}
                      <div 
                        className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between h-full bg-slate-950/45 ${
                          actionTasks.content
                            ? "border-emerald-500/30 shadow-lg shadow-emerald-500/5" 
                            : "border-white/5 hover:border-cyan-500/30 hover:shadow-lg hover:shadow-cyan-500/5"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-medium text-cyan-400 uppercase tracking-widest px-2 py-0.5 rounded bg-cyan-500/10 w-fit">Content Idea</span>
                            <span className="text-xs font-mono text-slate-600">02</span>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">VS Code Prompts Secrets</h4>
                            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed font-sans">
                              A swift 35-sec dynamic short detailing hidden Gemini autocomplete rules & extensions.
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 pt-3 border-t border-white/5">
                          {actionTasks.content ? (
                            <div className="py-2 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center font-mono text-[10px] text-emerald-400 flex items-center justify-center gap-1">
                              <CheckCircle className="w-3.5 h-3.5" />
                              Idea Configured
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setActionTasks(prev => ({ ...prev, content: true }));
                                setActiveTab("strategist");
                                setStrategistCategory("tech");
                                triggerLocalAppToast("Configuring Smart Content Strategist preset for your prompt...");
                              }}
                              className="w-full py-2 px-3 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/30 border border-cyan-500/30 text-center text-[10px] font-mono font-semibold text-cyan-300 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-1"
                            >
                              <Sparkles className="w-3 h-3 text-cyan-400" />
                              Generate Plan
                            </button>
                          )}
                        </div>
                      </div>

                      {/* CARD 3: BEST POSTING TIME */}
                      <div 
                        className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between h-full bg-slate-950/45 ${
                          actionTasks.posting
                            ? "border-emerald-500/30 shadow-lg shadow-emerald-500/5" 
                            : "border-white/5 hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/5"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-medium text-amber-400 uppercase tracking-widest px-2 py-0.5 rounded bg-amber-500/10 w-fit">Posting Time</span>
                            <span className="text-xs font-mono text-slate-600">03</span>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">7:15 PM - 8:45 PM</h4>
                            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed font-sans">
                              High-density neural spike predicted for Tech & Vlog circles on Instagram.
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 pt-3 border-t border-white/5">
                          {actionTasks.posting ? (
                            <div className="py-2 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center font-mono text-[10px] text-emerald-400 flex items-center justify-center gap-1">
                              <CheckCircle className="w-3.5 h-3.5" />
                              Calibrated
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setActionTasks(prev => ({ ...prev, posting: true }));
                                setActiveTab("predictor");
                                setPredictTitle("5 AI VS Code Settings That Instantly Save Over 3 Hours Nightly");
                                setPredictPlatform("Instagram");
                                triggerLocalAppToast("Redirecting to Content Lab. Simulating predictive algorithms...");
                              }}
                              className="w-full py-2 px-3 rounded-lg bg-amber-500/15 hover:bg-amber-500/30 border border-amber-500/30 text-center text-[10px] font-mono font-semibold text-amber-300 hover:text-white transition-all cursor-pointer"
                            >
                              Calibrate Window
                            </button>
                          )}
                        </div>
                      </div>

                      {/* CARD 4: COLLABORATION RECOMMENDATION */}
                      <div 
                        className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between h-full bg-slate-950/45 ${
                          actionTasks.collab
                            ? "border-emerald-500/30 shadow-lg shadow-emerald-500/5" 
                            : "border-white/5 hover:border-pink-500/30 hover:shadow-lg hover:shadow-pink-500/5"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-medium text-pink-400 uppercase tracking-widest px-2 py-0.5 rounded bg-pink-500/10 w-fit">Collab Orbit</span>
                            <span className="text-xs font-mono text-slate-600">04</span>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Sarah Johnson</h4>
                            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed font-sans">
                              96% audience overlap found. Active street tech aesthetic aligns with your next model.
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 pt-3 border-t border-white/5">
                          {actionTasks.collab ? (
                            <div className="py-2 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center font-mono text-[10px] text-emerald-400 flex items-center justify-center gap-1">
                              <CheckCircle className="w-3.5 h-3.5" />
                              Proposal Queued
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setActionTasks(prev => ({ ...prev, collab: true }));
                                setActiveTab("collaborators");
                                triggerLocalAppToast("Retrieving orbital telemetry on @retro_architect...");
                              }}
                              className="w-full py-2 px-3 rounded-lg bg-pink-500/15 hover:bg-pink-500/30 border border-pink-500/30 text-center text-[10px] font-mono font-semibold text-pink-300 hover:text-white transition-all cursor-pointer"
                            >
                              Inspect Orbit
                            </button>
                          )}
                        </div>
                      </div>

                      {/* CARD 5: REVENUE OPPORTUNITY */}
                      <div 
                        className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col justify-between h-full bg-slate-950/45 ${
                          actionTasks.revenue
                            ? "border-emerald-500/30 shadow-lg shadow-emerald-500/5" 
                            : "border-white/5 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5"
                        }`}
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-[10px] font-mono font-medium text-emerald-400 uppercase tracking-widest px-2 py-0.5 rounded bg-emerald-500/10 w-fit">Revenue Deal</span>
                            <span className="text-xs font-mono text-slate-600">05</span>
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">FinTech Sponsor Deal</h4>
                            <p className="text-[11px] text-slate-400 mt-2 leading-relaxed font-sans">
                              Sponsor Campaign funding escrow verified. Match score is 98% optimal.
                            </p>
                          </div>
                        </div>

                        <div className="mt-5 pt-3 border-t border-white/5">
                          {actionTasks.revenue ? (
                            <div className="py-2 px-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center font-mono text-[10px] text-emerald-400 flex items-center justify-center gap-1">
                              <CheckCircle className="w-3.5 h-3.5" />
                              Deals Loaded
                            </div>
                          ) : (
                            <button
                              onClick={() => {
                                setActionTasks(prev => ({ ...prev, revenue: true }));
                                setActiveTab("brands");
                                triggerLocalAppToast("Entering Sponsor Escrow Desk...");
                              }}
                              className="w-full py-2 px-3 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-500/30 text-center text-[10px] font-mono font-semibold text-emerald-300 hover:text-white transition-all cursor-pointer"
                            >
                              Claim Sponsor Deal
                            </button>
                          )}
                        </div>
                      </div>

                    </div>
                  </div>

                  {/* Secondary Activity updates block */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Dynamic feed of newly swiped/matched brands inside dashboard */}
                    <div className="lg:col-span-8 bg-slate-950/45 p-6 rounded-[20px] border border-white/5 space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-display font-semibold text-base text-white">Active Activity Feed</h3>
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest bg-slate-900 py-1 px-2.5 rounded-lg">Telemetry Sync</span>
                      </div>

                      <div className="space-y-3.5">
                        {latestDeals.length > 0 ? (
                          latestDeals.map((deal, i) => (
                            <div
                              key={i}
                              className="flex items-center justify-between p-3.5 rounded-xl bg-purple-500/5 border border-purple-500/15 animate-fade-in"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-xl p-1.5 rounded-lg bg-slate-900">🤝</span>
                                <div>
                                  <h4 className="text-xs font-semibold text-white">Sponsorship Match: {deal.brandName}</h4>
                                  <p className="text-[10px] text-slate-400 mt-0.5">Campaign Contract activated & funded securely in escrow.</p>
                                </div>
                              </div>
                              <span className="text-xs font-mono font-medium text-emerald-400">{deal.budget}</span>
                            </div>
                          ))
                        ) : (
                          <div className="p-4 rounded-xl bg-slate-900/30 border border-dashed border-white/5 text-center text-slate-500">
                            No sponsored campaign contracts active in the telemetry feed. Head to the <strong className="text-purple-400">Brand Deals</strong> panel to swipe right and earn!
                          </div>
                        )}

                        {/* Traditional static updates */}
                        <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/40 border border-white/5">
                          <div className="flex items-center gap-3">
                            <span className="text-xl p-1.5 rounded-lg bg-slate-900">⚡</span>
                            <div>
                              <h4 className="text-xs font-semibold text-white">AI Coach Engine Optimal</h4>
                              <p className="text-[10px] text-slate-400 mt-0.5">Caption and Hook analysis benchmarks calibrated targeting Q3 algorithms.</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-mono text-cyan-400">ONLINE</span>
                        </div>

                        <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-900/40 border border-white/5">
                          <div className="flex items-center gap-3">
                            <span className="text-xl p-1.5 rounded-lg bg-slate-900">📊</span>
                            <div>
                              <h4 className="text-xs font-semibold text-white">Stardust CPM Adjusted</h4>
                              <p className="text-[10px] text-slate-400 mt-0.5">Your typical sponsorship rate increased to a projected ₹15,000 per Reel.</p>
                            </div>
                          </div>
                          <span className="text-[10px] font-mono text-purple-400">UPDATED</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick navigation help card */}
                    <div className="lg:col-span-4 bg-slate-950/40 p-5 rounded-[20px] border border-white/5 flex flex-col justify-between">
                      <div className="space-y-4">
                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 border border-purple-500/20">
                          <Sparkles className="w-5 h-5 animate-pulse" />
                        </div>
                        <h4 className="font-display font-medium text-white text-base">Gemini OS Activation</h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-light">
                          Your workspace is ready to parse real video concepts. Connect your account credentials in Settings, launch the AI Coach to benchmark assets, or predict your next post's algorithmic probability in the Content Lab.
                        </p>
                      </div>

                      <button
                        onClick={() => setActiveTab("coach")}
                        className="mt-6 py-2 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-purple-500/30 font-display font-semibold text-xs text-purple-400 hover:text-purple-300 transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        Launch AI Coach
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ================================================
                  TAB: MODULE 1 — AI GROWTH COACH
                  ================================================ */}
              {activeTab === "coach" && (
                <AIGrowthCoach />
              )}

              {/* ================================================
                  TAB: MODULE 2 — CONTENT PERFORMANCE PREDICTOR
                  ================================================ */}
              {activeTab === "predictor" && (
                <ContentPerformancePredictor />
              )}

              {/* ================================================
                  TAB: MODULE 3 — SMART CONTENT STRATEGIST
                  ================================================ */}
              {activeTab === "strategist" && (
                <SmartContentStrategist 
                  onSuccessNotification={(msg) => triggerLocalAppToast(msg)}
                  isDemoUser={isDemoUser}
                />
              )}

              {/* ================================================
                  TAB: MODULE 4 — BRAND MATCHMAKING (SWIPE)
                  ================================================ */}
              {activeTab === "brands" && (
                <div className="space-y-8 animate-fade-in uppercase-none">
                  <BrandMatchmaker onDealSecured={handleBrandDealSecured} />
                </div>
              )}

              {/* ================================================
                  TAB: MODULE 5 — CREATOR GRAPH (COLLABORATORS)
                  ================================================ */}
              {activeTab === "collaborators" && (
                <div className="space-y-8 animate-fade-in">
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                      Creator Graph
                    </h2>
                    <p className="text-xs text-slate-400">Interactive network map plotting your connected nodes and potential collaborations.</p>
                  </div>

                  {/* Complete SVG Canvas Graph Network integration */}
                  <CreatorNetwork />
                </div>
              )}

              {/* ================================================
                  TAB: MODULE 6 — REVENUE INSIGHTS (CHARTS)
                  ================================================ */}
              {activeTab === "revenue" && (
                <div className="animate-fade-in">
                  <RevenueInsights />
                </div>
              )}

              {/* ================================================
                  TAB: SETTINGS
                  ================================================ */}
              {activeTab === "settings" && (
                <div className="space-y-8 animate-fade-in uppercase-none">
                  <div>
                    <h2 className="font-display text-2xl font-bold tracking-tight text-white flex items-center gap-2">
                      Settings
                    </h2>
                    <p className="text-xs text-slate-400 font-sans">Configure connected creator channels, theme adjustments, and API credentials.</p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                    
                    {/* Basic configuration switches */}
                    <div className="lg:col-span-6 bg-slate-950/60 p-6 rounded-[20px] border border-white/5 space-y-6">
                      <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">General settings</span>

                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/40 border border-white/5">
                          <div>
                            <span className="text-xs font-semibold text-white block">Weekly Telemetry Notifications</span>
                            <span className="text-[10px] text-slate-500 leading-relaxed font-light font-sans">Receive automated schedule tips in email</span>
                          </div>
                          <input 
                            type="checkbox" 
                            checked={weeklyNotifications} 
                            onChange={() => {
                              const nextVal = !weeklyNotifications;
                              setWeeklyNotifications(nextVal);
                              triggerLocalAppToast(`Weekly telemetry metrics ${nextVal ? "enabled" : "disabled"}.`);
                            }}
                            className="accent-purple-500 w-4 h-4 cursor-pointer" 
                          />
                        </div>

                        <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/40 border border-white/5">
                          <div>
                            <span className="text-xs font-semibold text-white block">Escrow Contract Confirmations</span>
                            <span className="text-[10px] text-slate-500 leading-relaxed font-light font-sans">Require biometric approval when swiping brands</span>
                          </div>
                          <input 
                            type="checkbox" 
                            checked={escrowConfirmations} 
                            onChange={() => {
                              const nextVal = !escrowConfirmations;
                              setEscrowConfirmations(nextVal);
                              triggerLocalAppToast(`Escrow contract confirmations ${nextVal ? "activated" : "bypassed"}.`);
                            }}
                            className="accent-cyan-500 w-4 h-4 cursor-pointer" 
                          />
                        </div>
                      </div>

                      {/* Theme Settings Accent Section */}
                      <div className="space-y-4 pt-3 border-t border-white/5">
                        <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">Theme & Fluidity</span>
                        
                        <div className="space-y-3.5">
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-xs font-semibold text-white block">Dynamic Accent Palette</span>
                              <span className="text-[10px] text-slate-500 leading-relaxed font-light font-sans">Sets the primary interactive visual accent</span>
                            </div>
                            <div className="flex bg-slate-900 p-1 rounded-lg border border-white/5 gap-1">
                              {(["purple", "cyan", "pink"] as const).map((accent) => (
                                <button
                                  key={accent}
                                  onClick={() => {
                                    setActiveAccent(accent);
                                    triggerLocalAppToast(`Interactive system accent recalibrated to ${accent.toUpperCase()}.`);
                                  }}
                                  className={`px-3 py-1 text-[10px] uppercase font-mono font-bold rounded-md transition-all cursor-pointer ${
                                    activeAccent === accent
                                      ? accent === "purple" 
                                        ? "bg-purple-600/30 text-purple-300 border border-purple-500/30" 
                                        : accent === "cyan" 
                                        ? "bg-cyan-600/30 text-cyan-300 border border-cyan-500/30" 
                                        : "bg-pink-600/30 text-pink-300 border border-pink-500/30"
                                      : "text-slate-500 hover:text-slate-300"
                                  }`}
                                >
                                  {accent}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-xs font-semibold text-white block">Celestial Particle Density</span>
                              <span className="text-[10px] text-slate-500 leading-relaxed font-light font-sans">Adjusts count of floating space environment particles</span>
                            </div>
                            <div className="flex bg-slate-900 p-1 rounded-lg border border-white/5 gap-1">
                              {(["low", "medium", "high"] as const).map((density) => (
                                <button
                                  key={density}
                                  onClick={() => {
                                    setParticleDensity(density);
                                    triggerLocalAppToast(`Environment particles quantity adjusted to ${density.toUpperCase()}.`);
                                  }}
                                  className={`px-2.5 py-1 text-[9px] uppercase font-mono font-bold rounded-md transition-all cursor-pointer ${
                                    particleDensity === density
                                      ? "bg-white/10 text-white border border-white/15"
                                      : "text-slate-500 hover:text-slate-300"
                                  }`}
                                >
                                  {density}
                                </button>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 p-4 rounded-xl bg-purple-500/5 border border-purple-500/15 space-y-1.5 inline-block w-full">
                        <div className="flex items-center gap-2 text-xs font-bold text-purple-200">
                          <Info className="w-4 h-4 text-purple-400" />
                          Gemini API Secret Settings
                        </div>
                        <p className="text-[10px] text-slate-400 leading-relaxed font-sans">
                          The Gemini system API key is securely retrieved from the local environment block. Do not transfer or commit real secrets inside static visual layouts.
                        </p>
                      </div>
                    </div>

                    {/* Connected platforms details */}
                    <div className="lg:col-span-6 bg-slate-950/40 p-6 rounded-[20px] border border-white/5 space-y-5">
                      <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-bold">Connected creator profiles</span>

                      <div className="space-y-3 font-sans">
                        
                        {/* 1. Instagram Row */}
                        <div className="p-3 rounded-xl bg-slate-900/50 border border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-xl">📸</span>
                            <div>
                              <span className="text-xs font-semibold text-white block">Instagram Profile</span>
                              {isEditingInsta ? (
                                <div className="flex items-center gap-2 mt-1">
                                  <input 
                                    type="text"
                                    value={tempInstaHandle}
                                    onChange={(e) => setTempInstaHandle(e.target.value)}
                                    className="bg-slate-950 border border-white/15 text-[10.5px] px-2 py-0.5 rounded text-white outline-none w-36 hover:border-white/30 focus:border-purple-500"
                                    placeholder="@handle"
                                  />
                                  <button 
                                    onClick={() => {
                                      setInstagramHandleState(tempInstaHandle);
                                      setInstagramConnected(true);
                                      setIsEditingInsta(false);
                                      triggerLocalAppToast(`Saved Instagram profile: ${tempInstaHandle}`);
                                    }}
                                    className="text-[9px] font-mono bg-purple-500 text-white font-bold py-0.5 px-1.5 rounded hover:bg-purple-600 transition-colors cursor-pointer"
                                  >
                                    Apply
                                  </button>
                                </div>
                              ) : (
                                <span className="text-[10px] text-slate-400 leading-relaxed block">
                                  {instagramConnected ? instagramHandleState : "Unlinked"}
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            {instagramConnected ? (
                              <>
                                <span className="text-[9px] font-mono text-emerald-400 py-0.5 px-2 bg-emerald-500/10 rounded uppercase">SYNCED</span>
                                <button 
                                  onClick={() => {
                                    setInstagramConnected(false);
                                    triggerLocalAppToast("Instagram Profile disconnected.");
                                  }}
                                  className="text-[9px] font-mono hover:text-red-400 text-slate-500 transition-all font-semibold cursor-pointer"
                                >
                                  Disconnect
                                </button>
                              </>
                            ) : (
                              !isEditingInsta && (
                                <button 
                                  onClick={() => setIsEditingInsta(true)}
                                  className="py-1 px-3 bg-slate-950 hover:bg-purple-500/10 border border-white/10 hover:border-purple-500/30 text-[10px] text-slate-300 rounded-lg transition-all cursor-pointer"
                                >
                                  Connect
                                </button>
                              )
                            )}
                          </div>
                        </div>

                        {/* 2. YouTube Row */}
                        <div className="p-3 rounded-xl bg-slate-900/50 border border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-xl">📹</span>
                            <div>
                              <span className="text-xs font-semibold text-white block">YouTube Channel</span>
                              {isEditingYT ? (
                                <div className="flex items-center gap-2 mt-1">
                                  <input 
                                    type="text"
                                    value={tempYTHandle}
                                    onChange={(e) => setTempYTHandle(e.target.value)}
                                    className="bg-slate-950 border border-white/15 text-[10.5px] px-2 py-0.5 rounded text-white outline-none w-36 hover:border-white/30 focus:border-cyan-500"
                                    placeholder="Channel Name"
                                  />
                                  <button 
                                    onClick={() => {
                                      setYoutubeHandleState(tempYTHandle);
                                      setYoutubeConnected(true);
                                      setIsEditingYT(false);
                                      triggerLocalAppToast(`Saved YouTube channel: ${tempYTHandle}`);
                                    }}
                                    className="text-[9px] font-mono bg-cyan-500 text-black font-bold py-0.5 px-1.5 rounded hover:bg-cyan-600 transition-colors cursor-pointer"
                                  >
                                    Apply
                                  </button>
                                </div>
                              ) : (
                                <span className="text-[10px] text-slate-400 leading-relaxed block">
                                  {youtubeConnected ? youtubeHandleState : "Unlinked"}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {youtubeConnected ? (
                              <>
                                <span className="text-[9px] font-mono text-emerald-400 py-0.5 px-2 bg-emerald-500/10 rounded uppercase">SYNCED</span>
                                <button 
                                  onClick={() => {
                                    setYoutubeConnected(false);
                                    triggerLocalAppToast("YouTube Channel disconnected.");
                                  }}
                                  className="text-[9px] font-mono hover:text-red-400 text-slate-500 transition-all font-semibold cursor-pointer"
                                >
                                  Disconnect
                                </button>
                              </>
                            ) : (
                              !isEditingYT && (
                                <button 
                                  onClick={() => setIsEditingYT(true)}
                                  className="py-1 px-3 bg-slate-950 hover:bg-purple-500/10 border border-white/10 hover:border-purple-500/30 text-[10px] text-slate-300 rounded-lg transition-all cursor-pointer"
                                >
                                  Connect
                                </button>
                              )
                            )}
                          </div>
                        </div>

                        {/* 3. LinkedIn Row */}
                        <div className="p-3 rounded-xl bg-slate-900/50 border border-white/5 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-xl">💼</span>
                            <div>
                              <span className="text-xs font-semibold text-white block">LinkedIn Profile</span>
                              {isEditingLinkedIn ? (
                                <div className="flex items-center gap-2 mt-1">
                                  <input 
                                    type="text"
                                    value={tempLinkedInHandle}
                                    onChange={(e) => setTempLinkedInHandle(e.target.value)}
                                    className="bg-slate-950 border border-white/15 text-[10.5px] px-2 py-0.5 rounded text-white outline-none w-36 hover:border-white/30 focus:border-pink-500"
                                    placeholder="e.g. Sarah Johnson"
                                  />
                                  <button 
                                    onClick={() => {
                                      if (!tempLinkedInHandle.trim()) {
                                        triggerLocalAppToast("LinkedIn handle cannot be empty.");
                                        return;
                                      }
                                      setLinkedinHandleState(tempLinkedInHandle);
                                      setLinkedinConnected(true);
                                      setIsEditingLinkedIn(false);
                                      triggerLocalAppToast(`Successfully synchronized LinkedIn page: ${tempLinkedInHandle}`);
                                    }}
                                    className="text-[9px] font-mono bg-pink-500 text-white font-bold py-0.5 px-1.5 rounded hover:bg-pink-600 transition-colors cursor-pointer"
                                  >
                                    Apply
                                  </button>
                                </div>
                              ) : (
                                <span className="text-[10px] text-slate-400 leading-relaxed block">
                                  {linkedinConnected ? linkedinHandleState : "Unconnected"}
                                </span>
                              )}
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            {linkedinConnected ? (
                              <>
                                <span className="text-[9px] font-mono text-emerald-400 py-0.5 px-2 bg-emerald-500/10 rounded uppercase">SYNCED</span>
                                <button 
                                  onClick={() => {
                                    setLinkedinConnected(false);
                                    triggerLocalAppToast("LinkedIn Profile disconnected.");
                                  }}
                                  className="text-[9px] font-mono hover:text-red-400 text-slate-500 transition-all font-semibold cursor-pointer"
                                >
                                  Disconnect
                                </button>
                              </>
                            ) : (
                              !isEditingLinkedIn && (
                                <button 
                                  onClick={() => setIsEditingLinkedIn(true)}
                                  className="py-1 px-3 bg-slate-950 hover:bg-purple-500/10 border border-white/10 hover:border-purple-500/30 text-[10px] text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
                                >
                                  Connect
                                </button>
                              )
                            )}
                          </div>
                        </div>

                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* ================================================
                  TAB: CREATOR PROFILE HUB
                  ================================================ */}
              {activeTab === "profileHub" && (
                <div className="animate-fade-in">
                  <CreatorProfileHub 
                    onNotify={(msg) => triggerLocalAppToast(msg)} 
                    accentColor={activeAccent} 
                    userFullName={userFullName || "Alpha Showcase Creator"}
                    setUserFullName={setUserFullName}
                    creatorHandle={creatorHandle}
                    setCreatorHandle={setCreatorHandle}
                    creatorNiche={creatorNiche}
                    setCreatorNiche={setCreatorNiche}
                    creatorAvatar={creatorAvatar}
                    setCreatorAvatar={setCreatorAvatar}
                  />
                </div>
              )}

            </div>
          </div>
        )}
      </main>



      {/* ====================================================
          CREATOR OS IDENTITY (PROFILE EDIT) MODAL
          ==================================================== */}
      {showProfileModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-all">
          <div className="w-full max-w-md p-6 sm:p-8 rounded-3xl glass-panel border border-white/10 shadow-[0_0_50px_rgba(139,92,246,0.15)] bg-slate-950/95 relative overflow-hidden animate-fade-in text-left">
            {/* Ambient visual overlay */}
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-purple-500/10 blur-2xl pointer-events-none" />
            
            {/* Top close button */}
            <button 
              onClick={() => setShowProfileModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            
            <div className="space-y-5">
              <div className="flex items-center gap-2">
                <span className="text-xl">🌌</span>
                <span className="font-display font-semibold text-[10px] tracking-wider text-purple-400 uppercase">SYS_CORE // PROFILE EDITOR</span>
              </div>
              
              <div>
                <h3 className="font-display font-bold text-xl text-white">Recalibrate Profile Registry</h3>
                <p className="text-xs text-slate-400 mt-1">Configure user-facing status indicators and customize your creator telemetry metrics on this workspace.</p>
              </div>

              <div className="space-y-4 pt-2">
                {/* Field 1: Custom Name */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">Creator Public Name</label>
                  <input 
                    type="text" 
                    value={userFullName || ""}
                    onChange={(e) => setUserFullName(e.target.value)}
                    placeholder="e.g. Shivi Developer"
                    className="w-full text-xs p-3 rounded-xl border border-white/10 bg-slate-900 focus:outline-none text-white focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
                    id="profile-edit-name-field"
                  />
                </div>

                {/* Field 2: Custom Handle */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">Personalised Channel Handle</label>
                  <input 
                    type="text" 
                    value={creatorHandle || ""}
                    onChange={(e) => setCreatorHandle(e.target.value)}
                    placeholder="e.g. @creova_developer"
                    className="w-full text-xs p-3 rounded-xl border border-white/10 bg-slate-900 focus:outline-none text-white focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
                    id="profile-edit-handle-field"
                  />
                </div>

                {/* Field 3: Niche Sector */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">Active Creative Niche</label>
                  <input 
                    type="text" 
                    value={creatorNiche || ""}
                    onChange={(e) => setCreatorNiche(e.target.value)}
                    placeholder="e.g. Vlog & Dev"
                    className="w-full text-xs p-3 rounded-xl border border-white/10 bg-slate-900 focus:outline-none text-white focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
                    id="profile-edit-niche-field"
                  />
                </div>

                {/* Field 4: Avatar Selector */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">Personal Celestial Mascot</label>
                  <div className="grid grid-cols-8 gap-2 pt-1">
                    {["🌌", "🎨", "🎙️", "🎥", "🚀", "🕹️", "🎶", "🧠"].map((emoji) => (
                      <button
                        key={emoji}
                        onClick={() => setCreatorAvatar(emoji)}
                        className={`text-xl p-2 rounded-lg border transition-all cursor-pointer select-none text-center ${
                          creatorAvatar === emoji 
                            ? "bg-purple-500/20 border-purple-500 text-white" 
                            : "bg-slate-900 border-white/5 hover:border-white/15 text-slate-400"
                        }`}
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Save button */}
                <button
                  onClick={() => {
                    setShowProfileModal(false);
                    triggerLocalAppToast("Creator OS profile registry successfully updated.");
                  }}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 font-display font-bold text-xs text-white uppercase tracking-wider shadow-lg hover:opacity-90 active:scale-95 transition-all cursor-pointer mt-4"
                >
                  ✓ Commit Telemetry Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================
          CREOVA OS BILLING WORKSPACE MODAL
          ==================================================== */}
      {showBillingModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-all font-sans overflow-y-auto">
          <div className="w-full max-w-xl rounded-3xl glass-panel border border-white/10 shadow-[0_0_50px_rgba(147,51,234,0.15)] bg-[#090d16]/95 relative overflow-hidden animate-fade-in text-left flex flex-col max-h-[90vh] sm:max-h-[85vh]">
            {/* Ambient visual glow */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />
            
            {/* Top close button */}
            <button 
              onClick={() => {
                setShowBillingModal(false);
                setIsEditingCard(false);
              }}
              className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer z-10"
              title="Close Modal"
            >
              <X className="w-4 h-4" />
            </button>
            
            {/* Fixed Header */}
            <div className="p-6 sm:p-8 pb-4 border-b border-white/5 shrink-0 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xl">💳</span>
                <span className="font-display font-semibold text-[10px] tracking-wider text-cyan-400 uppercase font-mono">SYS_CORE // ACCOUNT BILLING HUB</span>
              </div>
              
              <div>
                <h3 className="font-display font-bold text-xl text-white">Creova OS Subscription</h3>
                <p className="text-xs text-slate-400 mt-1">Manage your active creator premium plan, monthly quotas, and sandbox credit cards.</p>
              </div>
            </div>

            {/* Scrollable Body Content */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 py-4 space-y-6">
              {/* Plans section */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Creator Pro */}
                <div 
                  onClick={() => {
                    setBillingPlanTier("Pro");
                    triggerLocalAppToast("Selected Plan: Creator Pro.");
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden select-none ${
                    billingPlanTier === "Pro" 
                      ? "bg-purple-500/10 border-purple-505 shadow-[0_0_15px_rgba(139,92,246,0.15)]" 
                      : "bg-slate-900/30 border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Creator Pro</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">High-impact analytics & unlimited coaching</p>
                    </div>
                    {billingPlanTier === "Pro" && <span className="text-sm">⭐</span>}
                  </div>
                  <div className="mt-4">
                    <span className="text-xl font-bold text-white">
                      {billingCycle === "annual" ? "₹14,990" : "₹1,490"}
                    </span>
                    <span className="text-[10px] text-slate-400">/{billingCycle === "annual" ? "year" : "month"}</span>
                  </div>
                </div>

                {/* Alpha VIP */}
                <div 
                  onClick={() => {
                    setBillingPlanTier("Alpha VIP");
                    triggerLocalAppToast("Selected Plan: Alpha VIP.");
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden select-none ${
                    billingPlanTier === "Alpha VIP" 
                      ? "bg-cyan-500/10 border-cyan-500 shadow-[0_0_15px_rgba(6,182,212,0.15)]" 
                      : "bg-slate-900/30 border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-xs font-bold text-white uppercase tracking-wider">Alpha VIP</h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">Custom model training & VIP priorities</p>
                    </div>
                    {billingPlanTier === "Alpha VIP" && <span className="text-sm">👑</span>}
                  </div>
                  <div className="mt-4">
                    <span className="text-xl font-bold text-white">
                      {billingCycle === "annual" ? "₹49,990" : "₹4,990"}
                    </span>
                    <span className="text-[10px] text-slate-400">/{billingCycle === "annual" ? "year" : "month"}</span>
                  </div>
                </div>
              </div>

              {/* Billing Cycle Toggle */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-900/40 border border-white/5 text-xs">
                <span className="text-slate-300 font-medium font-sans">Billing Period</span>
                <div className="flex bg-slate-950 p-1 rounded-xl border border-white/5 gap-1">
                  <button
                    onClick={() => {
                      setBillingCycle("monthly");
                      triggerLocalAppToast("Switched billing cycle to monthly.");
                    }}
                    className={`px-3 py-1 text-[10px] uppercase font-mono font-bold rounded-lg transition-all cursor-pointer ${
                      billingCycle === "monthly" ? "bg-white/10 text-white font-semibold" : "text-slate-400 hover:text-slate-350"
                    }`}
                  >
                    Monthly
                  </button>
                  <button
                    onClick={() => {
                      setBillingCycle("annual");
                      triggerLocalAppToast("Switched billing cycle to annual (Save 20%).");
                    }}
                    className={`px-3 py-1 text-[10px] uppercase font-mono font-bold rounded-lg transition-all cursor-pointer ${
                      billingCycle === "annual" ? "bg-white/10 text-white font-semibold" : "text-slate-400 hover:text-slate-350"
                    }`}
                  >
                    Annual (Save 20%)
                  </button>
                </div>
              </div>

              {/* Payment Card Detail Block */}
              <div className="p-4 rounded-2xl bg-slate-900/50 border border-white/5 space-y-3.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Linked Payment Profile</span>
                  {!isEditingCard ? (
                    <button 
                      onClick={() => {
                        setIsEditingCard(true);
                        setNewCardInput("");
                      }}
                      className="text-xs text-purple-400 hover:text-purple-300 transition-colors font-mono cursor-pointer"
                    >
                      Change Card
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          if (newCardInput.trim().length !== 16) {
                            triggerLocalAppToast("Please enter a valid 16-digit card number.");
                            return;
                          }
                          const censoredNum = `•••• •••• •••• ${newCardInput.slice(-4)}`;
                          setBillingCardNumber(censoredNum);
                          setBillingCardExpiry("06/31");
                          setIsEditingCard(false);
                          triggerLocalAppToast("Saved Sandbox credit card registry.");
                        }}
                        className="text-[10px] font-mono text-emerald-400 hover:text-emerald-300 cursor-pointer font-bold"
                      >
                        Save
                      </button>
                      <button 
                        onClick={() => setIsEditingCard(false)}
                        className="text-[10px] font-mono text-red-400 hover:text-red-300 cursor-pointer font-bold"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </div>

                {!isEditingCard ? (
                  <div className="flex items-center gap-3.5 pt-1">
                    <span className="text-2xl">💳</span>
                    <div>
                      <p className="text-xs font-bold text-white font-mono">{billingCardNumber}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">Expires {billingCardExpiry} // Sandbox Mode</p>
                    </div>
                  </div>
                ) : (
                  <div className="pt-1">
                    <input 
                      type="text" 
                      value={newCardInput}
                      onChange={(e) => {
                        const cleaned = e.target.value.replace(/\D/g, "");
                        setNewCardInput(cleaned);
                      }}
                      maxLength={16}
                      placeholder="Enter 16-Digit Sandbox Credit Card"
                      className="w-full text-xs p-3 rounded-xl border border-white/10 bg-slate-950 focus:outline-none text-white focus:border-purple-400 font-mono tracking-widest text-center"
                    />
                  </div>
                )}
              </div>

              {/* Simulated Invoices list */}
              <div className="space-y-2">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Recent Billing Invoices (Sandbox)</span>
                <div className="rounded-2xl border border-white/5 bg-slate-900/25 overflow-hidden divide-y divide-white/5 font-mono text-[10px] text-slate-400">
                  <div className="flex items-center justify-between p-2.5 bg-slate-900/35">
                    <span>INV-2026-089</span>
                    <span>18-Jun-2026</span>
                    <span className="text-emerald-400 font-bold">₹14,990 (Paid)</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5">
                    <span>INV-2025-115</span>
                    <span>18-Jun-2025</span>
                    <span className="text-emerald-400 font-bold">₹14,990 (Paid)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Fixed Footer */}
            <div className="p-6 sm:p-8 pt-4 border-t border-white/5 shrink-0 bg-[#090d16]/98">
              <button
                onClick={() => {
                  setShowBillingModal(false);
                  triggerLocalAppToast(`Billing configurations committed for your ${billingPlanTier} subscription.`);
                }}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-display font-semibold text-xs text-white uppercase tracking-wider shadow-lg hover:opacity-90 active:scale-95 transition-all cursor-pointer"
              >
                ✓ Update Billing Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================
          CREOVA OS HELP & SUPPORT MODAL
          ==================================================== */}
      {showHelpModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-all font-sans overflow-y-auto">
          <div className="w-full max-w-xl rounded-3xl glass-panel border border-white/10 shadow-[0_0_50px_rgba(6,182,212,0.15)] bg-[#090d16]/95 relative overflow-hidden animate-fade-in text-left flex flex-col max-h-[90vh] sm:max-h-[85vh]">
            {/* Ambient visual overlay */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />
            
            {/* Top close button */}
            <button 
              onClick={() => {
                setShowHelpModal(false);
                setActiveFaq(null);
                setHelpSubject("");
                setHelpMessage("");
              }}
              className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer z-10"
              title="Close Modal"
            >
              <X className="w-4 h-4" />
            </button>
            
            {/* Fixed Header */}
            <div className="p-6 sm:p-8 pb-4 border-b border-white/5 shrink-0 space-y-4">
              <div className="flex items-center gap-2">
                <span className="text-xl">💬</span>
                <span className="font-display font-semibold text-[10px] tracking-wider text-purple-400 uppercase font-mono">SYS_CORE // HELPDESK ENGINE</span>
              </div>
              
              <div>
                <h3 className="font-display font-bold text-xl text-white">Interactive Help & Support</h3>
                <p className="text-xs text-slate-400 mt-1">Browse responses, filter FAQs, or submit support tickets directly to our systems dev deck.</p>
              </div>
            </div>

            {/* Scrollable Body Content */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-8 py-4 space-y-6">
              {/* FAQ Section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Frequently Asked Inquiries</span>
                  {/* Miniature search input filter */}
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Filter FAQs..."
                      value={faqSearch}
                      onChange={(e) => setFaqSearch(e.target.value)}
                      className="bg-slate-905 border border-white/10 rounded-lg text-[10px] px-2 py-0.5 w-32 focus:outline-none focus:border-purple-405 text-slate-300"
                    />
                  </div>
                </div>

                <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                  {[
                    {
                      q: "How often are the sponsor brand deals updated?",
                      a: "The brand matchmaker updates telemetry campaigns every 6 hours based on regional metrics and creator account integrations."
                    },
                    {
                      q: "How accurate is the content performance predictor?",
                      a: "Our core LLM logic indexes daily trending metadata and local benchmarks, yielding up to an 88% accuracy index on peak certitude tags."
                    },
                    {
                      q: "Is my personal data or connected handle private?",
                      a: "Completely. Creova OS maintains sandbox telemetry integrations. No static channel credentials details are shared publicly."
                    },
                    {
                      q: "How do I optimize my content reach recommendations?",
                      a: "Launch our AI Coach component: load custom video hooks, generate scripts, or adjust parameters inside connected profile fields."
                    }
                  ]
                  .filter(item => item.q.toLowerCase().includes(faqSearch.toLowerCase()) || item.a.toLowerCase().includes(faqSearch.toLowerCase()))
                  .map((faqItem, i) => (
                    <div 
                      key={i} 
                      className="rounded-xl border border-white/5 bg-slate-900/40 overflow-hidden text-xs"
                    >
                      <button
                        onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                        className="w-full text-left p-3 flex justify-between items-center text-slate-200 hover:text-white transition-colors cursor-pointer select-none"
                      >
                        <span className="font-medium tracking-tight pr-4">{faqItem.q}</span>
                        <span className="text-slate-500 text-[10px]">{activeFaq === i ? "▲" : "▼"}</span>
                      </button>
                      
                      {activeFaq === i && (
                        <div className="px-3 pb-3 pt-1 text-[11px] text-slate-400 border-t border-white/5 leading-relaxed font-light bg-slate-950/25">
                          {faqItem.a}
                        </div>
                      )}
                    </div>
                  ))}
                  
                  {[
                    {
                      q: "How often are the sponsor brand deals updated?",
                      a: "The brand matchmaker updates telemetry campaigns every 6 hours based on regional metrics and creator account integrations."
                    },
                    {
                      q: "How accurate is the content performance predictor?",
                      a: "Our core LLM logic indexes daily trending metadata and local benchmarks, yielding up to an 88% accuracy index on peak certitude tags."
                    },
                    {
                      q: "Is my personal data or connected handle private?",
                      a: "Completely. Creova OS maintains sandbox telemetry integrations. No static channel credentials details are shared publicly."
                    },
                    {
                      q: "How do I optimize my content reach recommendations?",
                      a: "Launch our AI Coach component: load custom video hooks, generate scripts, or adjust parameters inside connected profile fields."
                    }
                  ].filter(item => item.q.toLowerCase().includes(faqSearch.toLowerCase()) || item.a.toLowerCase().includes(faqSearch.toLowerCase())).length === 0 && (
                    <p className="text-center text-slate-500 py-4 text-xs italic font-mono">No matching FAQs discovered in this quadrant.</p>
                  )}
                </div>
              </div>

              {/* Message support form */}
              <div className="space-y-3 pt-2 border-t border-white/5">
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest font-bold">Transmit Direct Helpdesk Support Ticket</span>
                
                <div className="space-y-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[8px] font-mono text-slate-500 uppercase font-bold">Ticket Subject</label>
                      <input 
                        type="text"
                        value={helpSubject}
                        onChange={(e) => setHelpSubject(e.target.value)}
                        placeholder="e.g. Channel metrics failure"
                        className="w-full text-xs p-2.5 rounded-xl border border-white/10 bg-slate-900 focus:outline-none text-white focus:border-purple-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[8px] font-mono text-slate-500 uppercase font-bold">Creator Linked Email</label>
                      <input 
                        type="text"
                        value={userEmail || "alpha_creator@creova.os"}
                        disabled
                        placeholder="your_email@gmail.com"
                        className="w-full text-xs p-2.5 rounded-xl border border-white/10 bg-slate-950/80 text-slate-550 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[8px] font-mono text-slate-500 uppercase font-bold">Support Request Details</label>
                    <textarea 
                      value={helpMessage}
                      onChange={(e) => setHelpMessage(e.target.value)}
                      placeholder="Formulate your detailed operational support queries..."
                      rows={2.5}
                      className="w-full text-xs p-3 rounded-xl border border-white/10 bg-slate-900 focus:outline-none text-white focus:border-purple-400 leading-relaxed resize-none"
                    />
                  </div>

                  {/* Send Action */}
                  <button
                    onClick={() => {
                      if (!helpSubject.trim() || !helpMessage.trim()) {
                        triggerLocalAppToast("Please fill in the Subject and Request Details.");
                        return;
                      }
                      setIsSubmittingSupport(true);
                      triggerLocalAppToast("Transmitting telemetry support ticket to helpdesk...");
                      
                      setTimeout(() => {
                        setIsSubmittingSupport(false);
                        setHelpSubject("");
                        setHelpMessage("");
                        setShowHelpModal(false);
                        triggerLocalAppToast("✓ Helpdesk ticket received. Verification ID: #CREO-2026-X9. Expected response within 2 hours!");
                      }, 1250);
                    }}
                    disabled={isSubmittingSupport}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 font-display font-semibold text-xs text-white uppercase tracking-wider shadow-lg hover:opacity-90 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmittingSupport ? (
                      <>
                        <span className="w-3.5 h-3.5 rounded-full border-2 border-white/20 border-t-white animate-spin" />
                        Syncing ticket registry...
                      </>
                    ) : (
                      "✉ Submit Support Ticket"
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================
          GLOBAL RESTRICTED ACCESS AUTHENTICATION MODAL
          ==================================================== */}
      {showAuthModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md transition-all">
          <div className="w-full max-w-md p-6 sm:p-8 rounded-3xl glass-panel border border-white/10 shadow-[0_0_50px_rgba(6,182,212,0.15)] relative overflow-hidden animate-fade-in text-left">
            {/* Top close button */}
            <button 
              onClick={() => {
                setShowAuthModal(false);
                setAuthErrorMsg("");
                setAuthSuccessMsg("");
              }}
              className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-purple-600 to-cyan-400 flex items-center justify-center text-white font-display font-bold text-sm">
                  C
                </div>
                <span className="font-display font-semibold text-[10px] tracking-wider text-cyan-400 uppercase">CREOVA OS COMMAND</span>
              </div>
              
              <h3 className="font-display font-bold text-xl text-white">
                {authMode === "login" ? "Access Flight Deck" : "Create Creator Profile"}
              </h3>
              
              {authErrorMsg && (
                <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/15 text-red-300 text-xs text-left">
                  {authErrorMsg}
                </div>
              )}

              {authSuccessMsg && (
                <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/15 text-emerald-300 text-xs text-center font-bold animate-pulse">
                  {authSuccessMsg}
                </div>
              )}

              {/* Modal tabs */}
              <div className="grid grid-cols-2 gap-2 border-b border-white/5 pb-2">
                <button
                  onClick={() => { setAuthMode("login"); setAuthErrorMsg(""); setAuthSuccessMsg(""); }}
                  className={`py-1 text-xs font-mono font-bold uppercase transition-colors select-none cursor-pointer ${authMode === "login" ? "text-cyan-400 border-b-2 border-cyan-400" : "text-slate-500 hover:text-slate-300"}`}
                >
                  Log In
                </button>
                <button
                  onClick={() => { setAuthMode("register"); setAuthErrorMsg(""); setAuthSuccessMsg(""); }}
                  className={`py-1 text-xs font-mono font-bold uppercase transition-colors select-none cursor-pointer ${authMode === "register" ? "text-purple-400 border-b-2 border-purple-400" : "text-slate-500 hover:text-slate-300"}`}
                >
                  Create Account
                </button>
              </div>

              {/* Login form inside modal */}
              {authMode === "login" && (
                <form onSubmit={handleLogin} className="space-y-3 pt-2 text-left">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-slate-400 uppercase font-bold block">Creator email address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-500" />
                      <input 
                        type="email" 
                        required
                        placeholder="e.g. you@creova.ai"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        className="w-full text-xs py-2.5 pl-9 pr-3 rounded-lg border border-white/10 bg-slate-900 focus:outline-none text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-slate-400 uppercase font-bold block">Secure security credentials</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-500" />
                      <input 
                        type="password" 
                        required
                        placeholder="Key access code..."
                        value={userPassword}
                        onChange={(e) => setUserPassword(e.target.value)}
                        className="w-full text-xs py-2.5 pl-9 pr-3 rounded-lg border border-white/10 bg-slate-900 focus:outline-none text-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-purple-600 font-display font-bold text-xs text-white uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.01] mt-2 cursor-pointer"
                  >
                    Authenticate Entry Code
                  </button>
                </form>
              )}

              {/* Register form inside modal */}
              {authMode === "register" && (
                <form onSubmit={handleRegister} className="space-y-3 pt-2 text-left">
                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-slate-400 uppercase font-bold block">Creator full name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-500" />
                      <input 
                        type="text" 
                        required
                        placeholder="e.g. Shivi Developer"
                        value={userFullName}
                        onChange={(e) => setUserFullName(e.target.value)}
                        className="w-full text-xs py-2.5 pl-9 pr-3 rounded-lg border border-white/10 bg-slate-900 focus:outline-none text-white focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[9px] font-mono text-slate-400 uppercase font-bold block">Email address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-500" />
                      <input 
                        type="email" 
                        required
                        placeholder="e.g. user@creova.ai"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                        className="w-full text-xs py-2.5 pl-9 pr-3 rounded-lg border border-white/10 bg-slate-900 focus:outline-none text-white focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
                      />
                    </div>
                  </div>

                   <div className="space-y-1">
                    <label className="text-[9px] font-mono text-slate-400 uppercase font-bold block">Secure password setting</label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-3.5 h-3.5 text-slate-500" />
                      <input 
                        type="password" 
                        required
                        placeholder="Create strong password..."
                        value={userPassword}
                        onChange={(e) => setUserPassword(e.target.value)}
                        className="w-full text-xs py-2.5 pl-9 pr-3 rounded-lg border border-white/10 bg-slate-900 focus:outline-none text-white focus:border-purple-400 focus:ring-1 focus:ring-purple-400"
                      />
                    </div>

                    {/* Strong Password Real-time Checklist */}
                    <div className="p-2.5 rounded-lg bg-slate-950/80 border border-white/5 space-y-1.5 mt-2.5">
                      <span className="text-[8px] font-mono text-slate-400 uppercase tracking-wider block font-semibold">Strong Password Requirements:</span>
                      <div className="grid grid-cols-2 gap-1.5 text-[9px]">
                        <div className="flex items-center gap-1.5">
                          <span className={userPassword.length >= 8 ? "text-emerald-400 font-bold" : "text-slate-550"}>
                            {userPassword.length >= 8 ? "✓" : "○"}
                          </span>
                          <span className={userPassword.length >= 8 ? "text-slate-300" : "text-slate-550"}>8+ characters</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={/[A-Z]/.test(userPassword) ? "text-emerald-400 font-bold" : "text-slate-550"}>
                            {/[A-Z]/.test(userPassword) ? "✓" : "○"}
                          </span>
                          <span className={/[A-Z]/.test(userPassword) ? "text-slate-300" : "text-slate-550"}>Uppercase (A-Z)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={/[a-z]/.test(userPassword) ? "text-emerald-400 font-bold" : "text-slate-550"}>
                            {/[a-z]/.test(userPassword) ? "✓" : "○"}
                          </span>
                          <span className={/[a-z]/.test(userPassword) ? "text-slate-300" : "text-slate-550"}>Lowercase (a-z)</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={/[0-9]/.test(userPassword) ? "text-emerald-400 font-bold" : "text-slate-550"}>
                            {/[0-9]/.test(userPassword) ? "✓" : "○"}
                          </span>
                          <span className={/[0-9]/.test(userPassword) ? "text-slate-300" : "text-slate-550"}>Number (0-9)</span>
                        </div>
                        <div className="flex items-center gap-1.5 col-span-2">
                          <span className={/[^A-Za-z0-9]/.test(userPassword) ? "text-emerald-400 font-bold" : "text-slate-550"}>
                            {/[^A-Za-z0-9]/.test(userPassword) ? "✓" : "○"}
                          </span>
                          <span className={/[^A-Za-z0-9]/.test(userPassword) ? "text-slate-300" : "text-slate-550"}>Special symbol (!@#$%^& etc.)</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 font-display font-bold text-xs text-white uppercase tracking-wider shadow-lg transition-transform hover:scale-[1.01] mt-2 cursor-pointer"
                  >
                    Establish Node Profile
                  </button>
                </form>
              )}

              {/* Alternating fast action line */}
              <div className="relative my-4 text-center select-none pt-2">
                <hr className="border-white/5" />
                <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#0C0F19] px-2 font-mono text-[9px] text-slate-500">OR IMMEDIATE DEMO TRY</span>
              </div>

              <button
                onClick={handleDemoLogin}
                className="w-full py-2.5 rounded-xl border border-cyan-500/30 hover:border-cyan-400 bg-cyan-950/20 text-cyan-350 font-mono text-[10px] text-center block transition-colors mt-2 cursor-pointer select-none"
              >
                🚀 Launch instant Presentation Mode (One Click)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Dynamic Ambient Toast Alerts overlay */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-[200] max-w-sm p-4 rounded-2xl bg-slate-950/90 border border-purple-500/30 shadow-[0_0_20px_rgba(139,92,246,0.2)] backdrop-blur-md flex items-center gap-3 text-left font-sans"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-500/20 to-cyan-500/10 border border-purple-400/30 flex items-center justify-center text-purple-300 shrink-0">
              <Sparkles className="w-4 h-4 text-purple-400" />
            </div>
            <div>
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block font-bold leading-none mb-1">CREOVA SYS // NOTIFY</span>
              <p className="text-xs text-slate-200 font-medium leading-relaxed">{toastMessage}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

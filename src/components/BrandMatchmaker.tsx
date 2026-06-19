import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { 
  Sparkles, 
  Heart, 
  X, 
  Star, 
  Award, 
  Flame, 
  Users, 
  TrendingUp, 
  Mail, 
  Copy, 
  Check, 
  ChevronRight, 
  HelpCircle, 
  Sliders, 
  Bot, 
  ArrowRight,
  Globe,
  MapPin,
  Clock
} from "lucide-react";

interface BrandMatchmakerProps {
  onDealSecured: (brandName: string, budget: string, payout: number) => void;
}

interface BrandCampaign {
  id: string;
  brandName: string;
  category: string;
  campaignType: string;
  campaignBudget: string;
  targetAudience: string;
  expectedReach: string;
  estEarnings: number;
  estEarningsLabel: string;
  logo: string;
  accent: string;
  glowColor: string;
  matchBreakdown: {
    audience: number;
    niche: number;
    budget: number;
    location: number;
  };
}

const BRAND_CAMPAIGNS: BrandCampaign[] = [
  {
    id: "nike-fit",
    brandName: "Nike India",
    category: "Fitness & Sportswear",
    campaignType: "AirMax Ignite Gen-Z Hook",
    campaignBudget: "₹40,000–₹80,000",
    targetAudience: "Gen-Z Active Communities",
    expectedReach: "250K Impression Loops",
    estEarnings: 68000,
    estEarningsLabel: "₹68,000 Est.",
    logo: "👟",
    accent: "from-purple-500 to-indigo-600",
    glowColor: "rgba(139, 92, 246, 0.4)",
    matchBreakdown: {
      audience: 91,
      niche: 88,
      budget: 85,
      location: 94
    }
  },
  {
    id: "sephora-glam",
    brandName: "Sephora Luxe",
    category: "Beauty & Skincare",
    campaignType: "Summer Glow Palette Luxe Showcase",
    campaignBudget: "₹60,000–₹1,20,000",
    targetAudience: "Aesthetic Makeup Lovers (18-34)",
    expectedReach: "480K Views Forecast",
    estEarnings: 95000,
    estEarningsLabel: "₹95,000 Est.",
    logo: "💄",
    accent: "from-pink-500 to-rose-600",
    glowColor: "rgba(236, 72, 153, 0.4)",
    matchBreakdown: {
      audience: 96,
      niche: 98,
      budget: 92,
      location: 89
    }
  },
  {
    id: "adobe-design",
    brandName: "Adobe Students",
    category: "Education & Tech Tools",
    campaignType: "Creative Suite Student Spark",
    campaignBudget: "₹25,000–₹50,000",
    targetAudience: "Young Digital Illustrators & Devs",
    expectedReach: "180K Targeted Clicks",
    estEarnings: 38000,
    estEarningsLabel: "₹38,000 Est.",
    logo: "🎨",
    accent: "from-cyan-500 to-blue-600",
    glowColor: "rgba(6, 182, 212, 0.4)",
    matchBreakdown: {
      audience: 87,
      niche: 92,
      budget: 95,
      location: 82
    }
  }
];

export default function BrandMatchmaker({ onDealSecured }: BrandMatchmakerProps) {
  // Creator info state (Sarah Johnson details)
  const [creatorName, setCreatorName] = useState("Sarah Johnson");
  const [creatorNiche, setCreatorNiche] = useState("Fashion | Beauty | Lifestyle");
  const [creatorFollowers, setCreatorFollowers] = useState("245K");
  const [creatorEngagement, setCreatorEngagement] = useState("7.8%");
  const [creatorViews, setCreatorViews] = useState("180K");
  const [brandMatches, setBrandMatches] = useState<any[]>([]);
  const [selectedBrand, setSelectedBrand] = useState<any>(null);

  // Matched brand campaign index
  const [activeBrandIndex, setActiveBrandIndex] = useState(0);
  const [swipeDirection, setSwipeDirection] = useState<"left" | "right" | "top" | null>(null);
  const [deckCompleted, setDeckCompleted] = useState(false);
  
  // Confetti generator, matchmaking trigger state
  const [isMatchmaking, setIsMatchmaking] = useState(false);
  const [securedDeals, setSecuredDeals] = useState<string[]>([]);
  
  // Custom Email generator states
  const [generatedEmailBody, setGeneratedEmailBody] = useState("");
  const [generatedEmailSubject, setGeneratedEmailSubject] = useState("");
  const [isGeneratingEmail, setIsGeneratingEmail] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [showEditor, setShowEditor] = useState(false);

  const currentBrand = BRAND_CAMPAIGNS[activeBrandIndex];

  // Auto recalculate default email whenever brand changes
  useEffect(() => {
    if (currentBrand) {
      regenerateEmailBody(currentBrand);
    }
  }, [activeBrandIndex, creatorName, creatorNiche]);

  const triggerMatchConfetti = () => {
    const duration = 2 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 25, spread: 360, ticks: 50, zIndex: 999 };

    function randomInRange(min: number, max: number) {
      return Math.random() * (max - min) + min;
    }

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      const particleCount = 45 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.15, 0.35), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.65, 0.85), y: Math.random() - 0.2 } });
    }, 200);
  };

  const handleActionSwipe = (direction: "left" | "right" | "save") => {
    if (deckCompleted || !currentBrand) return;

    if (direction === "right") {
      setSwipeDirection("right");
      triggerMatchConfetti();
      
      // Notify parent app (revenue state increment)
      setTimeout(() => {
        onDealSecured(currentBrand.brandName, currentBrand.campaignBudget, currentBrand.estEarnings);
        setSecuredDeals(prev => [...prev, currentBrand.id]);
        nextCard();
      }, 350);
    } else if (direction === "left") {
      setSwipeDirection("left");
      setTimeout(() => {
        nextCard();
      }, 350);
    } else {
      setSwipeDirection("top");
      setTimeout(() => {
        nextCard();
      }, 350);
    }
  };

  const nextCard = () => {
    setSwipeDirection(null);
    if (activeBrandIndex + 1 < BRAND_CAMPAIGNS.length) {
      setActiveBrandIndex(activeBrandIndex + 1);
    } else {
      setDeckCompleted(true);
    }
  };

  const resetDeck = () => {
    setActiveBrandIndex(0);
    setDeckCompleted(false);
    setSwipeDirection(null);
  };

  const triggerMatchmackingQuery = () => {
    setIsMatchmaking(true);
    setTimeout(() => {
      setIsMatchmaking(false);
      resetDeck();
    }, 1200);
  };

  const regenerateEmailBody = (brand: BrandCampaign) => {
    const greeting = `Hi ${brand.brandName} Team,`;
    const line1 = `I am ${creatorName}, a creator specializing in ${creatorNiche} with a hyper-engaged audience of over ${creatorFollowers} followers.`;
    const line2 = `My profile metrics reveal strong audience retention, with average reel views exceeding ${creatorViews} and an engagement rate of ${creatorEngagement}. Given your active campaign "${brand.campaignType}", my audience aligns seamlessly with your targeted market segment.`;
    const line3 = `I would love to explore a collaboration partnership for the proposed budget of ${brand.campaignBudget} to co-create viral content that drives real conversions.`;
    const closing = `Best Regards,\n${creatorName}`;

    setGeneratedEmailSubject(`Collaboration Opportunity // ${creatorName} × ${brand.brandName}`);
    setGeneratedEmailBody(`${greeting}\n\n${line1}\n\n${line2}\n\n${line3}\n\n${closing}`);
  };

  // Real LLM dynamic generation using developer server proxy endpoints if available, otherwise high-fidelity simulated loop
  const handleAIEmailGenerate = async () => {
    console.log("Button Clciked");
    const brandName =
  selectedBrand?.brand || currentBrand?.brandName || "Brand";
    if (!currentBrand) return;
    setIsGeneratingEmail(true);
    setIsCopied(false);

    try {
      // Call server proxy route or execute high fidelity fallback
      console.log("Button Clicked");
console.log("BEFORE FETCH");
      const response = await fetch("/api/coach/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          context: `Write a customized business sponsorships pitch email representing digital creator ${creatorName} (${creatorNiche}, ${creatorFollowers} followers) pitching ${currentBrand.brandName} for their campaign "${currentBrand.campaignType}". Keep it brief, professional, compelling, and ready to send.`,
          postType: "Outreach Pitch"
        })
      });

console.log("AFTER FETCH");
console.log(response);
      const data = await response.json();


console.log("DATA RECEIVED");
console.log(data);
console.log(data.captions);
console.log(data.captions[0]);
      
      if (data && data.captions && data.captions.length > 0) {
        // Formulate customized text using returned dynamic parameters
        const customizedLine = data.captions[0] || "Explore dynamic cosmic campaigns.";
        const bodyText = `Hi ${brandName} Team,\n\nI design high-impact ${creatorNiche} content for a community of ${creatorFollowers} creators. ${customizedLine}\n\nWith our peak ${creatorEngagement} engagement ratios and ${creatorViews} average reach, my audience overlaps beautifully with your focus on Gen-Z fashion, fitness, or modern tech tools.\n\nI'd love to review details for a potential collaboration with ${brandName} and execute high-converting deliverables inside your ${currentBrand.campaignBudget} range.\n\nBest Regards,\n${creatorName}`;

console.log("SETTING EMAIL");
console.log(bodyText);
setGeneratedEmailSubject(
  `Collaboration Opportunity // ${creatorName} × ${brandName}`
);
        setGeneratedEmailBody(bodyText);
      } else {
        // Fallback
        regenerateEmailBody(currentBrand);
      }
    } catch (e) {
      console.error(e);
      regenerateEmailBody(currentBrand);
    } finally {
      setIsGeneratingEmail(false);
      setShowEditor(true);
    }
  };

  const findBrandMatches = async () => {
  try {
    const response = await fetch("/api/brand-match", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        niche: creatorNiche,
        followers: creatorFollowers,
        engagement: creatorEngagement,
      }),
    });

    const data = await response.json();

    console.log("BRAND MATCH RESULT");
    console.log(data);
    const cleaned = data.result
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

const matches = JSON.parse(cleaned);

setBrandMatches(matches);

console.log(matches);

  } catch (error) {
    console.error(error);
  }
};

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`Subject: ${generatedEmailSubject}\n\n${generatedEmailBody}`);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  // Average score breakdown helper
  const calculateAverageScore = () => {
    if (!currentBrand) return 95;
    const { audience, niche, budget, location } = currentBrand.matchBreakdown;
    return Math.round((audience + niche + budget + location) / 4);
  };

  return (
    <div className="space-y-8 w-full max-w-7xl mx-auto pb-12">
      
      {/* Title & Floating Particle Contextual Intro */}
      <div className="relative p-6 rounded-3xl bg-slate-950/40 border border-white/5 overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-cyan-500/5 blur-xl pointer-events-none" />
        <div className="relative z-10 space-y-2 max-w-xl">
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 rounded-md bg-purple-500/20 text-purple-400 font-mono text-[9px] font-bold tracking-wider uppercase">
              SYS STATUS // ENGAGED
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="text-slate-400 font-mono text-[9px] font-bold">MATCHMAKING LEVEL 3</span>
          </div>
          <h2 className="font-display font-black text-2xl lg:text-3xl text-white tracking-tight leading-tight">
            Brand Matchmaking AI
          </h2>
          <p className="text-xs text-slate-400 font-light leading-relaxed">
            Harness Creova’s neural mapping algorithms to correlate your unique demographic loops with sponsorship parameters. Swipe, draft, and secure automated contracts securely.
          </p>
        </div>
        
        {/* Trigger/Reset engine CTA */}
        <button
          onClick={triggerMatchmackingQuery}
          disabled={isMatchmaking}
          className="relative z-10 font-mono text-xs font-bold uppercase tracking-wider py-3 px-5 rounded-xl bg-slate-900 border border-white/10 hover:border-purple-500/30 text-slate-300 hover:text-white transition-all cursor-pointer flex items-center justify-center gap-2 w-full md:w-auto shadow-inner select-none active:scale-95"
        >
          {isMatchmaking ? (
            <>
              <div className="w-3.5 h-3.5 rounded-full border-2 border-purple-400 border-t-transparent animate-spin" />
              Recalibrating Models...
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              Recalibrate Match Engine
            </>
          )}
        </button>
      </div>

      {/* Main Grid: Profiles, Match Engine, Swiper, Outreach */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
        
        {/* ====================================================
            LEFT FIELD: SECTION 1 - CREATOR PROFILE (1/3 Width)
            ==================================================== */}
        <div className="lg:col-span-4 space-y-6">
          <div className="relative rounded-3xl glass-panel border border-white/10 overflow-hidden shadow-2xl bg-slate-950/40 p-6 text-left group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-purple-500/10 transition-all duration-500" />
            
            {/* Header with Edit form trigger */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2">
                <Sliders className="w-3 h-3 text-purple-400" />
                SYS_PROFILE // REGISTRY
              </span>
              <span className="text-[9px] font-mono text-cyan-400 font-bold bg-cyan-950/30 border border-cyan-500/10 px-2 py-0.5 rounded-md">
                AUTO_VERIFIED
              </span>
            </div>

            {/* Profile Hero image and name */}
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-500 to-cyan-500 p-[2px] shadow-lg">
                  <div className="w-full h-full rounded-[14px] bg-slate-950 flex items-center justify-center text-2xl font-mono">
                    🌌
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-cyan-400 border-2 border-slate-950 flex items-center justify-center text-[8px] font-mono font-bold text-slate-950">
                  ⚡
                </div>
              </div>
              <div>
                <input
                  type="text" 
                  value={creatorName}
                  onChange={(e) => setCreatorName(e.target.value)}
                  className="font-display font-extrabold text-lg text-white bg-transparent border-b border-transparent hover:border-white/10 focus:border-purple-400 focus:outline-none transition-all py-0.5"
                  title="Click to edit name"
                />
                <input 
                  type="text" 
                  value={creatorNiche}
                  onChange={(e) => setCreatorNiche(e.target.value)}
                  className="text-xs text-slate-400 mt-0.5 bg-transparent border-b border-transparent hover:border-white/10 focus:border-purple-400 focus:outline-none transition-all w-full leading-tight"
                  title="Click to edit niches"
                />
              </div>
            </div>

            {/* Crucial Metrics Row */}
            <div className="grid grid-cols-2 gap-4 bg-slate-900/30 border border-white/5 rounded-2xl p-4 mb-6">
              <div>
                <span className="text-[9px] font-mono text-slate-500 block uppercase leading-none">TOTAL FOLLOWERS</span>
                <input 
                  type="text" 
                  value={creatorFollowers}
                  onChange={(e) => setCreatorFollowers(e.target.value)}
                  className="text-lg font-mono font-extrabold text-white mt-1.5 bg-transparent border-b border-transparent hover:border-white/10 focus:border-purple-400 focus:outline-none transition-all w-full leading-none"
                />
              </div>
              <div>
                <span className="text-[9px] font-mono text-slate-500 block uppercase leading-none">ENGAGEMENT RATE</span>
                <input 
                  type="text" 
                  value={creatorEngagement}
                  onChange={(e) => setCreatorEngagement(e.target.value)}
                  className="text-lg font-mono font-extrabold text-cyan-400 mt-1.5 bg-transparent border-b border-transparent hover:border-white/10 focus:border-purple-400 focus:outline-none transition-all w-full leading-none"
                />
              </div>
            </div>
            <button
  onClick={findBrandMatches}
  className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold"
>
  Find Best Brand Matches
</button>
{brandMatches.length > 0 && (
  <div className="mt-4 space-y-3">
    <h3 className="text-white font-bold text-lg">
      AI Recommended Brands
    </h3>

    {brandMatches.map((match, index) => (
      <div
        key={index}
        className="p-4 rounded-xl bg-slate-900 border border-white/10"
      >
        {/* Brand Header */}
        <div className="flex justify-between items-center">
          <h4 className="font-bold text-white text-lg">
            {match.brand}
          </h4>

          <span className="text-cyan-400 font-bold text-lg">
            {match.score}%
          </span>
        </div>

        {/* Reason */}
        <p className="text-sm text-slate-400 mt-3">
          {match.reason}
        </p>

        {/* Match Bars */}
        <div className="mt-4 space-y-3">

          {/* Audience Match */}
          <div>
            <div className="flex justify-between text-xs text-slate-300">
              <span>Audience Match</span>
              <span>{match.score}%</span>
            </div>

            <div className="h-2 bg-slate-800 rounded-full mt-1">
              <div
                className="h-2 bg-purple-500 rounded-full"
                style={{ width: `${match.score}%` }}
              />
            </div>
          </div>

          {/* Brand Fit */}
          <div>
            <div className="flex justify-between text-xs text-slate-300">
              <span>Brand Fit</span>
              <span>{Math.max(match.score - 3, 85)}%</span>
            </div>

            <div className="h-2 bg-slate-800 rounded-full mt-1">
              <div
                className="h-2 bg-cyan-500 rounded-full"
                style={{ width: `${Math.max(match.score - 3, 85)}%` }}
              />
            </div>
          </div>

        </div>

        {/* Generate Pitch Button */}
        <button
          onClick={() => {
            setSelectedBrand(match);
            handleAIEmailGenerate();
          }}
          className="mt-4 w-full py-2 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold hover:opacity-90 transition"
        >
          Generate Pitch
        </button>

      </div>
    ))}
  </div>
)}

            {/* Additional Audience Metadata demographics */}
            <div className="space-y-4">
              <span className="text-[9px] font-mono text-slate-500 font-bold tracking-wider block uppercase">
                AUDIENCE DEMOGRAPHICS
              </span>

              {/* Age block */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">Audience Age Distribution</span>
                  <span className="text-white">18–24 Year Olds</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-purple-500 to-cyan-500" style={{ width: "55%" }} />
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-slate-300 w-8 text-right">55%</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full rounded-full bg-slate-700" style={{ width: "35%" }} />
                  </div>
                  <span className="text-[10px] font-mono font-semibold text-slate-400 w-8 text-right">35%</span>
                </div>
                <span className="text-[9px] font-mono text-slate-500 italic block">Secondary peak at 25–34 Segment (35%)</span>
              </div>

              {/* Gender representation */}
              <div className="pt-2 border-t border-white/5 space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-400">Gender Dynamics</span>
                  <div className="flex gap-2">
                    <span className="text-pink-400">♀ Female (72%)</span>
                    <span className="text-blue-400">♂ Male (28%)</span>
                  </div>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden flex">
                  <div className="h-full bg-pink-500" style={{ width: "72%" }} />
                  <div className="h-full bg-indigo-500" style={{ width: "28%" }} />
                </div>
              </div>

              {/* Locations, Average views */}
              <div className="pt-3 border-t border-white/5 grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-slate-500 block uppercase">TOP LOCATIONS</span>
                  <div className="flex items-center gap-1 text-slate-300 font-medium">
                    <Globe className="w-3 h-3 text-purple-400" />
                    <span className="text-xs truncate">India, USA, UK</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] font-mono text-slate-500 block uppercase">AVG REEL VIEWS</span>
                  <div className="flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    <input 
                      type="text" 
                      value={creatorViews}
                      onChange={(e) => setCreatorViews(e.target.value)}
                      className="text-xs font-mono font-bold text-white bg-transparent border-b border-transparent hover:border-white/10 focus:border-purple-400 focus:outline-none transition-all w-16"
                    />
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* ====================================================
            CENTER/RIGHT FIELD: SECTION 2 & 3 - MATCH ENGINE & DISCOVERY
            ==================================================== */}
        <div className="lg:col-span-8 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            
            {/* SECTION 2: AI MATCH ANALYSIS PANEL (5/12) */}
            <div className="md:col-span-5 rounded-3xl glass-panel border border-white/10 p-5 bg-slate-950/40 relative overflow-hidden flex flex-col justify-between text-left">
              <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/5 to-purple-500/0 pointer-events-none" />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1.5">
                    <Bot className="w-3.5 h-3.5 text-cyan-400" />
                    AI MATCH ANALYSIS
                  </span>
                  <span className="flex h-2 w-2 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                  </span>
                </div>

                {/* Score Glowing Radial circle */}
                <div className="py-6 flex flex-col items-center justify-center relative">
                  <div className="relative w-36 h-36 rounded-full border-4 border-slate-900 flex flex-col items-center justify-center shadow-2xl bg-slate-950/80">
                    {/* Ring aura */}
                    <div className="absolute inset-0 rounded-full border border-purple-500/30 animate-pulse" />
                    <div className="absolute -inset-1 rounded-full border border-cyan-500/10 blur-[3px]" />
                    
                    <span className="text-4xl font-black font-mono bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                      {currentBrand ? `${calculateAverageScore()}%` : "95%"}
                    </span>
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-purple-300 mt-1">
                      Perfect Match
                    </span>
                  </div>
                  
                  <div className="mt-4 flex items-center gap-1 bg-slate-900/60 border border-white/5 py-1 px-3 rounded-full text-[10px] font-mono text-slate-300">
                    <Flame className="w-3 h-3 text-purple-400 fill-purple-400" />
                    <span>Extreme Compatability Surge</span>
                  </div>
                </div>

                {/* Matching factors */}
                <div className="space-y-2 pt-2 border-t border-white/5">
                  <span className="text-[8px] font-mono text-slate-500 font-bold tracking-wider block uppercase">CORE MATCHING MATRIX VALUES</span>
                  <div className="grid grid-cols-2 gap-1.5 text-[10px] font-mono text-slate-400">
                    <div className="flex items-center gap-1 p-1 rounded bg-slate-900/30 border border-white/5">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span className="truncate">Audience Sim</span>
                    </div>
                    <div className="flex items-center gap-1 p-1 rounded bg-slate-900/30 border border-white/5">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span className="truncate">Niche Compat</span>
                    </div>
                    <div className="flex items-center gap-1 p-1 rounded bg-slate-900/30 border border-white/5">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span className="truncate">Geog Align</span>
                    </div>
                    <div className="flex items-center gap-1 p-1 rounded bg-slate-900/30 border border-white/5">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span className="truncate">Budget Fit</span>
                    </div>
                    <div className="flex items-center gap-1 p-1 rounded bg-slate-900/30 border border-white/5">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span className="truncate">Safety Acc</span>
                    </div>
                    <div className="flex items-center gap-1 p-1 rounded bg-slate-900/30 border border-white/5">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span className="truncate">Campaign Hist</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* SECTION 3: DECK DISCOVERY TINDER SWIPER (7/12) */}
            <div className="md:col-span-7 rounded-3xl glass-panel border border-white/10 p-5 bg-slate-950/40 relative overflow-hidden flex flex-col justify-between text-left">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-purple-400" />
                    BRAND DECK SWIPER // DISCOVERY
                  </span>
                  
                  <span className="text-[10px] font-mono text-slate-400">
                    {!deckCompleted && currentBrand ? `${activeBrandIndex + 1} of ${BRAND_CAMPAIGNS.length}` : "Finished"}
                  </span>
                </div>

                {/* Tinder Swiper Display Card */}
                <div className="relative h-[256px] w-full flex items-center justify-center select-none overflow-hidden rounded-2xl">
                  
                  <AnimatePresence mode="wait">
                    {!deckCompleted && currentBrand ? (
                      <motion.div
                        key={currentBrand.id}
                        initial={{ scale: 0.95, opacity: 0, y: 10 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ 
                          x: swipeDirection === "left" ? -400 : swipeDirection === "right" ? 400 : swipeDirection === "top" ? 0 : 0,
                          y: swipeDirection === "top" ? -400 : 0,
                          rotate: swipeDirection === "left" ? -25 : swipeDirection === "right" ? 25 : 0, 
                          opacity: 0,
                          transition: { duration: 0.3 }
                        }}
                        className={`w-full h-full bg-gradient-to-b from-slate-900/80 to-slate-950/95 border border-white/10 rounded-2xl p-5 flex flex-col justify-between relative shadow-2xl`}
                        style={{
                          boxShadow: `0 10px 30px -5px ${currentBrand.glowColor}`
                        }}
                      >
                        {/* Swipe indicator label overlay */}
                        {swipeDirection === "right" && (
                          <div className="absolute inset-0 bg-emerald-500/20 border-2 border-emerald-500 rounded-2xl flex items-center justify-center font-mono font-black text-2xl text-emerald-400 uppercase tracking-widest z-30">
                            INTERESTED ❤️
                          </div>
                        )}
                        {swipeDirection === "left" && (
                          <div className="absolute inset-0 bg-rose-500/20 border-2 border-rose-500 rounded-2xl flex items-center justify-center font-mono font-black text-2xl text-rose-400 uppercase tracking-widest z-30">
                            SKIP ❌
                          </div>
                        )}
                        {swipeDirection === "top" && (
                          <div className="absolute inset-0 bg-cyan-500/20 border-2 border-cyan-500 rounded-2xl flex items-center justify-center font-mono font-black text-2xl text-cyan-400 uppercase tracking-widest z-30">
                            SAVED ⭐
                          </div>
                        )}

                        {/* Top detail indicator */}
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-mono py-1 px-2.5 rounded bg-white/5 border border-white/5 text-slate-300 font-semibold flex items-center gap-1">
                            {currentBrand.logo} {currentBrand.category}
                          </span>
                          <span className="text-xs font-mono font-bold text-cyan-400">
                            Goal Match: {calculateAverageScore()}%
                          </span>
                        </div>

                        {/* Brand Main Showcase info block */}
                        <div className="flex items-center gap-4 my-2.5">
                          <div className={`w-14 h-14 rounded-xl bg-gradient-to-tr ${currentBrand.accent} flex items-center justify-center text-3xl shadow-lg border border-white/5`}>
                            {currentBrand.logo}
                          </div>
                          <div className="text-left flex-1 min-w-0">
                            <h4 className="text-lg font-display font-black text-white leading-snug truncate">
                              {currentBrand.brandName}
                            </h4>
                            <p className="text-xs text-purple-300 font-mono font-medium truncate">
                              {currentBrand.campaignType}
                            </p>
                          </div>
                        </div>

                        {/* Middle detailed metadata ledger stats */}
                        <div className="bg-slate-950/60 p-3 rounded-xl border border-white/5 grid grid-cols-2 gap-2 text-[10px] font-mono">
                          <div className="text-left space-y-0.5">
                            <span className="text-slate-500 text-[8px] uppercase font-bold block">Campaign Budget Range</span>
                            <span className="text-white font-semibold truncate block">{currentBrand.campaignBudget}</span>
                          </div>
                          <div className="text-left space-y-0.5">
                            <span className="text-slate-500 text-[8px] uppercase font-bold block">Target Audience Segment</span>
                            <span className="text-cyan-400 font-semibold truncate block">{currentBrand.targetAudience}</span>
                          </div>
                          <div className="text-left space-y-0.5 pt-1.5 border-t border-white/5">
                            <span className="text-slate-500 text-[8px] uppercase font-bold block">Expected Reach / KPI</span>
                            <span className="text-slate-300 truncate block">{currentBrand.expectedReach}</span>
                          </div>
                          <div className="text-left space-y-0.5 pt-1.5 border-t border-white/5">
                            <span className="text-slate-500 text-[8px] uppercase font-bold block">Your Est. Payout</span>
                            <span className="text-emerald-400 font-bold truncate block">{currentBrand.estEarningsLabel}</span>
                          </div>
                        </div>

                      </motion.div>
                    ) : (
                      <motion.div
                        key="empty"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="w-full h-full bg-slate-950/20 border border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center p-6 text-center"
                      >
                        <div className="w-12 h-12 rounded-full border border-purple-500/20 bg-purple-500/5 flex items-center justify-center mb-3">
                          <Sparkles className="w-6 h-6 text-purple-400" />
                        </div>
                        <h5 className="font-display font-bold text-white text-sm">Campaign Pipeline Exhausted</h5>
                        <p className="text-[11px] text-slate-400 mt-1 max-w-[200px] leading-relaxed">
                          All potential sponsor nodes matched! Recalibrate parameters or click below to reset.
                        </p>
                        <button
                          onClick={resetDeck}
                          className="mt-4 py-1.5 px-3 rounded-lg border border-white/10 text-[10px] font-mono uppercase text-cyan-400 hover:text-cyan-300 cursor-pointer"
                        >
                          Rehydrate Sponsor Deck
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>

                {/* Swiping deck footer buttons: Interested ❤️, Skip ❌, Save ⭐ */}
                {!deckCompleted && currentBrand && (
                  <div className="flex items-center justify-center gap-5 pt-2">
                    
                    {/* Skip button Left */}
                    <button
                      onClick={() => handleActionSwipe("left")}
                      className="group p-3.5 rounded-full bg-slate-900 hover:bg-rose-950/45 border border-white/5 hover:border-rose-500/30 text-slate-400 hover:text-rose-400 transition-all duration-300 active:scale-90 cursor-pointer select-none"
                      title="Skip sponsorship deal"
                    >
                      <X className="w-5 h-5 text-rose-500" />
                    </button>

                    {/* Laser Save Custom Action Center button */}
                    <button
                      onClick={() => handleActionSwipe("save")}
                      className="group px-4 py-2.5 rounded-xl bg-slate-900 border border-white/5 hover:border-cyan-500/30 text-[11px] font-mono text-cyan-400 font-extrabold uppercase tracking-widest transition-all duration-300 flex items-center gap-1.5 cursor-pointer active:scale-95"
                      title="Save campaign proposal"
                    >
                      <Star className="w-3.5 h-3.5 fill-cyan-400/20" />
                      Save ⭐
                    </button>

                    {/* Interested button Right */}
                    <button
                      onClick={() => handleActionSwipe("right")}
                      className="group p-3.5 rounded-full bg-slate-900 hover:bg-emerald-950/45 border border-white/5 hover:border-emerald-500/30 text-slate-400 hover:text-emerald-400 transition-all duration-300 active:scale-90 cursor-pointer select-none"
                      title="Confirm sponsorship interest"
                    >
                      <Heart className="w-5 h-5 text-emerald-400 fill-emerald-400" />
                    </button>

                  </div>
                )}

              </div>
            </div>

          </div>

          {/* AI MATCH COMPATIBILITIES SPLIT METRICS (BARS) */}
          {!deckCompleted && currentBrand && (
            <div className="p-5 rounded-3xl glass-panel border border-white/10 bg-slate-950/30 text-left space-y-4">
              <span className="text-[9px] font-mono text-slate-500 font-bold uppercase tracking-widest block">
                COMPATIBILITY BREAKDOWN // ANALYSING {currentBrand.brandName.toUpperCase()}
              </span>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Audience Match bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Audience Demographic Alignment</span>
                    <span className="text-purple-400 font-bold">{currentBrand.matchBreakdown.audience}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full rounded-full bg-purple-500" style={{ width: `${currentBrand.matchBreakdown.audience}%` }} />
                  </div>
                </div>

                {/* Niche Match bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Niche Category Compatibility</span>
                    <span className="text-pink-400 font-bold">{currentBrand.matchBreakdown.niche}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full rounded-full bg-pink-500" style={{ width: `${currentBrand.matchBreakdown.niche}%` }} />
                  </div>
                </div>

                {/* Budget Match bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Budget Compatibility Weight</span>
                    <span className="text-emerald-400 font-bold">{currentBrand.matchBreakdown.budget}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full rounded-full bg-emerald-500" style={{ width: `${currentBrand.matchBreakdown.budget}%` }} />
                  </div>
                </div>

                {/* Location match bar */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Geographic Placement Match</span>
                    <span className="text-cyan-400 font-bold">{currentBrand.matchBreakdown.location}%</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-900 overflow-hidden">
                    <div className="h-full rounded-full bg-cyan-500" style={{ width: `${currentBrand.matchBreakdown.location}%` }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ====================================================
              SECTION 4 & 5: AI RECOMMENDATIONS & EMAIL OUTREACH
              ==================================================== */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            
            {/* SECTION 4 Panel: AI RECOMMENDING MATCH CHATBOT CHAT (5/12) */}
            <div className="md:col-span-12 lg:col-span-5 rounded-3xl glass-panel border border-white/10 p-5 bg-slate-950/40 relative overflow-hidden flex flex-col justify-between text-left">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="p-1 px-2.5 rounded-md bg-purple-500/20 text-purple-400 font-mono text-[9px] font-bold tracking-wider uppercase">
                    🤖 AI Match Assistant
                  </div>
                </div>

                <div className="space-y-3.5 pt-1.5">
                  {/* Suggestion 1 Sephora */}
                  <div className="p-3 bg-slate-900/40 border-l-2 border-purple-500 rounded-r-xl space-y-1 text-xs">
                    <p className="text-slate-400 font-light leading-relaxed">
                      "Your audience overlaps <strong className="text-purple-300 font-medium">91%</strong> with Sephora's target demographic core market."
                    </p>
                  </div>

                  {/* Suggestion 2 Nike */}
                  <div className="p-3 bg-slate-900/40 border-l-2 border-pink-500 rounded-r-xl space-y-1 text-xs">
                    <p className="text-slate-400 font-light leading-relaxed">
                      "Nike fitness campaigns previously generated <strong className="text-pink-300 font-medium">32%</strong> higher engagement rates among similar channels."
                    </p>
                  </div>

                  {/* Suggestion 3 Adobe */}
                  <div className="p-3 bg-slate-900/40 border-l-2 border-cyan-500 rounded-r-xl space-y-1 text-xs">
                    <p className="text-slate-400 font-light leading-relaxed">
                      "Adobe Student sponsorship proposals could increase your active ledger by <strong className="text-cyan-300 font-medium">₹45,000</strong> next month."
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Button: Generate outreach */}
              {!deckCompleted && currentBrand && (
                <button
                  onClick={handleAIEmailGenerate}
                  disabled={isGeneratingEmail}
                  className="mt-6 w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:opacity-90 font-display font-bold text-xs text-white uppercase tracking-wider shadow-lg hover:shadow-purple-500/10 active:scale-95 transition-all cursor-pointer select-none flex items-center justify-center gap-2"
                >
                  {isGeneratingEmail ? (
                    <>
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      Generating Custom Pitch...
                    </>
                  ) : (
                    <>
                      <Mail className="w-4 h-4 text-purple-200" />
                      Generate Outreach Email
                    </>
                  )}
                </button>
              )}
            </div>

            {/* SECTION 5 Panel: SMART EMAIL GENERATOR DISPLAY (7/12) */}
            <div className="md:col-span-12 lg:col-span-7 rounded-3xl glass-panel border border-white/10 p-5 bg-slate-950/40 relative overflow-hidden flex flex-col justify-between text-left">
              <div className="space-y-4 w-full">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                    SMART EMAIL GENERATOR
                  </span>
                  
                  {securedDeals.length > 0 && (
                    <span className="text-[9px] font-mono text-emerald-400 font-extrabold flex items-center gap-1 bg-emerald-950/30 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                      ✓ Active Pitch Queue
                    </span>
                  )}
                </div>

                {/* Email Fields */}
                <div className="bg-slate-950/90 border border-white/10 rounded-2xl p-4 space-y-3 font-mono text-[11px] leading-relaxed relative">
                  
                  {/* Subject */}
                  <div className="flex items-start pb-2 border-b border-white/5 gap-2">
                    <span className="text-slate-500 w-14 font-extrabold flex-shrink-0">Subject:</span>
                    <input 
                      type="text"
                      className="text-slate-200 bg-transparent outline-none focus:text-white w-full select-all font-mono text-[11px]"
                      value={generatedEmailSubject}
                      onChange={(e) => setGeneratedEmailSubject(e.target.value)}
                    />
                  </div>

                  {/* Body Text Area */}
                  <div className="space-y-1 pt-1">
                    <span className="text-slate-500 font-extrabold block mb-1">Email Body:</span>
                    <textarea 
                      rows={8}
                      className="text-slate-300 bg-transparent outline-none focus:text-white w-full select-all font-mono text-[11px] leading-relaxed resize-none bg-slate-900/20 p-2.5 rounded-lg border border-white/5 border-dashed"
                      value={generatedEmailBody}
                      onChange={(e) => setGeneratedEmailBody(e.target.value)}
                    />
                  </div>

                  {/* Dynamic glow decoration based on current brand */}
                  <div className="absolute bottom-2 right-2 text-[8px] text-slate-600">
                    ESCROW ENHANCED // AUTO REGISTRY
                  </div>

                </div>

                {/* Controls: Copy and Custom status info */}
                <div className="flex items-center justify-between gap-4 pt-1">
                  <span className="text-[9px] text-slate-500 leading-relaxed max-w-[200px]">
                    Generated pitch is synchronized with database matching metrics. Customize directly by editing text above.
                  </span>

                  <button
                    onClick={copyToClipboard}
                    className="py-2.5 px-4 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-500/30 font-mono text-[10px] text-slate-300 hover:text-cyan-400 transition-colors uppercase tracking-widest flex items-center gap-2 cursor-pointer active:scale-95"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        Copied Pitch!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-slate-400" />
                        Copy Outreach
                      </>
                    )}
                  </button>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

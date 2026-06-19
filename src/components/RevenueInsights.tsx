import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Award, 
  Zap, 
  Sparkles, 
  Clock, 
  ArrowUpRight, 
  Check, 
  Copy, 
  ArrowRight, 
  Lock, 
  Unlock, 
  Calendar, 
  ChevronRight, 
  Coins, 
  MessageSquare, 
  Briefcase, 
  ShieldAlert, 
  Scale,
  Wand2,
  RefreshCw,
  HelpCircle,
  PiggyBank,
  RotateCcw
} from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import confetti from "canvas-confetti";

// DONUT CHART PIECES
interface BreakdownItem {
  name: string;
  value: number;
  percentage: number;
  color: string;
  icon: string;
}

const INITIAL_BREAKDOWN: BreakdownItem[] = [
  { name: "Brand Deals", value: 48000, percentage: 58, color: "#8B5CF6", icon: "🤝" },
  { name: "Affiliate Marketing", value: 18000, percentage: 22, color: "#06B6D4", icon: "🔗" },
  { name: "Ad Revenue", value: 12000, percentage: 15, color: "#EC4899", icon: "📺" },
  { name: "Digital Products", value: 4500, percentage: 5, color: "#F59E0B", icon: "📦" }
];

export default function RevenueInsights() {
  // --- GENERAL STATE ---
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [unlockedLosses, setUnlockedLosses] = useState<boolean>(false);
  const [activeRoadmapStep, setActiveRoadmapStep] = useState<number>(0);

  // --- SECTION 3: AI EARNINGS PREDICTOR STATE ---
  const [predFollowers, setPredFollowers] = useState<number>(250000);
  const [predEngagement, setPredEngagement] = useState<number>(7.8);
  const [predViews, setPredViews] = useState<number>(180000);
  const [predNiche, setPredNiche] = useState<string>("Education");
  const [predFrequency, setPredFrequency] = useState<number>(5);
  const [predLoading, setPredLoading] = useState<boolean>(false);
  
  // Predictor Outputs (Synchronized default values)
  const [predResult, setPredResult] = useState({
    monthlyRev: 120000,
    expectedDeals: 4,
    affiliateIncome: 25000,
    adRevenue: 18000,
    glowingPotential: 93
  });

  // --- SECTION 7: WHAT-IF SIMULATOR STATE ---
  // Starts at: Posts/Week=5, Engagement=7.8, BrandDeals=4
  // Target state: Posts/Week=8, Engagement=9.2, BrandDeals=7
  const [simFrequency, setSimFrequency] = useState<number>(5);
  const [simEngagement, setSimEngagement] = useState<number>(7.8);
  const [simBrandDeals, setSimBrandDeals] = useState<number>(4);

  // --- SECTION 8: AI NEGOTIATION ASSISTANT STATE ---
  const [brandOffer, setBrandOffer] = useState<number>(10000);
  const [negotiationTone, setNegotiationTone] = useState<"Executive" | "Creative Partner" | "Analytical">("Executive");
  const [generatedLetter, setGeneratedLetter] = useState<string>("");

  const [showCapitalSuite, setShowCapitalSuite] = useState<boolean>(false);

  // Sparkles particles tracker
  const [activeParticles, setActiveParticles] = useState<Array<{ id: number; left: string; top: string; delay: string; size: string }>>([]);

  useEffect(() => {
    // Generate some elegant background coordinates for particle simulation
    const items = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 95}%`,
      top: `${Math.random() * 90}%`,
      delay: `${Math.random() * 6}s`,
      size: `${Math.random() * 4 + 2}px`
    }));
    setActiveParticles(items);

    // Initial business roadmap auto scroll check
    const interval = setInterval(() => {
      setActiveRoadmapStep((prev) => (prev + 1) % 6);
    }, 5500);
    return () => clearInterval(interval);
  }, []);

  // --- ACTIONS & TRIGGERS ---

  // Trigger Section 3 Recalculation
  const handlePredictRevenue = () => {
    setPredLoading(true);
    setTimeout(() => {
      // Logic which maps input parameters to realistic, non-zero estimations
      const baseVal = (predViews * 0.15 * (predEngagement / 100)) + (predFollowers * 0.08);
      const nicheMultiplier = predNiche === "Tech & AI" ? 1.45 : predNiche === "Gaming & Hardware" ? 1.2 : predNiche === "Fashion" ? 1.3 : predNiche === "Travel & Life" ? 1.25 : 1.0;
      const freqMultiplier = 0.6 + (predFrequency * 0.08);
      
      const computedRev = Math.round(baseVal * nicheMultiplier * freqMultiplier * 4);
      const rawDeals = Math.min(10, Math.ceil(predFrequency * 0.8));
      const computedAffiliate = Math.round(computedRev * 0.22);
      const computedAd = Math.round(computedRev * 0.16);
      
      // Potential calculation caps at 98%
      const calculatedPotential = Math.min(98, Math.max(30, Math.round(75 + (predEngagement * 1.5) + (predFrequency * 1))));

      setPredResult({
        monthlyRev: computedRev,
        expectedDeals: rawDeals,
        affiliateIncome: computedAffiliate,
        adRevenue: computedAd,
        glowingPotential: calculatedPotential
      });
      setPredLoading(false);
      
      // Sound like visual feedback
      confetti({
        particleCount: 30,
        spread: 40,
        origin: { y: 0.8 },
        colors: ["#06B6D4", "#8B5CF6"]
      });
    }, 600000 / 1000); // Super fast calculation feeling
  };

  // Trigger Section 5 'Unlock missed opportunities'
  const handleUnlockOpportunities = () => {
    if (unlockedLosses) return;
    setUnlockedLosses(true);
    
    // Spark majestic confetti explosion
    confetti({
      particleCount: 120,
      spread: 75,
      origin: { y: 0.7 },
      colors: ["#EC4899", "#8B5CF6", "#06B6D4"]
    });
  };

  // Section 8 text pitch copy generator
  const triggerGenerateReply = () => {
    let emailText = "";
    
    if (negotiationTone === "Executive") {
      emailText = `Subject: Collaboration Rate Alignment - Sarah Johnson Portfolio\n\nDear Partnership Team,\n\nThank you for reaching out with an offer of ₹${brandOffer.toLocaleString()}. I would be absolutely thrilled to collaborate and feature your brand parameters to my highly engaged audience of 250,000+ educators and AI creators.\n\nBased on current performance stats, my content carries an average video reach of ${predViews.toLocaleString()} views with a premium 7.8% engagement score. To maintain appropriate alignment with market benchmarks (currently calculated at ₹18,000 per asset), I am happy to present a counter offer of ₹16,500 for a dedicated integrated Reel.\n\nAlternatively, we can lock in our high-value quarterly bundle package to maximize brand reach while optimizing cost. Let me know if we can align on this structure to move forward!\n\nBest regards,\nSarah Johnson (Creova Media Group)`;
    } else if (negotiationTone === "Creative Partner") {
      emailText = `Subject: Creative Partnership Scope Adjustment! ✨\n\nHey there!\n\nI really appreciate the proposal of ₹${brandOffer.toLocaleString()}! I've peeked into my current audience demographics and the interest indexes are buzzing for tech integrations right now.\n\nBecause I put heavy artistic effort into coding high-CTR thumbnails and crafting dedicated interactive video outlines, my standard custom asset rate is ₹18,000. \n\nI'd love to make this fit perfectly for both of us! If we meet in the middle at ₹16,500, I will throw in an additional secondary live story link with custom swipe-ups to boost conversions immediately.\n\nLet me know if this sounds like a win-win!\n\nWarmly,\nSarah`;
    } else {
      emailText = `Subject: Performance Metrics & Pricing Structure\n\nDear Partnerships Management,\n\nI am writing to review your proposed rate of ₹${brandOffer.toLocaleString()}.\n\nUnder our analytical feedback ledger, my channel delivers an audience retention spike that is 14% higher than typical average creators in the ${predNiche} category. Standard CTR metrics indicate that my average promotional segment generates optimized conversions estimated at ₹18,000 in absolute brand visibility.\n\nTo ensure appropriate ROAS (Return on Ad Spend) for your team, we suggest a firm baseline rate of ₹16,500. Under this structure, our detailed analytical post-campaign telemetry reports are included free of charge.\n\nOur full ledger outline is attached for your reference.\n\nSincerely,\nAnalytical Operations (Sarah Johnson Tech)`;
    }
    
    setGeneratedLetter(emailText);
    
    // Micro interaction check
    confetti({
      particleCount: 20,
      angle: 120,
      spread: 20,
      colors: ["#8B5CF6"]
    });
  };

  // Helper trigger to handle text copying
  const handleCopyText = () => {
    if (!generatedLetter) return;
    navigator.clipboard.writeText(generatedLetter);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  // RECALCULATE SIMULATOR OUTPUTS DYNAMICALLY ONLY
  // Default values: posts: 5, engagement: 7.8%, brand deals: 4 => ₹1.2L Rev, +8K followers
  // Scale dynamically to reflect formula user adjusted sliders
  // Target (posts: 8, engagement: 9.2%, brand deals: 7) => ₹2.4L Rev, +18K followers
  const simValMultiplier = (simFrequency / 5) * (simEngagement / 7.8) * (simBrandDeals / 4);
  const currentSimRev = 1.2 * simValMultiplier;
  const currentSimFollowers = Math.round(8.0 * (simFrequency / 5) * (simEngagement / 7.8) * 1.1);

  // Sparkline data mapping for mini overview cards
  const activePieBreakdown = unlockedLosses 
    ? [
        ...INITIAL_BREAKDOWN,
        { name: "Affiliate Restored", value: 8000, percentage: 8, color: "#10B981", icon: "✨" },
        { name: "Templates Restored", value: 12000, percentage: 11, color: "#F59E0B", icon: "📊" }
      ]
    : INITIAL_BREAKDOWN;

  const totalPieSum = activePieBreakdown.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="relative space-y-8 text-slate-100 font-sans pb-12 overflow-hidden">
      
      {/* FLOATING ORB PARTICLES BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {activeParticles.map((pt) => (
          <div
            key={pt.id}
            className="absolute rounded-full bg-purple-500/20 blur-[1px] animate-pulse"
            style={{
              left: pt.left,
              top: pt.top,
              width: pt.size,
              height: pt.size,
              animationDelay: pt.delay,
              animationDuration: "4s"
            }}
          />
        ))}
      </div>

      {/* HEADER HUD BAR */}
      <div className="relative z-10 p-6 rounded-3xl bg-slate-900/55 border border-white/5 backdrop-blur-xl shadow-2xl overflow-hidden group">
        <div className="absolute top-0 right-0 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-60 h-60 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 text-[9px] font-mono tracking-widest bg-pink-500/15 border border-pink-500/20 text-pink-300 rounded-full uppercase">
                Active Ledger Tracker
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping-slow" />
              <span className="text-[10px] font-mono text-emerald-400">Secure Vault Sync</span>
            </div>
            
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white">
              Revenue Insights
            </h1>
            <p className="text-xs font-light text-slate-400 max-w-2xl leading-relaxed">
              Transform content into predictable income with AI-powered monetization strategies. Unlock missed paths, negotiate agreements, and predict metrics within our futuristic Operating System.
            </p>
          </div>

          <div id="financial-hud-actions" className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <span className="text-[9px] font-mono text-slate-500 uppercase block">Total Net Worth</span>
              <span className="text-sm font-semibold font-mono text-emerald-400">₹{totalPieSum.toLocaleString()}</span>
            </div>
            <button
              onClick={() => {
                showToastNotification("Live Monetization Engines Synced!");
                confetti({ particleCount: 40, colors: ["#EC4899"] });
              }}
              className="p-2 w-10 h-10 rounded-xl bg-slate-950/60 hover:bg-slate-900 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white transition-all cursor-pointer"
              title="Sync Ledger"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* THREE COLUMN ROW GRID - SECTION 1 */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        
        {/* CARD 1: MONTHLY EARNINGS */}
        <div className="p-5 rounded-2xl bg-slate-950/70 border border-white/5 hover:border-purple-500/30 transition-all duration-300 shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400">
              <TrendingUp className="w-4 h-4" />
            </div>
            <span className="text-[9px] font-mono text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded border border-emerald-400/20 flex items-center gap-1">
              +18% Growth
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-medium">Monthly Earnings</span>
          <span className="text-2xl font-extrabold font-mono text-white mt-1.5 block">
            ₹{unlockedLosses ? "1,22,500" : "82,500"}
          </span>
          <p className="text-[10px] text-slate-500 mt-2 font-mono">
            {unlockedLosses ? "Included restored passive flows" : "Platform payouts + active sponsors"}
          </p>
        </div>

        {/* CARD 2: PROJECTED REVENUE */}
        <div className="p-5 rounded-2xl bg-slate-950/70 border border-white/5 hover:border-cyan-500/30 transition-all duration-300 shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Calendar className="w-4 h-4" />
            </div>
            <span className="text-[9px] font-mono text-slate-400 bg-slate-900 border border-white/10 px-2 py-0.5 rounded">
              Next Month
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-medium">Projected Revenue</span>
          <span className="text-2xl font-extrabold font-mono text-white mt-1.5 block">
            ₹{unlockedLosses ? "1.58L" : "1.15L"}
          </span>
          <p className="text-[10px] text-slate-500 mt-2 font-mono">
            Based on active campaign queues
          </p>
        </div>

        {/* CARD 3: PENDING PAYMENTS */}
        <div className="p-5 rounded-2xl bg-slate-950/70 border border-white/5 hover:border-pink-500/30 transition-all duration-300 shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-pink-500/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-lg bg-pink-500/10 border border-pink-500/20 text-pink-400">
              <Clock className="w-4 h-4" />
            </div>
            <span className="text-[9px] font-mono text-pink-400 bg-pink-500/5 px-2 py-0.5 rounded border border-pink-500/15">
              Net-15 Days
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-medium">Pending Payments</span>
          <span className="text-2xl font-extrabold font-mono text-white mt-1.5 block">
            ₹32,000
          </span>
          <p className="text-[10px] text-slate-500 mt-2 font-mono font-light">
            Escrow clearance pending approval
          </p>
        </div>

        {/* CARD 4: AI REVENUE SCORE */}
        <div className="p-5 rounded-2xl bg-slate-950/70 border border-white/5 hover:border-amber-500/30 transition-all duration-300 shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 rounded-full blur-xl pointer-events-none" />
          <div className="flex items-center justify-between mb-3">
            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <Award className="w-4 h-4" />
            </div>
            <span className="text-[9px] font-mono text-amber-400 bg-amber-500/5 px-2 py-0.5 rounded border border-amber-500/15">
              Grade A
            </span>
          </div>
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block font-medium">AI Revenue Score</span>
          <div className="flex items-baseline gap-1 mt-1.5">
            <span className="text-2xl font-extrabold font-mono text-white">{unlockedLosses ? "97" : "91"}</span>
            <span className="text-xs font-mono text-slate-500">/100</span>
          </div>
          <p className="text-[10px] text-slate-500 mt-2 font-mono">
            {unlockedLosses ? "Optimum monetization footprint!" : "Efficiency level is underperforming"}
          </p>
        </div>

      </div>

      {/* STAGE CONTAINER GRID: INTERACTIVE CHARTS & PREDICTOR */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7">

        {/* =========================================================
            SECTION 2: INTERACTIVE DONUT CHART & PERCENTAGES (6 COLS)
            ========================================================= */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-slate-950/60 border border-white/5 backdrop-blur-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-600/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-1 mb-5">
            <span className="text-[9px] font-mono text-slate-500 uppercase block">Channels distribution</span>
            <h3 className="font-display font-semibold text-white text-base">Interactive Earnings Breakdown</h3>
            <p className="text-[11px] text-slate-400 font-light">Interactive sectors of current monetization structures.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            
            {/* Recharts Pie chart layout */}
            <div className="sm:col-span-5 h-[190px] relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip
                    contentStyle={{
                      background: "#070B16",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "12px",
                      fontSize: "11px"
                    }}
                    formatter={(value: any) => [`₹${Number(value).toLocaleString()}`, "Amount"]}
                  />
                  <Pie
                    data={activePieBreakdown}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={75}
                    paddingAngle={3.5}
                    dataKey="value"
                  >
                    {activePieBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

              {/* Centered overall label HUD */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[8px] font-mono uppercase text-slate-500">Gross Total</span>
                <span className="text-xs font-bold font-mono text-slate-200">₹{(totalPieSum / 1000).toFixed(1)}k</span>
              </div>
            </div>

            {/* Percentages Ledger list detail */}
            <div className="sm:col-span-7 space-y-2.5">
              {activePieBreakdown.map((item, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center justify-between p-2 rounded-xl transition-all duration-200 bg-slate-900/30 border border-transparent hover:border-white/5 hover:bg-slate-900/60"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-sm shrink-0">{item.icon}</span>
                    <div className="min-w-0">
                      <span className="text-xs font-medium text-slate-200 block truncate">{item.name}</span>
                      <span className="text-[9px] font-mono text-slate-500 block leading-none">Net: ₹{item.value.toLocaleString()}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span 
                      className="text-xs font-bold font-mono px-2 py-0.5 rounded"
                      style={{ color: item.color, backgroundColor: `${item.color}10` }}
                    >
                      {unlockedLosses ? Math.round((item.value / totalPieSum) * 100) : item.percentage}%
                    </span>
                  </div>
                </div>
              ))}
            </div>

          </div>

          <div className="mt-5 pt-3.5 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-slate-500">
            <span>Ledger Audit Status: Verified</span>
            <span className="text-purple-400">₹{totalPieSum.toLocaleString()} total</span>
          </div>
        </div>

        {/* =========================================================
            SECTION 3: AI EARNINGS PREDICTOR & GAUGE (6 COLS)
            ========================================================= */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-slate-950/60 border border-white/5 backdrop-blur-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-0 w-32 h-32 bg-purple-600/5 rounded-full blur-2xl pointer-events-none" />
          
          <div>
            <span className="text-[9px] font-mono text-slate-500 uppercase block mb-1">Forecasting engine</span>
            <h3 className="font-display font-semibold text-white text-base">AI Earnings Predictor</h3>
            
            {/* INPUT CONTROLS */}
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div>
                <label className="text-[9px] font-mono text-slate-400 block mb-1 uppercase tracking-wider">Followers ({predFollowers.toLocaleString()})</label>
                <input
                  type="range"
                  min="10000"
                  max="1000000"
                  step="10000"
                  value={predFollowers}
                  onChange={(e) => setPredFollowers(Number(e.target.value))}
                  className="w-full accent-purple-500 h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div>
                <label className="text-[9px] font-mono text-slate-400 block mb-1 uppercase tracking-wider">Engagement Rate ({predEngagement}%)</label>
                <input
                  type="range"
                  min="1"
                  max="25"
                  step="0.1"
                  value={predEngagement}
                  onChange={(e) => setPredEngagement(Number(e.target.value))}
                  className="w-full accent-cyan-500 h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div>
                <label className="text-[9px] font-mono text-slate-400 block mb-1 uppercase tracking-wider">Avg Reel Views ({predViews.toLocaleString()})</label>
                <input
                  type="range"
                  min="5000"
                  max="1000000"
                  step="5000"
                  value={predViews}
                  onChange={(e) => setPredViews(Number(e.target.value))}
                  className="w-full accent-pink-500 h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div>
                <label className="text-[9px] font-mono text-slate-400 block mb-1 uppercase tracking-wider font-bold">Category Niche</label>
                <select
                  value={predNiche}
                  onChange={(e) => setPredNiche(e.target.value)}
                  className="w-full bg-slate-900 border border-white/5 rounded-lg py-1.5 px-2.5 text-xs text-slate-200 outline-none focus:border-purple-500/50"
                >
                  <option value="Education">Education</option>
                  <option value="Tech & AI">Tech & AI</option>
                  <option value="Gaming & Hardware">Gaming & Hardware</option>
                  <option value="Fashion">Fashion</option>
                  <option value="Travel & Life">Travel & Life</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="text-[9px] font-mono text-slate-400 block mb-1 uppercase tracking-wider">Posting Frequency: <span className="text-purple-400 font-bold">{predFrequency} posts / week</span></label>
                <input
                  type="range"
                  min="1"
                  max="21"
                  value={predFrequency}
                  onChange={(e) => setPredFrequency(Number(e.target.value))}
                  className="w-full accent-purple-500 h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer"
                />
              </div>

            </div>

            {/* PREDICT TRIGGER BUTTON */}
            <button
              onClick={handlePredictRevenue}
              disabled={predLoading}
              className="w-full mt-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 font-semibold text-xs text-white transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              {predLoading ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Calculating forecasting parameters...
                </>
              ) : (
                <>
                  <Wand2 className="w-3.5 h-3.5" />
                  Predict Revenue
                </>
              )}
            </button>
          </div>

          {/* AI PREDICTION HUD / RADIAL GAUGE DISPLAY */}
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-4 bg-slate-900/40 p-4 rounded-2xl border border-white/5">
            
            {/* Predictions List Outputs */}
            <div className="sm:col-span-8 grid grid-cols-2 gap-3 text-xs">
              <div className="col-span-2 p-2 rounded-xl bg-slate-950/50 border border-white/5">
                <span className="text-[8px] font-mono uppercase text-slate-500">Est. Monthly Revenue</span>
                <span className="text-base font-bold font-mono text-emerald-400 block mt-0.5">₹{(predResult.monthlyRev / 100000).toFixed(2)} Lakhs</span>
              </div>

              <div className="p-2 rounded-xl bg-slate-950/50 border border-white/5">
                <span className="text-[8px] font-mono uppercase text-slate-500">Expected Brand Deals</span>
                <span className="text-sm font-bold font-mono text-white block mt-0.5">{predResult.expectedDeals} Deals</span>
              </div>

              <div className="p-2 rounded-xl bg-slate-950/50 border border-white/5">
                <span className="text-[8px] font-mono uppercase text-slate-500">Affiliate Potential</span>
                <span className="text-sm font-bold font-mono text-cyan-400 block mt-0.5">₹{predResult.affiliateIncome.toLocaleString()}</span>
              </div>

              <div className="p-2 rounded-xl col-span-2 bg-slate-950/50 border border-white/5">
                <span className="text-[8px] font-mono uppercase text-slate-500">Ad Revenue potential</span>
                <span className="text-sm font-bold font-mono text-pink-400 block mt-0.5">₹{predResult.adRevenue.toLocaleString()}/month</span>
              </div>
            </div>

            {/* Glowing gauge representation */}
            <div className="sm:col-span-4 flex flex-col items-center justify-center p-2 rounded-xl bg-slate-950/40 border border-white/5">
              <span className="text-[8px] font-mono uppercase text-slate-500 text-center block mb-2 leading-tight">Income Potential</span>
              
              <div className="relative w-18 h-18 flex items-center justify-center">
                {/* SVG circular track background */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="36"
                    cy="36"
                    r="28"
                    fill="none"
                    stroke="rgba(255,255,255,0.04)"
                    strokeWidth="5.5"
                  />
                  <circle
                    cx="36"
                    cy="36"
                    r="28"
                    fill="none"
                    stroke="#8B5CF6"
                    strokeWidth="5.5"
                    strokeDasharray={175}
                    strokeDashoffset={175 - (175 * predResult.glowingPotential) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-1000 ease-out"
                    style={{ filter: "drop-shadow(0 0 4px rgba(139,92,246,0.6))" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-sm font-extrabold font-mono text-white leading-none">{predResult.glowingPotential}%</span>
                  <span className="text-[7px] text-purple-300 font-mono mt-0.5">Efficiency</span>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* MINIMAL COLLAPSIBLE ENVELOPE FOR ADVANCED GROWTH UTILITIES */}
      <div className="flex justify-center pt-8 pb-4 z-10 relative">
        <button
          onClick={() => setShowCapitalSuite(!showCapitalSuite)}
          className="py-3 px-6 rounded-2xl bg-slate-950/80 hover:bg-slate-900 border border-white/10 hover:border-pink-500/30 text-xs font-semibold text-slate-300 hover:text-white transition-all flex items-center gap-2 cursor-pointer shadow-lg"
          id="toggle-capital-suite-btn"
        >
          <TrendingUp className="w-4 h-4 text-pink-400" />
          {showCapitalSuite ? "Hide Advanced Growth & Negotiation Tools" : "Expand Advanced Growth Tools (Advisor recommendations, Missed leaks, What-If simulator, and email assistant)"}
          <RotateCcw className={`w-3.5 h-3.5 transition-transform duration-300 ${showCapitalSuite ? "rotate-180" : ""}`} />
        </button>
      </div>

      {showCapitalSuite && (
        <>
          {/* REVENUE ADVISOR & MISSED OPPORTUNITIES SECTION */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7">

        {/* =========================================================
            SECTION 4: AI MONETIZATION ADVISOR (7 COLS)
            ========================================================= */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-slate-950/60 border border-white/5 backdrop-blur-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono text-pink-400 uppercase tracking-widest font-bold">AI Advisor Alerts</span>
              <span className="px-2 py-0.5 bg-pink-500/10 border border-pink-500/15 rounded text-[10px] text-pink-300 font-mono">Live Recommendations</span>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-tr from-slate-900/80 to-purple-950/20 border border-white/5 flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-2xl shrink-0">
                🤖
              </div>
              <div className="space-y-1.5 flex-1 select-none">
                <h4 className="text-xs font-bold text-white uppercase font-mono tracking-wider">Creova Advisor Says:</h4>
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  "Sarah, analytics confirm <strong className="text-cyan-400 font-semibold">you are undercharging brands</strong> based on video retention rates. Adjust your benchmark price metrics immediately."
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-2">
                <span className="text-[8px] font-mono uppercase text-slate-500 block font-bold">Suggested Reel Rate</span>
                <span className="text-lg font-bold font-mono text-white block">₹18,000 / reel</span>
                <span className="text-[9px] text-pink-400 bg-pink-500/5 py-0.5 px-2 rounded border border-pink-500/10 block font-mono">Market Premium +14%</span>
              </div>

              <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-2">
                <span className="text-[8px] font-mono uppercase text-slate-500 block font-bold">Recommended Bundle offer</span>
                <span className="text-sm font-semibold text-slate-200 block">4 reels/month package</span>
                <span className="text-base font-extrabold font-mono text-emerald-400 block leading-tight">₹65,000 / Package</span>
              </div>

            </div>

            <div className="p-4 rounded-xl bg-slate-900/40 border border-white/5 space-y-2.5">
              <div className="flex justify-between items-center">
                <span className="text-[8px] font-mono uppercase text-slate-500 tracking-wider block font-bold">Audience High Interest Category</span>
                <span className="text-[10px] text-cyan-400 font-mono">Highly targeted</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {["AI Tools", "Productivity Apps", "Bootcamp Courses"].map((t) => (
                  <span key={t} className="text-[9.5px] font-mono px-2.5 py-1 rounded bg-slate-950/80 border border-white/10 text-slate-300">⚡ {t}</span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-purple-500/5 hover:bg-purple-500/10 border border-purple-500/10 transition-colors flex items-center justify-between">
              <div>
                <span className="text-[8px] font-mono uppercase text-purple-400 tracking-wider block font-bold font-semibold">Creator upsell recomendation</span>
                <h5 className="text-xs font-bold text-white mt-1">Launch Notion Custom Templates</h5>
              </div>
              <div className="text-right">
                <span className="text-[9px] font-mono text-slate-500 uppercase block">Est income</span>
                <span className="text-xs font-bold font-mono text-emerald-400">₹12,000/month</span>
              </div>
            </div>

          </div>
          
          <div className="mt-5 text-[10px] text-slate-500 font-mono text-right">
            Advisor matrix dynamic updates hourly
          </div>
        </div>

        {/* =========================================================
            SECTION 5: MISSED OPPORTUNITIES (5 COLS)
            ========================================================= */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-slate-950/60 border border-white/5 backdrop-blur-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[9px] font-mono text-amber-400 uppercase tracking-widest font-bold font-extrabold">Revenue leak detection</span>
              <ShieldAlert className="w-4 h-4 text-amber-400" />
            </div>

            <h3 className="font-display font-semibold text-white text-base">Missed Opportunities</h3>
            <p className="text-[11px] text-slate-400 font-light mt-1 mb-4">AI algorithms identified unmonetized pathways in your content loop.</p>

            <div className="space-y-3">
              
              {/* Opportunities list items */}
              <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-200 block">No affiliate links</span>
                  <span className="text-[10px] text-slate-400 font-light">Add custom gear listings</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono text-amber-500 block uppercase">Rev Leak</span>
                  <span className="text-xs font-mono font-bold text-slate-300">₹8,000/month</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-200 block">No digital products</span>
                  <span className="text-[10px] text-slate-400 font-light">Set up gumroad / stores</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono text-amber-500 block uppercase">Rev Leak</span>
                  <span className="text-xs font-mono font-bold text-slate-300">₹15,000/month</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold text-slate-200 block">No sponsorship package</span>
                  <span className="text-[10px] text-slate-400 font-light">Media kit deck missing</span>
                </div>
                <div className="text-right">
                  <span className="text-[9px] font-mono text-amber-500 block uppercase">Rev Leak</span>
                  <span className="text-xs font-mono font-bold text-slate-300">₹20,000/month</span>
                </div>
              </div>

            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-white/5">
            <button
              onClick={handleUnlockOpportunities}
              disabled={unlockedLosses}
              className={`w-full py-2.5 rounded-xl font-semibold text-xs text-center transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                unlockedLosses 
                  ? "bg-emerald-500/20 border border-emerald-500/30 text-emerald-300" 
                  : "bg-gradient-to-r from-amber-500 to-pink-500 hover:from-amber-400 hover:to-pink-400 text-white shadow-[0_0_15px_rgba(245,158,11,0.25)]"
              }`}
            >
              {unlockedLosses ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400 animate-bounce" />
                  Opportunities Reclaimed! +₹43k Sync Ready
                </>
              ) : (
                <>
                  <Unlock className="w-3.5 h-3.5" />
                  Unlock Revenue Opportunities
                </>
              )}
            </button>
          </div>

        </div>

      </div>

      {/* ROADMAP & WHAT-IF SIMULATOR */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7">

        {/* =========================================================
            SECTION 6: AI BUSINESS ROADMAP (12 COLS)
            ========================================================= */}
        <div className="lg:col-span-12 p-6 rounded-3xl bg-slate-950/60 border border-white/5 backdrop-blur-md relative overflow-hidden space-y-5">
          <div className="absolute top-0 right-0 w-[500px] h-[200px] bg-gradient-to-l from-purple-500/5 to-cyan-500/5 rounded-full blur-[110px] pointer-events-none" />
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest font-bold">Strategic Operations Matrix</span>
              <h3 className="font-display font-extrabold text-white text-lg mt-0.5">AI Business Roadmap</h3>
              <p className="text-[11px] text-slate-400 font-light">Milestone pipeline targeting ₹5 Lakhs recurring active monthly metrics.</p>
            </div>

            <div className="px-4 py-2 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-cyan-500/30 rounded-xl flex items-center gap-2.5">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Target Projected Rev:</span>
              <span className="text-sm font-bold font-mono text-cyan-400 tracking-wider">₹5 Lakhs/month</span>
            </div>
          </div>

          {/* ROADMAP TIMELINE TILES */}
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-4">
            
            {[
              { m: "Month 1", title: "Secure 3 Brand Deals", advice: "Pitch customized bundle packages to technology platforms using analytical media scripts." },
              { m: "Month 2", title: "Launch Affiliate Campaign", advice: "Embed structured product resources in link trees, utilizing 5-day promotional spikes." },
              { m: "Month 3", title: "Sell Digital Templates", advice: "Package productivity workflows into customized Notion packages for immediate download." },
              { m: "Month 4", title: "Create Paid Community", advice: "Open exclusive group cohorts on Discord, featuring coding walkthroughs and templates." },
              { m: "Month 5", title: "Launch Online Course", advice: "Build immersive cohorts containing structured education modules." },
              { m: "Month 6", title: "Hire Video Editor", advice: "Delegate editing processes to AmanEdits to optimize uploads and CTR outputs." }
            ].map((step, idx) => {
              const isActive = activeRoadmapStep === idx;
              return (
                <div
                  key={idx}
                  onClick={() => setActiveRoadmapStep(idx)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer select-none space-y-2 relative overflow-hidden ${
                    isActive 
                      ? "bg-gradient-to-b from-purple-900/30 to-slate-950 border-purple-500/50 shadow-[0_0_15px_rgba(139,92,246,0.15)]" 
                      : "bg-slate-900/40 border-white/5 hover:border-white/10"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`text-[9px] font-mono font-bold ${isActive ? "text-purple-400 animate-pulse" : "text-slate-500"}`}>{step.m}</span>
                    {isActive && <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />}
                  </div>
                  <h4 className={`text-xs font-bold leading-tight ${isActive ? "text-white" : "text-slate-300"}`}>{step.title}</h4>
                  <p className="text-[10px] text-slate-400 leading-relaxed font-light">{step.advice}</p>
                </div>
              );
            })}

          </div>

        </div>

      </div>

      {/* WHAT IF SIMULATOR & NEGOTIATION ASSISTANT */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7">

        {/* =========================================================
            SECTION 7: WHAT-IF SIMULATOR (6 COLS)
            ========================================================= */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-slate-950/60 border border-white/5 backdrop-blur-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-4">
            <div>
              <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest block font-bold font-extrabold">Interactive growth simulation</span>
              <h3 className="font-display font-semibold text-white text-base">What-If Growth Simulator</h3>
              <p className="text-[11px] text-slate-400 font-light">Instantly calculate metric cascades using sliding user parameters.</p>
            </div>

            {/* Simulated Sliders */}
            <div className="space-y-3 p-4 bg-slate-900/40 rounded-2xl border border-white/5">
              
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">Posts per week</span>
                  <span className="text-cyan-400 font-bold">5 → {simFrequency}</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="15"
                  step="1"
                  value={simFrequency}
                  onChange={(e) => setSimFrequency(Number(e.target.value))}
                  className="w-full accent-cyan-500 h-1 bg-slate-950 rounded appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">Audience Engagement</span>
                  <span className="text-purple-400 font-bold">7.8% → {simEngagement}%</span>
                </div>
                <input
                  type="range"
                  min="7.8"
                  max="15.0"
                  step="0.2"
                  value={simEngagement}
                  onChange={(e) => setSimEngagement(Number(e.target.value))}
                  className="w-full accent-purple-500 h-1 bg-slate-950 rounded appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">Monthly Brand Deals</span>
                  <span className="text-pink-400 font-bold">4 → {simBrandDeals}</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="10"
                  step="1"
                  value={simBrandDeals}
                  onChange={(e) => setSimBrandDeals(Number(e.target.value))}
                  className="w-full accent-pink-500 h-1 bg-slate-950 rounded appearance-none cursor-pointer"
                />
              </div>

            </div>

            {/* Recalculated dynamic cards layout comparing before/after */}
            <div className="grid grid-cols-2 gap-4">
              
              <div className="p-3.5 rounded-xl bg-slate-950 border border-white/5 space-y-1 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-slate-500 uppercase font-bold">Recalculated Monthly Revenue</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono text-slate-400 line-through">₹1.2L</span>
                  <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                  <span className="text-base font-extrabold font-mono text-cyan-400 tracking-tight">₹{currentSimRev.toFixed(1)}L</span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-950 border border-white/5 space-y-1 flex flex-col justify-between">
                <span className="text-[8px] font-mono text-slate-500 uppercase font-bold">Recalculated Followers Growth</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono text-slate-400 line-through">+8K</span>
                  <ArrowRight className="w-3.5 h-3.5 text-purple-400" />
                  <span className="text-base font-extrabold font-mono text-purple-400 tracking-tight">+{currentSimFollowers}K</span>
                </div>
              </div>

            </div>

          </div>
          
          <div className="mt-5 pt-3 text-[10px] font-mono text-slate-500 text-center">
            Metric outputs mapped using localized audience cross-pollination.
          </div>
        </div>

        {/* =========================================================
            SECTION 8: AI NEGOTIATION ASSISTANT (6 COLS)
            ========================================================= */}
        <div id="section-negotiator" className="lg:col-span-6 p-6 rounded-3xl bg-slate-950/60 border border-white/5 backdrop-blur-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="space-y-4">
            <div>
              <span className="text-[9px] font-mono text-purple-400 uppercase tracking-widest block font-bold font-extrabold">Contract analysis</span>
              <h3 className="font-display font-semibold text-white text-base">AI Negotiation Assistant</h3>
              <p className="text-[11px] text-slate-400 font-light">Validate inbound proposals and generate counter scripts instantly.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-[9px] font-mono text-slate-400 block mb-1 uppercase font-bold">Inbound Brand Offer (₹)</label>
                <input
                  type="number"
                  value={brandOffer}
                  onChange={(e) => setBrandOffer(Number(e.target.value))}
                  className="w-full bg-slate-900 border border-white/5 rounded-lg py-1.5 px-3 text-xs text-white font-mono outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="text-[9px] font-mono text-slate-400 block mb-1 uppercase font-bold text-slate-400">Negotiation Tone Style</label>
                <div className="flex rounded-lg bg-slate-900 border border-white/5 p-0.5">
                  {(["Executive", "Creative Partner", "Analytical"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setNegotiationTone(t)}
                      className={`flex-1 py-1 text-[9px] font-mono font-bold rounded-md transition-all cursor-pointer ${
                        negotiationTone === t 
                          ? "bg-purple-600 text-white" 
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {t.split(" ")[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Live AI Analysis indicators based on Inbound value */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-2.5 rounded-xl bg-slate-900/40 border border-white/5 text-center">
                <span className="text-[8px] font-mono text-slate-500 uppercase block font-bold">Market Value</span>
                <span className="text-xs font-bold font-mono text-white mt-1 block">₹18,000</span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/40 border border-white/5 text-center">
                <span className="text-[8px] font-mono text-slate-500 uppercase block font-bold">Analysis Recommendation</span>
                <span className={`text-[10px] font-bold font-mono mt-1 block ${brandOffer < 15000 ? "text-pink-500" : "text-emerald-400"}`}>
                  {brandOffer < 15000 ? "Reject/Counter Offer" : "Acceptable Rate"}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-slate-900/40 border border-white/5 text-center">
                <span className="text-[8px] font-mono text-slate-500 uppercase block font-bold font-bold">Counter Offer</span>
                <span className="text-xs font-bold font-mono text-cyan-400 mt-1 block">₹16,500</span>
              </div>
            </div>

            {/* GENERATE ACTION & COPYABLE BOX */}
            <div className="space-y-2">
              <button
                onClick={triggerGenerateReply}
                className="w-full py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-xs font-bold text-white rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Wand2 className="w-3.5 h-3.5" />
                Generate Strategic Reply Letter
              </button>

              <AnimatePresence>
                {generatedLetter && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="relative p-3.5 rounded-xl bg-slate-900 border border-white/10"
                  >
                    <button
                      onClick={handleCopyText}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-950 border border-white/10 hover:border-white/25 text-slate-300 hover:text-white transition-colors cursor-pointer"
                      title="Copy email to clipboard"
                    >
                      {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <textarea
                      readOnly
                      rows={6}
                      value={generatedLetter}
                      className="w-full bg-transparent text-[10.5px] font-mono text-slate-300 outline-none resize-none pr-8 select-all leading-relaxed"
                    />
                    {copiedText && (
                      <span className="absolute bottom-2 right-2 text-[9px] font-mono text-emerald-400 font-bold bg-emerald-400/5 py-0.5 px-1.5 rounded border border-emerald-400/20">
                        Copied to Clipboard!
                      </span>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>

          <div className="mt-4 text-[9.5px] font-mono text-slate-500 text-center">
            Press copy output directly into your partnership email loops.
          </div>
        </div>

      </div>

        </>
      )}

    </div>
  );
}

// Global alert triggers
function showToastNotification(message: string) {
  // Dispatched via custom triggers
  const CustomEventItem = new CustomEvent("custom-toast-notification", { detail: message });
  window.dispatchEvent(CustomEventItem);
}

import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Users, 
  UserCheck, 
  Radio, 
  CheckCircle, 
  TrendingUp, 
  Zap, 
  Search, 
  Award, 
  Layers, 
  Maximize2, 
  ZoomIn, 
  ZoomOut, 
  Plus, 
  DollarSign, 
  Sparkles, 
  MessageSquare,
  Play,
  RotateCcw,
  Send,
  HelpCircle,
  Clock,
  ArrowUpRight
} from "lucide-react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from "recharts";
import confetti from "canvas-confetti";

// TYPES DEFINITIONS
export interface CreatorNode {
  id: string;
  name: string;
  role: "Creators" | "Editors" | "Video Editors" | "Thumbnail Designers" | "Brands" | "Managers" | "Podcast Hosts";
  avatar: string;
  followers: string;
  engagement: string;
  country: string;
  category: string;
  avgViews: string;
  matchScore: number;
  similarity: number;
  nicheAlignment: number;
  engagementComp: number;
  growthPotential: number;
  collabScore: number;
  price?: string;
  experience?: string;
  style?: string;
  ctrImprovement?: string;
  pastCollabBoost?: string;
  activeHours?: string;
  revenueEst?: string;
  // Node position
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  color: string;
}

// INITIAL SEED DATA
const INITIAL_NODES: CreatorNode[] = [
  {
    id: "you",
    name: "YOU (Sarah Johnson)",
    role: "Creators",
    avatar: "👑",
    followers: "245K",
    engagement: "7.8%",
    country: "India",
    category: "Education",
    avgViews: "115K",
    matchScore: 100,
    similarity: 100,
    nicheAlignment: 100,
    engagementComp: 100,
    growthPotential: 100,
    collabScore: 100,
    x: 400,
    y: 250,
    baseX: 400,
    baseY: 250,
    color: "#8B5CF6"
  },
  {
    id: "tech-with-sarah",
    name: "TechWithSarah",
    role: "Creators",
    avatar: "👩‍💻",
    followers: "245K",
    engagement: "8.2%",
    country: "India",
    category: "Education & AI",
    avgViews: "180K",
    matchScore: 92,
    similarity: 91,
    nicheAlignment: 95,
    engagementComp: 88,
    growthPotential: 90,
    collabScore: 92,
    pastCollabBoost: "+17%",
    activeHours: "7 PM–9 PM",
    revenueEst: "₹18,000",
    x: 230,
    y: 120,
    baseX: 230,
    baseY: 120,
    color: "#8B5CF6"
  },
  {
    id: "aman-edits",
    name: "AmanEdits",
    role: "Video Editors",
    avatar: "✂️",
    followers: "Worked with 30+ creators",
    engagement: "9.3%",
    country: "India",
    category: "Editing Style: Fast-paced reels",
    avgViews: "N/A",
    matchScore: 89,
    similarity: 86,
    nicheAlignment: 91,
    engagementComp: 89,
    growthPotential: 92,
    collabScore: 89,
    price: "₹8,000",
    pastCollabBoost: "+14%",
    activeHours: "2 PM–6 PM",
    x: 610,
    y: 140,
    baseX: 610,
    baseY: 140,
    color: "#06B6D4"
  },
  {
    id: "design-wizard",
    name: "DesignWizard",
    role: "Thumbnail Designers",
    avatar: "🎨",
    followers: "120+ active projects",
    engagement: "+22% CTR Gain",
    country: "USA",
    category: "Design",
    avgViews: "N/A",
    matchScore: 95,
    similarity: 93,
    nicheAlignment: 97,
    engagementComp: 92,
    growthPotential: 95,
    collabScore: 95,
    price: "₹6,000",
    experience: "120 Projects",
    ctrImprovement: "+22%",
    pastCollabBoost: "+20%",
    activeHours: "6 PM–10 PM",
    x: 320,
    y: 380,
    baseX: 320,
    baseY: 380,
    color: "#EC4899"
  },
  {
    id: "adobe",
    name: "Adobe",
    role: "Brands",
    avatar: "💎",
    followers: "Global Sponsor",
    engagement: "High",
    country: "USA",
    category: "Creative Software",
    avgViews: "500K potential",
    matchScore: 87,
    similarity: 82,
    nicheAlignment: 89,
    engagementComp: 84,
    growthPotential: 88,
    collabScore: 87,
    revenueEst: "₹85,000",
    pastCollabBoost: "+25%",
    activeHours: "9 AM–5 PM",
    x: 520,
    y: 390,
    baseX: 520,
    baseY: 390,
    color: "#EC4899"
  },
  {
    id: "apex-mngr",
    name: "Apex Talent Agency",
    role: "Managers",
    avatar: "👔",
    followers: "40 Elite Creators",
    engagement: "9.1% Conversion",
    country: "UK",
    category: "Talent Representation",
    avgViews: "Premium Deals Only",
    matchScore: 91,
    similarity: 88,
    nicheAlignment: 92,
    engagementComp: 90,
    growthPotential: 94,
    collabScore: 91,
    revenueEst: "₹60,000",
    pastCollabBoost: "+15%",
    activeHours: "3 PM–8 PM",
    x: 180,
    y: 300,
    baseX: 180,
    baseY: 300,
    color: "#10B981"
  },
  {
    id: "pod-sam",
    name: "Sam's Daily Show",
    role: "Podcast Hosts",
    avatar: "🎙️",
    followers: "150K listeners",
    engagement: "8.5%",
    country: "India",
    category: "Interviews & Startups",
    avgViews: "120K avg plays",
    matchScore: 93,
    similarity: 90,
    nicheAlignment: 94,
    engagementComp: 91,
    growthPotential: 96,
    collabScore: 93,
    pastCollabBoost: "+19%",
    activeHours: "8 PM–11 PM",
    x: 620,
    y: 300,
    baseX: 620,
    baseY: 300,
    color: "#F59E0B"
  }
];

export default function CreatorNetwork() {
  // STATE MANAGEMENT
  const [nodes, setNodes] = useState<CreatorNode[]>(INITIAL_NODES);
  const [selectedNode, setSelectedNode] = useState<CreatorNode>(INITIAL_NODES[1]); // Default to TechWithSarah
  const [zoomScale, setZoomScale] = useState<number>(1);
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("All");
  const [showExtraLabs, setShowExtraLabs] = useState<boolean>(false);
  
  // Confetti / Request tracking
  const [acceptedRequests, setAcceptedRequests] = useState<Record<string, boolean>>({});
  const [notifText, setNotifText] = useState<string | null>(null);

  // Collaboration Simulator State
  const [simTargetId, setSimTargetId] = useState<string>("tech-with-sarah");
  const [isSimulating, setIsSimulating] = useState<boolean>(false);
  const [simResults, setSimResults] = useState<{
    views: number;
    followers: number;
    revenue: number;
    engagement: number;
  } | null>(null);

  // Twin AI chatbot State
  const [chatMessages, setChatMessages] = useState<Array<{ sender: "user" | "ai"; text: string }>>([
    { sender: "ai", text: "Hey Sarah! Creova AI ready. Ask me anything about your network, or find out who can optimize your viewer cross-pollination this week!" }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [isChatTyping, setIsChatTyping] = useState<boolean>(false);

  // Trigger notification toast
  const showToast = (message: string) => {
    setNotifText(message);
    setTimeout(() => {
      setNotifText((prev) => (prev === message ? null : prev));
    }, 4500);
  };

  // Zoom implementation
  const handleZoomIn = () => setZoomScale(prev => Math.min(prev + 0.15, 1.6));
  const handleZoomOut = () => setZoomScale(prev => Math.max(prev - 0.15, 0.6));

  // Expand Network implementation
  const toggleExpandNetwork = () => {
    if (!isExpanded) {
      // Add extra nodes to simulate expanded connectivity graph
      const newNodes: CreatorNode[] = [
        ...INITIAL_NODES,
        {
          id: "ex-1",
          name: "VeraTech Shorts",
          role: "Creators",
          avatar: "📱",
          followers: "890K",
          engagement: "11.2%",
          country: "USA",
          category: "Tech micro video",
          avgViews: "450K",
          matchScore: 90,
          similarity: 88,
          nicheAlignment: 92,
          engagementComp: 87,
          growthPotential: 93,
          collabScore: 90,
          revenueEst: "₹45,000",
          pastCollabBoost: "+21%",
          activeHours: "5 PM–7 PM",
          x: 100,
          y: 90,
          baseX: 100,
          baseY: 90,
          color: "#8B5CF6"
        },
        {
          id: "ex-2",
          name: "DeepFocus Cut",
          role: "Video Editors",
          avatar: "🎬",
          followers: "24 clients",
          engagement: "Superior hook retention",
          country: "Canada",
          category: "Cinematic Long-form",
          avgViews: "300K target",
          matchScore: 84,
          similarity: 78,
          nicheAlignment: 85,
          engagementComp: 82,
          growthPotential: 90,
          collabScore: 84,
          price: "₹18,000",
          pastCollabBoost: "+13%",
          activeHours: "9 AM–6 PM",
          x: 750,
          y: 100,
          baseX: 750,
          baseY: 100,
          color: "#06B6D4"
        },
        {
          id: "ex-3",
          name: "Cyber Sponsors LLC",
          role: "Brands",
          avatar: "🏭",
          followers: "Multi-brand Hub",
          engagement: "95% match rating",
          country: "Singapore",
          category: "Hardware",
          avgViews: "2M views target",
          matchScore: 89,
          similarity: 85,
          nicheAlignment: 90,
          engagementComp: 86,
          growthPotential: 94,
          collabScore: 89,
          revenueEst: "₹1,20,000",
          pastCollabBoost: "+28%",
          activeHours: "8 AM–4 PM",
          x: 750,
          y: 450,
          baseX: 750,
          baseY: 450,
          color: "#EC4899"
        }
      ];
      setNodes(newNodes);
      setIsExpanded(true);
      showToast("Quantum Search Matrix Activated — Generated secondary nodes in outer orbitals!");
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ["#8B5CF6", "#06B6D4", "#EC4899"]
      });
    } else {
      setNodes(INITIAL_NODES);
      setIsExpanded(false);
      // Make sure selected node doesn't refer to non-existing one
      if (["ex-1", "ex-2", "ex-3"].includes(selectedNode.id)) {
        setSelectedNode(INITIAL_NODES[1]);
      }
      showToast("Simplified Network Matrix Restored.");
    }
  };

  // Re-run Sweep logic
  const handleFindCollaborators = () => {
    showToast("Analyzing deep demographic patterns, overlaps and activity maps...");
    confetti({
      particleCount: 35,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ["#8B5CF6", "#06B6D4"]
    });
    confetti({
      particleCount: 35,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ["#EC4899", "#8B5CF6"]
    });
  };

  // Handle Match request click (Confetti micro-interaction!)
  const handleConnectRequest = (node: CreatorNode, buttonType: "Connect" | "Hire" | "Book") => {
    if (acceptedRequests[node.id]) {
      showToast(`Meeting setup pending with ${node.name}. Already connected.`);
      return;
    }

    setAcceptedRequests(prev => ({ ...prev, [node.id]: true }));
    showToast(`SUCCESS: ${node.name} instantly accepted your ${buttonType === "Hire" ? "hiring" : buttonType === "Book" ? "consultation" : "collaboration"} contract! Proposed scheduled setup sent to mail!`);
    
    // Trigger majestic custom confetti explosion
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#8B5CF6", "#06B6D4", "#EC4899", "#10B981", "#F59E0B"]
    });
  };

  // Run Custom Collaboration Simulation
  const handleSimulate = (e?: FormEvent) => {
    if (e) e.preventDefault();
    const target = nodes.find(n => n.id === simTargetId) || selectedNode;
    setIsSimulating(true);
    setSimResults(null);

    // Dynamic metrics generation based on the matching quality of creator
    setTimeout(() => {
      const scaleMultiplier = target.matchScore / 100;
      setSimResults({
        views: Math.round((180000 + Math.random() * 80000) * scaleMultiplier + 100000),
        followers: Math.round((6000 + Math.random() * 4000) * scaleMultiplier + 1500),
        revenue: Math.round((14000 + Math.random() * 12000) * scaleMultiplier + 8000),
        engagement: Number((1.5 + Math.random() * 1.8 * scaleMultiplier).toFixed(2))
      });
      setIsSimulating(false);
      showToast(`Simulation matrix computed complete for cross-pollination with ${target.name}!`);
    }, 1200);
  };

  // Handle chatbot messaging
  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { sender: "user", text: userMsg }]);
    setChatInput("");
    setIsChatTyping(true);

    setTimeout(() => {
      let aiResponseText = "";
      const lower = userMsg.toLowerCase();

      if (lower.includes("should i collaborate") || lower.includes("who") || lower.includes("suggest") || lower.includes("partner")) {
        aiResponseText = "Looking at current data parameters, TechWithSarah is your prime target this week. She shares a huge 91% audience overlap with you in Education and Tech. Collaborating with her on high-engagement carousel micro reels has a predicted success rate of 92%, expected follower growth of 8,500+, and sponsorship values of ₹24,000+! Alternatively, AmanEdits is available to overhaul your video flow on short-form conversion for ₹8,000.";
      } else if (lower.includes("aman") || lower.includes("editor") || lower.includes("edit")) {
        aiResponseText = "AmanEdits has a 89% match score with your educational flow. He has worked with over 30 top-tier tech creators, specializes in rapid zoom-in and sound FX short hooks, and can push your average viewer retention rate from 45% up to 63% on your next 5 uploads.";
      } else if (lower.includes("views") || lower.includes("follower") || lower.includes("growth")) {
        aiResponseText = "Simulating with TechWithSarah shows an expected 320,000 video reach and +8,500 brand fans. Working directly with DesignWizard to tune custom high-CTR thumbnails (+22% CTR improvement) also multiplies conversion efficiency dramatically!";
      } else if (lower.includes("revenue") || lower.includes("money") || lower.includes("sponsor")) {
        aiResponseText = "Adobe has a brand deal match rating of 87%, carrying an estimated sponsorship ticket size of ₹85,000. Under current audience dynamics, positioning product integrations related to 'Productivity Tools' or 'Coding Workspaces' yields optimal conversion levels.";
      } else {
        aiResponseText = `Processing: [${userMsg}]. Creova's AI Engine predicts that centering your educational and coding niche around Space-Exploration & lifestyle, then linking with TechWithSarah, provides an amazing +15.4% week-on-week visibility catalyst. Would you like me to book a joint video draft session?`;
      }

      setChatMessages(prev => [...prev, { sender: "ai", text: aiResponseText }]);
      setIsChatTyping(false);
    }, 1000);
  };

  // Helper function to fill chatbot suggestion
  const handleChatSuggestion = (txt: string) => {
    setChatInput(txt);
  };

  // Auto-run simulation when the target selected creator changes
  useEffect(() => {
    handleSimulate();
  }, [simTargetId]);

  // Sync simulation picker dropdown if node selected in graph changes
  const selectNodeFromGraph = (node: CreatorNode) => {
    setSelectedNode(node);
    if (node.id !== "you") {
      setSimTargetId(node.id);
    }
  };

  // Radar chart data based on selectedNode
  const radarData = [
    { subject: "Similarity", value: selectedNode.similarity, fullMark: 100 },
    { subject: "Niche Alignment", value: selectedNode.nicheAlignment, fullMark: 100 },
    { subject: "Engagement", value: selectedNode.engagementComp, fullMark: 100 },
    { subject: "Growth", value: selectedNode.growthPotential, fullMark: 100 },
    { subject: "Collab Compatibility", value: selectedNode.collabScore, fullMark: 100 }
  ];

  // Filtering nodes by Category list
  const filteredNodes = nodes.filter(n => {
    if (activeCategoryFilter === "All") return true;
    if (n.id === "you") return true; // always show center node
    return n.role === activeCategoryFilter;
  });

  return (
    <div className="space-y-8 animate-fade-in text-slate-100">
      
      {/* HEADER SECTION WITH DESIGN SPEC DETAILS */}
      <div className="relative overflow-hidden p-6 rounded-3xl bg-slate-900/55 border border-white/5 shadow-2.5xl backdrop-blur-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px]" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px]" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="px-2.5 py-0.5 text-[10px] font-mono tracking-widest bg-purple-500/20 border border-purple-500/30 text-purple-300 rounded-full uppercase">
                Creator OS Core
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping-slow" />
              <span className="text-[10px] font-mono text-cyan-400 tracking-wider">Sync Active</span>
            </div>
            <h1 className="font-display text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
              Creator Graph <span className="text-xs py-1 px-2.5 bg-cyan-500/15 border border-cyan-500/25 rounded-md text-cyan-300 font-mono font-normal">v2.8</span>
            </h1>
            <p className="text-sm font-light text-slate-300 max-w-2xl leading-relaxed">
              Discover your perfect collaborators, editors, agencies, and creators through AI-powered audience intelligence. Explore interactive connection nodes, run live simulations, and query your Creator Twin.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2 md:self-center">
            <button
              onClick={handleFindCollaborators}
              id="find-collaborators-btn-header"
              className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-xs font-semibold text-white tracking-wide flex items-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(139,92,246,0.35)] transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Sparkles className="w-4 h-4 text-purple-200" />
              Find Collaborators
            </button>
            <button
              onClick={toggleExpandNetwork}
              id="expand-network-btn-header"
              className={`py-2.5 px-4 rounded-xl text-xs font-semibold tracking-wide border transition-all cursor-pointer flex items-center gap-2 ${
                isExpanded 
                  ? "bg-slate-800 border-white/20 text-white" 
                  : "bg-slate-950/70 hover:bg-slate-900 border-white/10 text-slate-300 hover:text-white"
              }`}
            >
              <Maximize2 className="w-3.5 h-3.5" />
              {isExpanded ? "Collapse Network" : "Expand Network"}
            </button>
          </div>
        </div>
      </div>

      {/* GLOBAL TOAST NOTIFICATION STACK */}
      <AnimatePresence>
        {notifText && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 max-w-md p-4 rounded-2xl bg-slate-900/90 border border-cyan-500/40 shadow-2xl backdrop-blur-md flex items-start gap-3.5"
          >
            <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
              <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: "3s" }} />
            </div>
            <div className="flex-1 space-y-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400 font-bold block">Creova OS Node Alert</span>
              <p className="text-xs text-slate-200 leading-relaxed font-light">{notifText}</p>
            </div>
            <button onClick={() => setNotifText(null)} className="text-slate-500 hover:text-slate-300 text-sm font-mono cursor-pointer px-1">×</button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TWO COLUMN GRID LAYOUT */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-7">

        {/* ========================================================
            LEFT COLUMN: SECTION 1 (PROFILE) & SECTION 5 (WHY WE MATCH)
            ======================================================== */}
        <div className="xl:col-span-4 space-y-7">
          
          {/* SECTION 1: CREATOR PROFILE */}
          <div className="p-6 rounded-3xl bg-slate-950/75 border border-white/5 shadow-xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-full blur-2xl" />
            <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block mb-4 font-bold">
              Creator Profile Card
            </span>
            
            <div className="flex items-center gap-4.5 pb-5 border-b border-white/5">
              <div className="relative">
                {/* Simulated profile pic frame with glowing pink gradient */}
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 via-pink-500 to-cyan-500 p-[2.5px] shadow-[0_0_15px_rgba(236,72,153,0.3)]">
                  <div className="w-full h-full rounded-[14px] bg-slate-900 flex items-center justify-center text-3xl font-display font-black select-none pointer-events-none">
                    👩‍🎓
                  </div>
                </div>
                <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center text-[10px] text-white font-mono font-bold">
                  ✓
                </span>
              </div>
              
              <div className="space-y-0.5 flex-1">
                <h3 className="font-display text-lg font-bold text-white tracking-tight">Sarah Johnson</h3>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-white/5">
                    Niche: Education
                  </span>
                  <span className="w-1 h-1 rounded-full bg-slate-600" />
                  <span className="text-[11px] font-mono text-cyan-400">Verified Host</span>
                </div>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-2 gap-3.5 mt-5">
              <div className="bg-slate-900/50 p-3.5 rounded-2xl border border-white/5 hover:border-purple-500/20 transition-all">
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Followers</span>
                <span className="text-xl font-bold font-mono text-white mt-0.5 block">245K</span>
              </div>
              <div className="bg-slate-900/50 p-3.5 rounded-2xl border border-white/5 hover:border-cyan-500/20 transition-all">
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block">Engagement</span>
                <span className="text-xl font-bold font-mono text-cyan-400 mt-0.5 block">7.8%</span>
              </div>
            </div>

            {/* Audience Demographics */}
            <div className="mt-5 space-y-3 bg-slate-900/20 p-4 rounded-2xl border border-white/5">
              <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Audience Demographics</h4>
              
              <div className="space-y-2 text-xs">
                <div>
                  <div className="flex justify-between text-slate-300 font-mono text-[11px] mb-1">
                    <span>18-24 years</span>
                    <span className="text-purple-400">55%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: "55%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 font-mono text-[11px] mb-1">
                    <span>India</span>
                    <span className="text-cyan-400">48%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-cyan-400 rounded-full" style={{ width: "48%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-slate-300 font-mono text-[11px] mb-1">
                    <span>USA</span>
                    <span className="text-pink-400">21%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                    <div className="h-full bg-pink-500 rounded-full" style={{ width: "21%" }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Interests tags */}
            <div className="mt-5 space-y-2.5">
              <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">Top Interests</h4>
              <div className="flex flex-wrap gap-1.5">
                {["AI", "Productivity", "Coding", "Startups"].map((interest) => (
                  <span 
                    key={interest} 
                    className="text-[10px] font-mono px-2.5 py-1 bg-slate-900/80 hover:bg-slate-900 border border-white/10 hover:border-purple-500/30 text-slate-300 hover:text-white rounded-lg transition-all"
                  >
                    🚀 {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* SECTION 5: WHY THIS MATCH */}
          <div className="p-6 rounded-3xl bg-slate-950/75 border border-white/5 shadow-xl relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl" />
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                  Match analysis
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/25 rounded text-cyan-400">
                  Live Engine
                </span>
              </div>
              
              <div className="p-4.5 rounded-2xl bg-gradient-to-tr from-purple-900/20 via-slate-900/40 to-cyan-900/15 border border-purple-500/10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-lg">🤖</span>
                  <h4 className="font-display font-bold text-white text-xs tracking-wider">Creova AI Analysis</h4>
                </div>
                
                <p className="text-xs text-slate-300 leading-relaxed font-light">
                  Query parameters show optimal alignment with <span className="text-cyan-400 font-medium">{selectedNode.name}</span>.
                </p>

                {selectedNode.id === "you" ? (
                  <div className="space-y-3.5 mt-3 text-xs text-slate-400">
                    <p>Select any surrounding node in the Creator Graph network map to receive deep AI-driven alignment reasons, optimal posting times and rev-share strategies instantly.</p>
                  </div>
                ) : (
                  <div className="space-y-3.5 mt-3 text-xs text-slate-300">
                    <div className="flex items-center gap-2.5 bg-slate-905/30 p-2.5 rounded-xl border border-white/5">
                      <span className="text-cyan-400 font-mono font-bold">{selectedNode.similarity}%</span>
                      <span className="text-slate-400 font-light text-[11px]">Audience Overlap in comparable tech circles.</span>
                    </div>

                    <div className="flex items-center gap-2.5 bg-slate-905/30 p-2.5 rounded-xl border border-white/5">
                      <Clock className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                      <span className="text-slate-400 font-light text-[11px]">Followers active windows peak at <strong className="text-purple-300">{selectedNode.activeHours || "7 PM-9 PM"}</strong>.</span>
                    </div>

                    <div className="flex items-center gap-2.5 bg-slate-905/30 p-2.5 rounded-xl border border-white/5">
                      <TrendingUp className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                      <span className="text-slate-400 font-light text-[11px]">Historical integrations resulted in an average <strong className="text-pink-300">{selectedNode.pastCollabBoost || "+17%"}</strong> cross-channel reach spike.</span>
                    </div>

                    <div className="pt-2">
                      <span className="text-[10px] text-slate-400 uppercase tracking-widest font-mono block mb-1.5 font-bold">Audience interests align:</span>
                      <div className="flex flex-wrap gap-1">
                        {selectedNode.role === "Video Editors" || selectedNode.role === "Thumbnail Designers" ? (
                          ["Visual Hooks", "Fast Cuts", "Click-Through", "YouTube Logic"].map((t) => (
                            <span key={t} className="text-[9px] font-mono px-2 py-0.5 bg-slate-900 border border-white/5 rounded text-slate-400">{t}</span>
                          ))
                        ) : (
                          ["Education", "AI Tools", "Productivity", "Workspace design"].map((t) => (
                            <span key={t} className="text-[9px] font-mono px-2 py-0.5 bg-slate-900 border border-white/5 rounded text-slate-400">{t}</span>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-white/5 flex gap-2 justify-between">
              <span className="text-[10px] font-mono text-slate-500">Target Node ID</span>
              <span className="text-[10px] font-mono text-purple-400">{selectedNode.id}</span>
            </div>
          </div>

        </div>

        {/* ========================================================
            RIGHT COLUMN: GRAPH (SECT 2) & MATCH ENGINE (SECT 3)
            ======================================================== */}
        <div className="xl:col-span-8 space-y-7">
          
          {/* SECTION 2: INTERACTIVE CREATOR GRAPH */}
          <div className="p-6 rounded-3xl bg-slate-950/75 border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-48 h-48 bg-purple-500/5 rounded-full blur-[70px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-48 h-48 bg-cyan-500/5 rounded-full blur-[70px] pointer-events-none" />
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
                  Cosmic Network Map
                </span>
                <h3 className="font-display font-extrabold text-lg text-white mt-1">Audience Orbit Explorer</h3>
              </div>

              {/* Node category filters */}
              <div className="flex flex-wrap gap-1.5">
                {["All", "Creators", "Video Editors", "Thumbnail Designers", "Brands", "Managers", "Podcast Hosts"].map((role) => (
                  <button
                    key={role}
                    onClick={() => setActiveCategoryFilter(role)}
                    className={`text-[9px] font-mono px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                      activeCategoryFilter === role 
                        ? "bg-purple-600/20 border-purple-500/40 text-purple-300 font-bold" 
                        : "bg-slate-900/70 border-white/5 text-slate-400 hover:text-white"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Interactive Graph Canvas Window */}
            <div className="relative w-full h-[410px] bg-slate-950 rounded-2.5xl border border-white/10 overflow-hidden group/canvas">
              {/* Star particle grid overlay */}
              <div 
                className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:1.5rem_1.5rem]"
                style={{
                  transform: `scale(${zoomScale})`,
                  transformOrigin: "center center",
                  transition: "transform 0.25s ease-out"
                }}
              />

              {/* Glowing Nebula dust background */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] rounded-full bg-purple-500/10 blur-[90px] animate-pulse-slow pointer-events-none" />
              <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[160px] h-[160px] rounded-full bg-cyan-500/10 blur-[85px] animate-pulse-slow pointer-events-none" style={{ animationDelay: "1s" }} />

              {/* SVG Canvas Workspace */}
              <div 
                className="w-full h-full relative cursor-grab active:cursor-grabbing transition-transform duration-300"
                style={{
                  transform: `scale(${zoomScale})`,
                  transformOrigin: "center center"
                }}
              >
                <svg className="w-full h-full absolute inset-0">
                  <defs>
                    <linearGradient id="glow-grad-purp-pink" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
                      <stop offset="100%" stopColor="#EC4899" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="glow-grad-purp-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.85" />
                    </linearGradient>
                    <filter id="node-shadow-filter">
                      <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#8B5CF6" floodOpacity="0.6" />
                    </filter>
                    <filter id="selected-glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>

                  {/* Concentric Orbit Paths */}
                  <circle cx="400" cy="210" r="95" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="3,6" />
                  <circle cx="400" cy="210" r="185" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" strokeDasharray="5,8" />
                  <circle cx="400" cy="210" r="285" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="1" strokeDasharray="2,10" />

                  {/* ANIMATED GLOWING LINES FROM SURROUNDING TO YOU */}
                  {filteredNodes.map((n) => {
                    if (n.id === "you") return null;
                    const center = nodes.find(item => item.id === "you")!;
                    const isSelected = selectedNode.id === n.id;
                    const lineStroke = isSelected ? "url(#glow-grad-purp-cyan)" : "rgba(139, 92, 246, 0.2)";
                    const strokeWidth = isSelected ? 3 : 1.2;

                    // Pull y position slightly up to center on our target coordinate (210 instead of 250 to make canvas super aligned)
                    const nodeY = n.y - 40;
                    const youY = center.y - 40;

                    return (
                      <g key={`connection-line-${n.id}`}>
                        {/* Core solid or dashed connection link code */}
                        <line
                          x1={n.x}
                          y1={nodeY}
                          x2={center.x}
                          y2={youY}
                          stroke={lineStroke}
                          strokeWidth={strokeWidth}
                          className="transition-all duration-300"
                          strokeDasharray={isSelected ? "none" : "5, 5"}
                        />

                        {/* Interactive glow highlight line */}
                        {isSelected && (
                          <line
                            x1={n.x}
                            y1={nodeY}
                            x2={center.x}
                            y2={youY}
                            stroke="#06B6D4"
                            strokeWidth="5"
                            strokeLinecap="round"
                            opacity="0.12"
                            filter="url(#selected-glow)"
                          />
                        )}

                        {/* Particle traveler light on path */}
                        <circle r="3" fill="#EC4899" className="opacity-90">
                          <animateMotion
                            path={`M ${n.x} ${nodeY} L ${center.x} ${youY}`}
                            dur={isSelected ? "2.5s" : "4.8s"}
                            repeatCount="indefinite"
                          />
                        </circle>
                        <circle r="2" fill="#06B6D4" className="opacity-80">
                          <animateMotion
                            path={`M ${center.x} ${youY} L ${n.x} ${nodeY}`}
                            dur={isSelected ? "3.2s" : "6s"}
                            repeatCount="indefinite"
                          />
                        </circle>
                      </g>
                    );
                  })}

                  {/* CENTER NODE "YOU" (Purple glowing circle, pulse animation) */}
                  {(() => {
                    const center = nodes.find(n => n.id === "you")!;
                    const cY = center.y - 40;
                    const isSelected = selectedNode.id === "you";
                    return (
                      <g 
                        transform={`translate(${center.x}, ${cY})`}
                        className="cursor-pointer select-none"
                        onClick={() => selectNodeFromGraph(center)}
                      >
                        {/* Outer breathing pulse rings */}
                        <circle
                          r="32"
                          fill="rgba(139, 92, 246, 0.15)"
                          stroke="#8B5CF6"
                          strokeWidth="1.5"
                          opacity="0.45"
                          className="animate-pulse"
                        />
                        <circle
                          r="42"
                          fill="none"
                          stroke="#EC4899"
                          strokeWidth="1"
                          opacity="0.25"
                          strokeDasharray="4,4"
                          className="animate-spin"
                          style={{ animationDuration: "12s" }}
                        />

                        {/* Inner glowing node block */}
                        <circle
                          r="23"
                          fill="rgba(15, 23, 42, 0.95)"
                          stroke="url(#glow-grad-purp-pink)"
                          strokeWidth="3.5"
                          filter="url(#node-shadow-filter)"
                        />

                        {/* Glow indicator on selection */}
                        {isSelected && (
                          <circle r="25" fill="none" stroke="#22D3EE" strokeWidth="2" filter="url(#selected-glow)" />
                        )}

                        <text textAnchor="middle" y="5" fontSize="11px" fontWeight="bold" fill="#FFF" className="font-sans leading-none">
                          YOU
                        </text>
                      </g>
                    );
                  })()}

                  {/* SURROUNDING ACTIVE NODES */}
                  {filteredNodes.map((n) => {
                    if (n.id === "you") return null;
                    const isSelected = selectedNode.id === n.id;
                    const nodeY = n.y - 40;
                    const nodeColor = n.color || "#06B6D4";

                    return (
                      <g
                        key={`surround-node-${n.id}`}
                        transform={`translate(${n.x}, ${nodeY})`}
                        className="cursor-pointer select-none group/node"
                        onClick={() => selectNodeFromGraph(n)}
                      >
                        {/* Outer glow aura on mousehover */}
                        <circle
                          r="25"
                          fill="none"
                          stroke={nodeColor}
                          strokeWidth="2.5"
                          className="transition-all duration-300 opacity-0 group-hover/node:opacity-30 scale-90 group-hover/node:scale-105"
                          strokeDasharray="3,3"
                        />

                        {/* Connection indicators */}
                        {isSelected && (
                          <circle
                            r="26"
                            fill="none"
                            stroke="#FFF"
                            strokeWidth="2"
                            className="animate-pulse"
                            opacity="0.6"
                          />
                        )}

                        {/* Base Circle */}
                        <circle
                          r="19"
                          fill="rgba(11, 15, 25, 0.92)"
                          stroke={isSelected ? "#FFF" : "rgba(255, 255, 255, 0.15)"}
                          strokeWidth={isSelected ? 2.5 : 1}
                          className="transition-all duration-300 group-hover/node:stroke-white shadow-xl"
                        />

                        {/* Tiny match rate tag bubble above */}
                        <g transform="translate(0, -25)">
                          <rect
                            x="-19"
                            y="-6"
                            width="38"
                            height="12"
                            rx="4"
                            fill="rgba(15, 23, 42, 0.95)"
                            stroke={isSelected ? nodeColor : "rgba(255,255,255,0.15)"}
                            strokeWidth="0.8"
                          />
                          <text 
                            y="3" 
                            textAnchor="middle" 
                            fill={isSelected ? "#FFF" : "#22D3EE"} 
                            fontSize="8px" 
                            fontWeight="bold" 
                            className="font-mono text-center"
                          >
                            {n.matchScore}%
                          </text>
                        </g>

                        {/* Avatar representation inside node */}
                        <text
                          textAnchor="middle"
                          y="5"
                          fontSize="17px"
                          className="pointer-events-none"
                        >
                          {n.avatar}
                        </text>

                        {/* Active matching hover label container */}
                        <text
                          y="34"
                          textAnchor="middle"
                          fill={isSelected ? "#FFF" : "rgba(148, 163, 184, 0.7)"}
                          fontSize="9px"
                          fontWeight={isSelected ? "bold" : "normal"}
                          className="font-sans font-medium uppercase tracking-tight group-hover/node:fill-white transition-all pointer-events-none"
                        >
                          {n.name.length > 10 ? `${n.name.slice(0, 9)}...` : n.name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* INTEGRATED GRAPH LABELS / ZOOMING HUD CONTROLS */}
              <div className="absolute top-4 left-4 z-10 space-y-1 bg-slate-950/80 border border-white/5 py-2 px-3 rounded-xl backdrop-blur">
                <span className="text-[9px] font-mono uppercase tracking-wider text-slate-500 font-bold block">Current node index</span>
                <p className="text-xs text-white font-semibold flex items-center gap-1.5 font-sans">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  {selectedNode.name}
                </p>
                <p className="text-[10px] font-mono text-slate-400">
                  {selectedNode.role} • Match rating: <strong className="text-cyan-300">{selectedNode.matchScore}%</strong>
                </p>
              </div>

              {/* HUD Hover Node Card overlay if not "you" */}
              {selectedNode.id !== "you" && (
                <div id="selected-node-hud" className="absolute bottom-4 left-4 z-10 bg-slate-950/90 border border-white/10 p-3.5 rounded-xl backdrop-blur max-w-[240px] shadow-2xl animate-fade-in space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{selectedNode.avatar}</span>
                    <div>
                      <h4 className="text-xs font-bold text-white leading-tight">{selectedNode.name}</h4>
                      <p className="text-[9px] font-mono text-slate-500 uppercase">{selectedNode.role}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 pt-1.5 border-t border-white/5 text-[10px] font-mono text-slate-400">
                    <div>Category:</div>
                    <div className="text-right text-emerald-400 font-sans truncate">{selectedNode.category}</div>
                    <div>Followers:</div>
                    <div className="text-right text-slate-200">{selectedNode.followers}</div>
                    <div>Engagement:</div>
                    <div className="text-right text-cyan-400">{selectedNode.engagement}</div>
                    <div>Country:</div>
                    <div className="text-right text-slate-200">{selectedNode.country}</div>
                    <div>Avg Views:</div>
                    <div className="text-right text-pink-400">{selectedNode.avgViews}</div>
                  </div>
                </div>
              )}

              {/* RIGHT CORNER CONTROLS */}
              <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-white/5 backdrop-blur-md">
                <button
                  onClick={handleZoomIn}
                  id="zoom-in-btn"
                  title="Zoom In"
                  className="p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={handleZoomOut}
                  id="zoom-out-btn"
                  title="Zoom Out"
                  className="p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <span className="h-4 w-[1px] bg-white/10" />
                <button
                  onClick={toggleExpandNetwork}
                  id="expand-network-btn"
                  title="Expand Network"
                  className="p-1.5 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors cursor-pointer flex items-center gap-1 px-2.5 text-[9px] font-mono uppercase font-bold text-slate-300"
                >
                  <Plus className="w-3 h-3 text-cyan-400" />
                  Expand Map
                </button>
              </div>
            </div>

            {/* QUICK LEGEND */}
            <div className="mt-3.5 flex flex-wrap gap-4 items-center justify-between text-[11px] font-mono text-slate-400">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_5px_#8B5CF6]" /> Unique Center Root
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_5px_#06B6D4]" /> Perfect Matches
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_5px_#EC4899]" /> Interactive Support Nodes
              </span>
              <span className="text-[10px] text-slate-500 ml-auto">
                Dragging capability enabled, mousewheel zoom simulation active.
              </span>
            </div>

          </div>

          {/* SECTION 3: AI MATCH ENGINE */}
          <div className="p-6 rounded-3xl bg-slate-950/75 border border-white/5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-[70px] pointer-events-none" />
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              
              {/* Radial Score Gauge or custom circular chart code */}
              <div className="md:col-span-5 text-center flex flex-col items-center justify-center py-2 relative">
                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block font-bold mb-3.5">
                  circular gauge
                </span>
                
                {/* SVG Radial Gauge */}
                <div className="relative w-34 h-34 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="68"
                      cy="68"
                      r="58"
                      fill="none"
                      stroke="url(#matchGrad)"
                      strokeWidth="9"
                      strokeDasharray="364.4"
                      strokeDashoffset={364.4 - (364.4 * 0.94)}
                      strokeLinecap="round"
                      className="transition-all duration-1000 ease-out"
                    />
                    <defs>
                      <linearGradient id="matchGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8B5CF6" />
                        <stop offset="50%" stopColor="#EC4899" />
                        <stop offset="100%" stopColor="#06B6D4" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  {/* Inside metrics display */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span id="match-overall-score" className="text-3xl font-extrabold font-mono text-white tracking-tight">94%</span>
                    <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-widest mt-0.5">Perfect Match</span>
                  </div>
                </div>

                <div className="mt-3">
                  <h4 className="text-xs font-display font-bold text-slate-200">AI Compatibility Analysis</h4>
                  <p className="text-[10px] text-slate-400 mt-1">Cross-analyzed with 245K segment demographics</p>
                </div>
              </div>

              {/* Metrics detailed checklist */}
              <div className="md:col-span-7 space-y-3.5 bg-slate-900/25 p-5 rounded-2.5xl border border-white/5">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block">Demographic Alignment Indexes</span>
                
                <div className="space-y-3 font-mono text-xs">
                  <div>
                    <div className="flex justify-between text-slate-300 text-[11px] mb-1">
                      <span>Audience Similarity</span>
                      <span className="text-purple-400 font-bold">93%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full" style={{ width: "93%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 text-[11px] mb-1">
                      <span>Niche Alignment</span>
                      <span className="text-pink-400 font-bold">95%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-pink-500 rounded-full" style={{ width: "95%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 text-[11px] mb-1">
                      <span>Engagement Compatibility</span>
                      <span className="text-cyan-400 font-bold">88%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-400 rounded-full" style={{ width: "88%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 text-[11px] mb-1">
                      <span>Growth Potential</span>
                      <span className="text-purple-400 font-bold">90%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-purple-500 rounded-full" style={{ width: "90%" }} />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-300 text-[11px] mb-1">
                      <span>Collaboration Score</span>
                      <span className="text-cyan-400 font-bold">94%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                      <div className="h-full bg-cyan-400 rounded-full" style={{ width: "94%" }} />
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={handleFindCollaborators}
                    id="find-collaborators-btn"
                    className="w-full py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 border border-purple-500/20 hover:border-purple-500/40 text-xs font-semibold text-slate-300 hover:text-white transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Users className="w-3.5 h-3.5 text-purple-400" />
                    Update Matrix Calibration
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* MINIMAL COLLAPSIBLE ENVELOPE FOR EXTRA CHANNELS LABS */}
      <div className="flex justify-center pt-8 pb-4 z-10 relative">
        <button
          onClick={() => setShowExtraLabs(!showExtraLabs)}
          className="py-3 px-6 rounded-2xl bg-slate-950/80 hover:bg-slate-900 border border-white/10 hover:border-cyan-500/30 text-xs font-semibold text-slate-300 hover:text-white transition-all flex items-center gap-2 cursor-pointer shadow-lg animate-pulse"
          id="toggle-extra-labs-btn"
        >
          <Sparkles className="w-4 h-4 text-cyan-400" />
          {showExtraLabs ? "Hide Collaboration Labs & Match Recommendation Panel" : "Expand Collaboration Labs & Matches (Recommended Connect, Cross-Exposure, and Twin AI Chat)"}
          <RotateCcw className={`w-3.5 h-3.5 transition-transform duration-300 ${showExtraLabs ? "rotate-180" : ""}`} />
        </button>
      </div>

      {showExtraLabs && (
        <>
          {/* ========================================================
              SECTION 4: RECOMMENDED CONNECTIONS (HORIZONTAL MATRIX CARDS)
          ======================================================== */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
              Recommended Connections
            </span>
            <h3 className="font-display font-extrabold text-xl text-white">Recommended Match Panel</h3>
          </div>
          <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-xl border border-white/5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> 100% Pre-Vetted
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* CARD 1: TechWithSarah */}
          <div className="bg-slate-950/75 p-5.5 rounded-3xl border border-white/5 hover:border-purple-500/20 transition-all shadow-xl relative overflow-hidden flex flex-col justify-between group">
            
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2.5 rounded-2xl bg-slate-900 border border-white/5 flex items-center justify-center">👩‍💻</span>
                  <div>
                    <h4 className="text-base font-display font-extrabold text-white leading-tight">TechWithSarah</h4>
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mt-0.5">Education Creator</span>
                  </div>
                </div>
                <span className="text-xs font-bold font-mono px-2 py-0.5 bg-purple-500/10 border border-purple-500/25 rounded-md text-purple-400">
                  92% Match
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/5">
                <div className="text-xs text-slate-400">
                  <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-wider">Followers</span>
                  <strong className="text-white font-semibold block mt-0.5">245K Followers</strong>
                </div>
                <div className="text-xs text-slate-400">
                  <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-wider">Average Views</span>
                  <strong className="text-white font-semibold block mt-0.5">180K</strong>
                </div>
              </div>

              <div className="bg-slate-900/50 p-3 rounded-2xl border border-white/5 space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Audience Overlap</span>
                  <span className="text-cyan-400 font-bold">91%</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Expected Growth</span>
                  <span className="text-emerald-400 font-bold">+12%</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Potential Revenue</span>
                  <span className="text-pink-400 font-bold">₹18,000</span>
                </div>
              </div>
            </div>

            <div className="mt-5.5">
              <button
                onClick={() => handleConnectRequest(INITIAL_NODES[1], "Connect")}
                id="connect-techwithsarah-btn"
                className={`w-full py-2.5 px-4 rounded-xl font-display font-semibold text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  acceptedRequests["tech-with-sarah"]
                    ? "bg-emerald-500/25 border border-emerald-500/40 text-emerald-400"
                    : "bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.15)]"
                }`}
              >
                {acceptedRequests["tech-with-sarah"] ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Connected
                  </>
                ) : (
                  <>
                    <UserCheck className="w-4 h-4" />
                    Connect
                  </>
                )}
              </button>
            </div>
          </div>

          {/* CARD 2: AmanEdits */}
          <div className="bg-slate-950/75 p-5.5 rounded-3xl border border-white/5 hover:border-cyan-500/20 transition-all shadow-xl relative overflow-hidden flex flex-col justify-between group">
            
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2.5 rounded-2xl bg-slate-900 border border-white/5 flex items-center justify-center">✂️</span>
                  <div>
                    <h4 className="text-base font-display font-extrabold text-white leading-tight">AmanEdits</h4>
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mt-0.5">Video Editor</span>
                  </div>
                </div>
                <span className="text-xs font-bold font-mono px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/25 rounded-md text-cyan-400">
                  89% Match
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/5">
                <div className="text-xs text-slate-400">
                  <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-wider">Experience</span>
                  <strong className="text-white font-semibold block mt-0.5">Worked with 30 creators</strong>
                </div>
                <div className="text-xs text-slate-400">
                  <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-wider">Editing Style</span>
                  <strong className="text-cyan-400 font-semibold block mt-0.5">Fast-paced reels</strong>
                </div>
              </div>

              <div className="bg-slate-900/50 p-3 rounded-2xl border border-white/5 space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Sound Hooks Gain</span>
                  <span className="text-green-400 font-bold">+18%</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Review Turnaround</span>
                  <span className="text-slate-300 font-bold">24 Hours</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Price</span>
                  <span className="text-yellow-400 font-bold">₹8,000 / reel</span>
                </div>
              </div>
            </div>

            <div className="mt-5.5">
              <button
                onClick={() => handleConnectRequest(INITIAL_NODES[2], "Hire")}
                id="hire-amanedits-btn"
                className={`w-full py-2.5 px-4 rounded-xl font-display font-semibold text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  acceptedRequests["aman-edits"]
                    ? "bg-emerald-500/25 border border-emerald-500/40 text-emerald-400"
                    : "bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)]"
                }`}
              >
                {acceptedRequests["aman-edits"] ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Contract Hired
                  </>
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5 text-cyan-200" />
                    Hire Editor
                  </>
                )}
              </button>
            </div>
          </div>

          {/* CARD 3: DesignWizard */}
          <div className="bg-slate-950/75 p-5.5 rounded-3xl border border-white/5 hover:border-pink-500/20 transition-all shadow-xl relative overflow-hidden flex flex-col justify-between group">
            
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl p-2.5 rounded-2xl bg-slate-900 border border-white/5 flex items-center justify-center">🎨</span>
                  <div>
                    <h4 className="text-base font-display font-extrabold text-white leading-tight">DesignWizard</h4>
                    <span className="text-[10px] font-mono text-slate-500 uppercase block mt-0.5">Thumbnail Designer</span>
                  </div>
                </div>
                <span className="text-xs font-bold font-mono px-2 py-0.5 bg-pink-500/10 border border-pink-500/25 rounded-md text-pink-400">
                  95% Match
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/5">
                <div className="text-xs text-slate-400">
                  <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-wider">CTR Improvement</span>
                  <strong className="text-emerald-400 font-semibold block mt-0.5">+22% CTR Boost</strong>
                </div>
                <div className="text-xs text-slate-400">
                  <span className="block text-[9px] font-mono text-slate-500 uppercase tracking-wider">Projects Completed</span>
                  <strong className="text-white font-semibold block mt-0.5">120</strong>
                </div>
              </div>

              <div className="bg-slate-900/50 p-3 rounded-2xl border border-white/5 space-y-2 text-xs font-mono">
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">A/B Testing Support</span>
                  <span className="text-cyan-400 font-bold">Standard</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Software Suite</span>
                  <span className="text-slate-300 font-bold">Photoshop + AI</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="text-slate-400">Standard rate</span>
                  <span className="text-yellow-400 font-bold">₹6,000 / pack</span>
                </div>
              </div>
            </div>

            <div className="mt-5.5">
              <button
                onClick={() => handleConnectRequest(INITIAL_NODES[3], "Book")}
                id="book-designwizard-btn"
                className={`w-full py-2.5 px-4 rounded-xl font-display font-semibold text-xs tracking-wider transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  acceptedRequests["design-wizard"]
                    ? "bg-emerald-500/25 border border-emerald-500/40 text-emerald-400"
                    : "bg-pink-600 hover:bg-pink-500 text-white shadow-[0_0_15px_rgba(236,72,153,0.15)]"
                }`}
              >
                {acceptedRequests["design-wizard"] ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Consultation Booked
                  </>
                ) : (
                  <>
                    <HelpCircle className="w-3.5 h-3.5 text-pink-200" />
                    Book Consultation
                  </>
                )}
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* SECTION 6 & SECTION 7 ROW GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">

        {/* SECTION 6: COLLABORATION SIMULATOR */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-slate-950/75 border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-[70px] pointer-events-none" />
          
          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block font-bold">
                Action Projection Simulator
              </span>
              <h3 className="font-display font-extrabold text-lg text-white mt-1">Cross-Exposure Lab</h3>
            </div>

            <form onSubmit={handleSimulate} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10.5px] font-mono text-slate-400 uppercase tracking-wide block">Select Partner Node</label>
                <div className="flex gap-2">
                  <select
                    value={simTargetId}
                    onChange={(e) => setSimTargetId(e.target.value)}
                    className="flex-1 bg-slate-900 border border-white/10 rounded-xl py-2 px-3.5 text-xs text-slate-200 outline-none focus:border-purple-500/50 font-sans"
                  >
                    {nodes.filter(n => n.id !== "you").map(n => (
                      <option key={n.id} value={n.id}>
                        {n.name} ({n.role} • {n.matchScore}% match)
                      </option>
                    ))}
                  </select>

                  <button
                    type="submit"
                    id="simulate-collab-btn"
                    disabled={isSimulating}
                    className="py-2.5 px-4 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-xs font-bold text-white transition-all disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                  >
                    {isSimulating ? (
                      <>
                        <RotateCcw className="w-3.5 h-3.5 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 text-purple-200" />
                        Simulate
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>

            {/* Simulated outputs */}
            <div className="bg-slate-900/40 p-4.5 rounded-2.5xl border border-white/5 space-y-4">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block">Predicted Outcomes</span>

              <div className="grid grid-cols-2 gap-3.5">
                
                <div className="bg-slate-950/60 p-3 rounded-xl border border-white/5 relative group/metric">
                  <div className="absolute top-1 right-2 text-xs opacity-40 text-purple-400 group-hover/metric:opacity-100 transition-all font-mono">
                    📈
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono block uppercase">Expected Views</span>
                  {isSimulating ? (
                    <div className="h-6 w-16 bg-white/5 rounded animate-pulse mt-1" />
                  ) : (
                    <span className="text-base font-bold font-mono text-white mt-0.5 block">
                      {simResults ? simResults.views.toLocaleString() : "320,000"} <span className="text-[10px] text-slate-500 font-normal">views</span>
                    </span>
                  )}
                </div>

                <div className="bg-slate-950/60 p-3 rounded-xl border border-white/5 relative group/metric">
                  <div className="absolute top-1 right-2 text-xs opacity-40 text-cyan-400 group-hover/metric:opacity-100 transition-all font-mono">
                    ✦
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono block uppercase">Followers Gained</span>
                  {isSimulating ? (
                    <div className="h-6 w-16 bg-white/5 rounded animate-pulse mt-1" />
                  ) : (
                    <span className="text-base font-bold font-mono text-emerald-400 mt-0.5 block">
                      +{simResults ? simResults.followers.toLocaleString() : "8,500"} <span className="text-[10px] text-slate-500 font-normal">fans</span>
                    </span>
                  )}
                </div>

                <div className="bg-slate-950/60 p-3 rounded-xl border border-white/5 relative group/metric">
                  <div className="absolute top-1 right-2 text-xs opacity-40 text-pink-400 group-hover/metric:opacity-100 transition-all font-mono">
                    ₹
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono block uppercase">Estimated Revenue</span>
                  {isSimulating ? (
                    <div className="h-6 w-16 bg-white/5 rounded animate-pulse mt-1" />
                  ) : (
                    <span className="text-base font-bold font-mono text-pink-400 mt-0.5 block">
                      ₹{simResults ? simResults.revenue.toLocaleString() : "24,000"} <span className="text-[10px] text-slate-500 font-normal">INR</span>
                    </span>
                  )}
                </div>

                <div className="bg-slate-950/60 p-3 rounded-xl border border-white/5 relative group/metric">
                  <div className="absolute top-1 right-2 text-xs opacity-40 text-yellow-400 group-hover/metric:opacity-100 transition-all font-mono">
                    ⚡
                  </div>
                  <span className="text-[9px] text-slate-400 font-mono block uppercase">Engagement Boost</span>
                  {isSimulating ? (
                    <div className="h-6 w-16 bg-white/5 rounded animate-pulse mt-1" />
                  ) : (
                    <span className="text-base font-bold font-mono text-cyan-300 mt-0.5 block">
                      +{simResults ? simResults.engagement : "2.3"}% <span className="text-[10px] text-slate-500 font-normal">spike</span>
                    </span>
                  )}
                </div>

              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/5 text-[10px] font-mono text-slate-500 flex justify-between">
            <span>Powered by Creova Sim Engine</span>
            <span>Error tolerance: &lt;1.8%</span>
          </div>
        </div>

        {/* SECTION 7: CREATOR TWIN AI chatbot interface */}
        <div className="lg:col-span-6 p-6 rounded-3xl bg-slate-950/75 border border-white/5 shadow-2xl relative overflow-hidden flex flex-col justify-between h-[385px] lg:h-auto">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-[70px] pointer-events-none" />
          
          <div className="space-y-4 h-full flex flex-col justify-between">
            
            <div className="flex items-center justify-between pb-2.5 border-b border-white/5">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block font-bold">
                  Interactive Twin Bot
                </span>
                <h3 className="font-display font-extrabold text-lg text-white mt-1">Creator Twin AI</h3>
              </div>
              <span className="py-1 px-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Channel Twin Sync
              </span>
            </div>

            {/* Chat Messages Log Area */}
            <div className="flex-1 overflow-y-auto px-1.5 py-3 space-y-3 max-h-[180px] min-h-[140px] text-xs font-sans scrollbar-thin">
              {chatMessages.map((m, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                    m.sender === "user" 
                      ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-tr-none" 
                      : "bg-slate-900 border border-white/10 text-slate-300 rounded-tl-none font-light"
                  }`}>
                    {m.sender === "ai" && <span className="text-[10px] uppercase font-mono tracking-widest text-[#06B6D4] font-bold block mb-1">🤖 Twin Bot</span>}
                    <p className="whitespace-pre-line text-xs font-light">{m.text}</p>
                  </div>
                </div>
              ))}

              {isChatTyping && (
                <div className="flex justify-start">
                  <div className="bg-slate-900 border border-white/5 p-3 rounded-2xl rounded-tl-none text-slate-400 italic">
                    <span className="inline-flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" />
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "0.2s" }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-bounce" style={{ animationDelay: "0.4s" }} />
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Helper Suggestions */}
            <div className="pt-2">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block mb-2 font-bold">Suggested Prompts</span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => handleChatSuggestion("Who should I collaborate with this month?")}
                  className="text-[9px] font-mono px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-white/5 rounded-xl text-slate-300 hover:text-white transition-all cursor-pointer"
                >
                  🔍 Target Partners?
                </button>
                <button
                  onClick={() => handleChatSuggestion("Tell me about TechWithSarah metrics alignment.")}
                  className="text-[9px] font-mono px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-white/5 rounded-xl text-slate-300 hover:text-white transition-all cursor-pointer"
                >
                  📊 Sarah Overlap info?
                </button>
                <button
                  onClick={() => handleChatSuggestion("Which sponsorships fit my audience best?")}
                  className="text-[9px] font-mono px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 border border-white/5 rounded-xl text-slate-300 hover:text-white transition-all cursor-pointer"
                >
                  💎 Adobe Deal Value?
                </button>
              </div>
            </div>

            {/* Message input bar */}
            <form onSubmit={handleSendMessage} className="relative mt-2.5 flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask Creator Twin AI about optimal connections..."
                className="flex-1 bg-slate-900 border border-white/10 rounded-xl py-2 px-3.5 text-xs text-slate-200 outline-none focus:border-cyan-500/50"
              />
              <button
                type="submit"
                className="p-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white flex items-center justify-center cursor-pointer transition-all shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </div>
        </div>

      </div>

        </>
      )}

    </div>
  );
}

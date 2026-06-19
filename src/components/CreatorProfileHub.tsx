import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  User, 
  MapPin, 
  Globe, 
  Languages, 
  Sparkles, 
  Plus, 
  X, 
  Instagram, 
  Youtube, 
  Linkedin, 
  Facebook, 
  Twitter, 
  ExternalLink, 
  RefreshCw, 
  Sliders, 
  Award, 
  Shield, 
  Fingerprint, 
  Lock, 
  Settings2, 
  AlertTriangle, 
  Heart, 
  TrendingUp, 
  Briefcase, 
  Clock, 
  Coins, 
  Check, 
  Eye, 
  Zap, 
  Percent, 
  Laptop, 
  Key, 
  Smartphone, 
  Bell, 
  Trash2,
  ChevronRight 
} from "lucide-react";

interface CreatorProfileHubProps {
  onNotify: (message: string) => void;
  accentColor?: "purple" | "cyan" | "pink";
  userFullName: string;
  setUserFullName: (val: string) => void;
  creatorHandle: string;
  setCreatorHandle: (val: string) => void;
  creatorNiche: string;
  setCreatorNiche: (val: string) => void;
  creatorAvatar: string;
  setCreatorAvatar: (val: string) => void;
}

export default function CreatorProfileHub({ 
  onNotify, 
  accentColor = "purple",
  userFullName,
  setUserFullName,
  creatorHandle,
  setCreatorHandle,
  creatorNiche,
  setCreatorNiche,
  creatorAvatar,
  setCreatorAvatar
}: CreatorProfileHubProps) {
  // ---------------------------------------------------------------------------
  // SECTION 1 — PROFILE HEADER STATES
  // ---------------------------------------------------------------------------
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profilePic, setProfilePic] = useState(creatorAvatar || "🌌");
  const [isPicPickerOpen, setIsPicPickerOpen] = useState(false);
  const [profileData, setProfileData] = useState({
    name: userFullName || "Sarah Johnson",
    username: creatorHandle || "@sarahcreates",
    bio: "AI Educator | Productivity Creator",
    location: "India",
    languages: "English, Hindi"
  });
  
  const [niches, setNiches] = useState<string[]>(["Education", "Technology", "Productivity", "Startups"]);
  const [newNiche, setNewNiche] = useState("");

  const [tempProfile, setTempProfile] = useState({ ...profileData });

  // Sync internal state with external props on change
  useEffect(() => {
    setProfileData(prev => ({
      ...prev,
      name: userFullName,
      username: creatorHandle
    }));
    setTempProfile(prev => ({
      ...prev,
      name: userFullName,
      username: creatorHandle
    }));
  }, [userFullName, creatorHandle]);

  useEffect(() => {
    setProfilePic(creatorAvatar);
  }, [creatorAvatar]);

  useEffect(() => {
    if (creatorNiche && !niches.includes(creatorNiche)) {
      setNiches(prev => {
        if (prev.includes(creatorNiche)) return prev;
        return [creatorNiche, ...prev.filter(x => x !== "Education" && x !== "Vlog & Tech" && x !== "Technology" && x !== "Productivity")];
      });
    }
  }, [creatorNiche]);

  const avatarOptions = [
    "🌌", "🎨", "🎙️", "🎥", "🚀", "🕹️", "🎶", "🧠", "👩‍🚀", "🧑‍💻", "🤖", "🦄"
  ];

  const handleAddNiche = (e: React.FormEvent) => {
    e.preventDefault();
    if (newNiche.trim() && !niches.includes(newNiche.trim())) {
      setNiches([...niches, newNiche.trim()]);
      setCreatorNiche(newNiche.trim()); // update parent niche state
      setNewNiche("");
      onNotify(`Niche "${newNiche.trim()}" added to creator telemetry.`);
    }
  };

  const handleRemoveNiche = (target: string) => {
    setNiches(niches.filter(n => n !== target));
    onNotify(`Niche "${target}" removed.`);
  };

  const handleSaveProfile = () => {
    setProfileData({ ...tempProfile });
    setUserFullName(tempProfile.name);
    setCreatorHandle(tempProfile.username);
    setIsEditingProfile(false);
    onNotify("Creator core telemetry profile saved and updated successfully.");
  };

  const handleCancelProfileEdit = () => {
    setTempProfile({ ...profileData });
    setIsEditingProfile(false);
  };

  // ---------------------------------------------------------------------------
  // SECTION 2 — SOCIAL ACCOUNTS STATES
  // ---------------------------------------------------------------------------
  const [socials, setSocials] = useState([
    { id: "instagram", name: "Instagram", handle: "@SarahCreates", metric: "245K Followers", icon: Instagram, connected: true, metricName: "Followers", value: 245000, theme: "from-pink-500 to-rose-500" },
    { id: "youtube", name: "YouTube", handle: "@SarahCreatesYT", metric: "82K Subscribers", icon: Youtube, connected: true, metricName: "Subscribers", value: 82000, theme: "from-red-500 to-amber-500" },
    { id: "linkedin", name: "LinkedIn", handle: "Sarah Johnson", metric: "12K Followers", icon: Linkedin, connected: true, metricName: "Followers", value: 12000, theme: "from-blue-600 to-cyan-500" },
    { id: "x", name: "X (Twitter)", handle: "@sarahcreates", metric: "18K Followers", icon: Twitter, connected: false, metricName: "Followers", value: 18000, theme: "from-slate-700 to-slate-900" },
    { id: "facebook", name: "Facebook Page", handle: "Sarah Creates", metric: "9K Followers", icon: Facebook, connected: false, metricName: "Followers", value: 9000, theme: "from-indigo-600 to-purple-500" },
    { id: "pinterest", name: "Pinterest", handle: "Sarah Creates Hub", metric: "6K Followers", icon: Globe, connected: false, metricName: "Followers", value: 6000, theme: "from-red-600 to-orange-500" },
    { id: "medium", name: "Medium", handle: "Sarah Creates Medium", metric: "Writer Profile", icon: Globe, connected: false, metricName: "Followers", value: 1200, theme: "from-emerald-600 to-teal-500" }
  ]);

  const [personalWebsite, setPersonalWebsite] = useState("www.sarahcreates.com");
  const [isEditingWebsite, setIsEditingWebsite] = useState(false);
  const [tempWebsite, setTempWebsite] = useState("www.sarahcreates.com");

  const [autoSync, setAutoSync] = useState(true);
  const [isRefreshingAnalytics, setIsRefreshingAnalytics] = useState(false);
  const [oauthModalPlatform, setOauthModalPlatform] = useState<string | null>(null);
  const [oauthStep, setOauthStep] = useState<"scopes" | "authenticating" | "success">("scopes");
  const [oauthScopes, setOauthScopes] = useState<string[]>([]);
  const [oauthHandleInput, setOauthHandleInput] = useState("");

  const startOAuthFlow = (platformId: string) => {
    setOauthModalPlatform(platformId);
    setOauthStep("scopes");
    const p = socials.find(s => s.id === platformId);
    setOauthHandleInput(p ? (p.handle !== `Unlinked` ? p.handle : `@sarahCreates_new`) : `@sarahCreates_new`);
    
    if (platformId === "instagram") {
      setOauthScopes(["read_user_profile", "read_insights_analytics", "publish_content_reels"]);
    } else if (platformId === "youtube") {
      setOauthScopes(["youtube.readonly", "youtube.upload_shorts", "youtube.analytics"]);
    } else if (platformId === "linkedin") {
      setOauthScopes(["r_liteprofile", "r_organization_social", "w_member_social"]);
    } else {
      setOauthScopes(["read_user_profile", "read_analytics"]);
    }
  };

  const confirmOAuthSimulation = () => {
    setOauthStep("authenticating");
    setTimeout(() => {
      setOauthStep("success");
      setTimeout(() => {
        setSocials(socials.map(s => {
          if (s.id === oauthModalPlatform) {
            return {
              ...s,
              connected: true,
              handle: oauthHandleInput.startsWith("@") || oauthModalPlatform === "linkedin" ? oauthHandleInput : "@" + oauthHandleInput
            };
          }
          return s;
        }));
        onNotify(`Successfully connected ${oauthModalPlatform?.toUpperCase()} secure channel.`);
        setOauthModalPlatform(null);
      }, 1500);
    }, 2000);
  };

  const disconnectSocial = (id: string) => {
    setSocials(socials.map(s => {
      if (s.id === id) {
        return { ...s, connected: false };
      }
      return s;
    }));
    onNotify(`Disconnected ${id.toUpperCase()} channel.`);
  };

  const handleRefreshAnalytics = () => {
    setIsRefreshingAnalytics(true);
    onNotify("Scanning all secure connected platforms API points...");
    setTimeout(() => {
      setIsRefreshingAnalytics(false);
      // Give some micro variances to simulate live metrics fetch
      setSocials(prev => prev.map(s => {
        if (!s.connected) return s;
        const delta = Math.floor((Math.random() - 0.2) * 500);
        const newValue = Math.max(100, s.value + delta);
        let metricStr = `${newValue.toLocaleString()}`;
        if (newValue >= 1000) {
          metricStr = `${(newValue / 1000).toFixed(s.id === "linkedin" ? 1 : 0)}K`;
        }
        return {
          ...s,
          value: newValue,
          metric: `${metricStr} ${s.metricName}`
        };
      }));
      onNotify("Analytics telemetry refreshed. All sync logs are clear!");
    }, 2500);
  };

  // ---------------------------------------------------------------------------
  // SECTION 3 — AUDIENCE INSIGHTS STATES
  // ---------------------------------------------------------------------------
  const [activeInsightTab, setActiveInsightTab] = useState<"demographics" | "geography" | "interests">("demographics");

  // ---------------------------------------------------------------------------
  // SECTION 4 — BRAND PREFERENCES STATES
  // ---------------------------------------------------------------------------
  const [brandCategories, setBrandCategories] = useState([
    { name: "Technology", selected: true },
    { name: "Education", selected: true },
    { name: "Fashion", selected: true },
    { name: "Gaming", selected: true },
    { name: "Finance", selected: true },
    { name: "Fitness", selected: false },
    { name: "Lifestyle", selected: false }
  ]);

  const [minBudget, setMinBudget] = useState(15000);
  const [preferredDeliverables, setPreferredDeliverables] = useState([
    { name: "Instagram Reels", active: true },
    { name: "YouTube Shorts", active: true },
    { name: "Stories", active: true },
    { name: "UGC Videos", active: true },
    { name: "Long-form Videos", active: true },
    { name: "Newsletter Sponsor", active: false }
  ]);

  const [acceptBrandRequests, setAcceptBrandRequests] = useState(true);

  const toggleBrandCategory = (name: string) => {
    setBrandCategories(brandCategories.map(c => 
      c.name === name ? { ...c, selected: !c.selected } : c
    ));
  };

  const toggleDeliverable = (name: string) => {
    setPreferredDeliverables(preferredDeliverables.map(d => 
      d.name === name ? { ...d, active: !d.active } : d
    ));
  };

  // ---------------------------------------------------------------------------
  // SECTION 5 — AI SETTINGS STATES
  // ---------------------------------------------------------------------------
  const [aiPersonality, setAiPersonality] = useState<"Professional" | "Friendly" | "Funny" | "Educational">("Educational");
  const [postingFrequency, setPostingFrequency] = useState<"3 posts/week" | "5 posts/week" | "Daily">("5 posts/week");
  const [aiTargetPlatforms, setAiTargetPlatforms] = useState([
    { name: "Instagram", enabled: true },
    { name: "YouTube", enabled: true },
    { name: "LinkedIn", enabled: true },
    { name: "X", enabled: true },
    { name: "Facebook", enabled: false },
    { name: "Pinterest", enabled: false }
  ]);

  const toggleAiPlatform = (name: string) => {
    setAiTargetPlatforms(aiTargetPlatforms.map(p => 
      p.name === name ? { ...p, enabled: !p.enabled } : p
    ));
  };

  // ---------------------------------------------------------------------------
  // SECTION 6 — REVENUE SETTINGS STATES
  // ---------------------------------------------------------------------------
  const [currentIncome, setCurrentIncome] = useState(80000);
  const [targetIncome, setTargetIncome] = useState(200000);
  const [monetizationPrefs, setMonetizationPrefs] = useState([
    { name: "Brand Deals", checked: true },
    { name: "Affiliate Marketing", checked: true },
    { name: "Digital Products", checked: true },
    { name: "Paid Communities", checked: true },
    { name: "Courses", checked: true },
    { name: "Consulting", checked: false }
  ]);

  const toggleMonetizationPref = (name: string) => {
    setMonetizationPrefs(monetizationPrefs.map(m => 
      m.name === name ? { ...m, checked: !m.checked } : m
    ));
  };

  // ---------------------------------------------------------------------------
  // SECTION 7 — ACHIEVEMENTS
  // ---------------------------------------------------------------------------
  const badgesList = [
    { title: "🔥 Fast Growing", desc: "Achieved over 20% follower acceleration in 30 days.", active: true, rarity: "Rare", progressColor: "bg-amber-500" },
    { title: "🚀 Consistent Creator", desc: "Maintained standard posting parameters for 12 weeks.", active: true, rarity: "Epic", progressColor: "bg-purple-500" },
    { title: "💰 Top Earner", desc: "Crossed campaign baseline targets for consecutive months.", active: true, rarity: "Legendary", progressColor: "bg-pink-500" },
    { title: "🤝 Collaboration Expert", desc: "Successfully brokered and closed 5+ joint telemetry deals.", active: true, rarity: "Uncommon", progressColor: "bg-cyan-500" }
  ];

  // ---------------------------------------------------------------------------
  // SECTION 8 — SECURITY STATES
  // ---------------------------------------------------------------------------
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordForm, setPasswordForm] = useState({ old: "", new: "", confirm: "" });
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [showQrSimulation, setShowQrSimulation] = useState(false);
  const [sessions, setSessions] = useState([
    { id: "1", device: "Chrome / Linux CLI (This Device)", location: "Mumbai, India", ip: "103.88.24.112", active: true },
    { id: "2", device: "Creator OS Node - Desktop App", location: "Mumbai, India", ip: "103.88.24.112", active: false },
    { id: "3", device: "Android Port System // Pixel 8 Pro", location: "Delhi, India", ip: "49.36.192.51", active: false }
  ]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState("");

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.new !== passwordForm.confirm) {
      onNotify("Encryption error: New passwords do NOT match!");
      return;
    }
    onNotify("Security database updated: Password successfully re-encrypted.");
    setShowPasswordModal(false);
    setPasswordForm({ old: "", new: "", confirm: "" });
  };

  const toggleTwoFactor = () => {
    if (!twoFactorAuth) {
      setShowQrSimulation(true);
    } else {
      setTwoFactorAuth(false);
      onNotify("Two-Factor Authentication deactivated.");
    }
  };

  const confirmTwoFactorSetup = () => {
    setTwoFactorAuth(true);
    setShowQrSimulation(false);
    onNotify("Multi-factor dynamic login protocol successfully deployed.");
  };

  const revokeSession = (id: string, device: string) => {
    setSessions(sessions.filter(s => s.id !== id));
    onNotify(`Terminated security session token on ${device}.`);
  };

  const handleDeleteAccount = () => {
    if (deleteConfirmText === "DELETE PROFILE") {
      onNotify("CRITICAL SEQUENCE TRIGGERED: All telemetry, social links, and AI preferences cleared. Rebooting system state...");
      setShowDeleteModal(false);
      setDeleteConfirmText("");
      setTimeout(() => {
        window.location.reload();
      }, 2500);
    } else {
      onNotify("Security check failed: confirmation word is incorrect.");
    }
  };

  // Accent mapping helpers
  const gBorderAccent = accentColor === "cyan" 
    ? "focus-within:border-cyan-500/50 hover:border-cyan-500/15" 
    : accentColor === "pink"
      ? "focus-within:border-pink-500/50 hover:border-pink-500/15"
      : "focus-within:border-purple-500/50 hover:border-purple-500/15";

  const gTextAccent = accentColor === "cyan" ? "text-cyan-400" : accentColor === "pink" ? "text-pink-400" : "text-purple-400";
  const gBgAccent = accentColor === "cyan" ? "bg-cyan-500" : accentColor === "pink" ? "bg-pink-500" : "bg-purple-500";
  const gRingAccent = accentColor === "cyan" ? "focus:ring-cyan-400" : accentColor === "pink" ? "focus:ring-pink-400" : "focus:ring-purple-400";
  const gBorderOnly = accentColor === "cyan" ? "border-cyan-500" : accentColor === "pink" ? "border-pink-500" : "border-purple-500";
  const gHoverBorder = accentColor === "cyan" ? "hover:border-cyan-500/40" : accentColor === "pink" ? "hover:border-pink-500/40" : "hover:border-purple-500/40";
  const gGradientBg = accentColor === "cyan" 
    ? "from-cyan-600 to-teal-500" 
    : accentColor === "pink" 
      ? "from-pink-600 to-rose-500" 
      : "from-purple-600 to-pink-500";
  
  return (
    <div className="space-y-12 pb-24 text-slate-100 max-w-7xl mx-auto font-sans leading-relaxed">
      
      {/* HEADER TITLE SUMMARY */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-6">
        <div className="text-left">
          <div className="flex items-center gap-2 mb-1.5">
            <div className={`h-2.5 w-2.5 rounded-full ${gBgAccent} shadow-[0_0_8px_currentColor] animate-ping`} />
            <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${gTextAccent}`}>SYSTEM // IDENTITY MANAGER</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-extrabold text-white tracking-tight leading-none">
            Creator Profile Hub
          </h1>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            One core profile power-mapping every algorithmic and cooperative AI decision on Creova OS.
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={handleRefreshAnalytics}
            disabled={isRefreshingAnalytics}
            className={`flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider bg-slate-900 border border-white/10 hover:border-white/20 text-slate-200 transition-all cursor-pointer ${isRefreshingAnalytics ? "opacity-50 cursor-not-allowed" : "active:scale-95"}`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshingAnalytics ? "animate-spin text-purple-400" : ""}`} />
            {isRefreshingAnalytics ? "Refreshing Telemetry..." : "Refresh Analytics"}
          </button>
        </div>
      </div>

      {/* MAIN CONTAINER GRIDS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT PANEL: PROFILE HEADER & PREFERENCES (lg:col-span-8) */}
        <div className="lg:col-span-8 space-y-8">
          
          {/* ====================================================
              SECTION 1 — PROFILE HEADER (LARGE GLASS CARD)
              ==================================================== */}
          <div className="rounded-[24px] p-6 sm:p-8 bg-slate-950/60 border border-white/5 relative overflow-hidden backdrop-blur-md shadow-2xl">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-400/5 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="relative flex flex-col md:flex-row items-center md:items-start gap-6 text-left">
              
              {/* Profile Pic Container */}
              <div className="relative group shrink-0">
                <div className={`w-28 h-28 rounded-2xl bg-gradient-to-br ${gGradientBg} p-[2px] shadow-[0_0_30px_rgba(139,92,246,0.15)] flex items-center justify-center relative transition-transform duration-300 group-hover:scale-105`}>
                  <div className="w-full h-full bg-slate-950 rounded-2xl flex items-center justify-center text-5xl">
                    {profilePic}
                  </div>
                </div>
                
                <button
                  onClick={() => setIsPicPickerOpen(!isPicPickerOpen)}
                  className="absolute -bottom-2 -right-2 p-1.5 bg-slate-900 hover:bg-slate-800 border border-white/10 hover:border-purple-400 text-purple-300 text-[10px] rounded-lg shadow-lg font-mono font-bold transition-colors cursor-pointer"
                >
                  Edit Avatar
                </button>

                {/* Microinteraction: Avatar Emoji Picker dropdown */}
                <AnimatePresence>
                  {isPicPickerOpen && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      className="absolute z-20 top-24 left-0 w-44 p-3 bg-slate-900 border border-white/15 rounded-xl shadow-xl grid grid-cols-4 gap-2"
                    >
                      {avatarOptions.map((emo) => (
                        <button
                          key={emo}
                          onClick={() => {
                            setProfilePic(emo);
                            setCreatorAvatar(emo);
                            setIsPicPickerOpen(false);
                            onNotify(`Avatar updated to: ${emo}`);
                          }}
                          className="text-2xl p-1 hover:bg-white/5 rounded-lg active:scale-90 transition-all cursor-pointer text-center"
                        >
                          {emo}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Identity details */}
              <div className="flex-1 space-y-4 w-full">
                {isEditingProfile ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-slate-400 uppercase tracking-wider font-bold">Creator Name</label>
                      <input 
                        type="text"
                        value={tempProfile.name}
                        onChange={(e) => setTempProfile({ ...tempProfile, name: e.target.value })}
                        className={`w-full bg-slate-900/80 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400 focus:ring-1 ${gRingAccent}`}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-slate-400 uppercase tracking-wider font-bold">Username Handle</label>
                      <input 
                        type="text"
                        value={tempProfile.username}
                        onChange={(e) => setTempProfile({ ...tempProfile, username: e.target.value })}
                        className={`w-full bg-slate-900/80 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400 focus:ring-1 ${gRingAccent}`}
                      />
                    </div>
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-[9px] font-mono text-slate-400 uppercase tracking-wider font-bold">Profile Bio</label>
                      <textarea
                        value={tempProfile.bio}
                        onChange={(e) => setTempProfile({ ...tempProfile, bio: e.target.value })}
                        rows={2}
                        className={`w-full bg-slate-900/80 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400 focus:ring-1 ${gRingAccent} resize-none`}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-slate-400 uppercase tracking-wider font-bold">Location Country</label>
                      <input 
                        type="text"
                        value={tempProfile.location}
                        onChange={(e) => setTempProfile({ ...tempProfile, location: e.target.value })}
                        className={`w-full bg-slate-900/80 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400 focus:ring-1 ${gRingAccent}`}
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-mono text-slate-400 uppercase tracking-wider font-bold">Active Languages (comma split)</label>
                      <input 
                        type="text"
                        value={tempProfile.languages}
                        onChange={(e) => setTempProfile({ ...tempProfile, languages: e.target.value })}
                        className={`w-full bg-slate-900/80 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-400 focus:ring-1 ${gRingAccent}`}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-1.5 text-center md:text-left">
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3 justify-center md:justify-start">
                      <h2 className="text-2xl font-display font-extrabold text-white tracking-tight">{profileData.name}</h2>
                      <span className={`text-xs font-mono font-medium ${gTextAccent}`}>{profileData.username}</span>
                    </div>
                    <p className="text-xs text-slate-300 max-w-lg italic font-sans leading-relaxed">{profileData.bio}</p>
                    
                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 pt-2 text-[11px] text-slate-400 justify-center md:justify-start">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" />
                        {profileData.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Languages className="w-3.5 h-3.5 text-slate-500" />
                        Spoken: {profileData.languages}
                      </span>
                    </div>
                  </div>
                )}

                {/* Content Niches Section */}
                <div className="space-y-2 pt-4 border-t border-white/5 text-center md:text-left">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Content Niches Telemetry</span>
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                    {niches.map((n) => (
                      <span 
                        key={n} 
                        className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-mono font-bold tracking-tight rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300"
                      >
                        {n}
                        <button 
                          onClick={() => handleRemoveNiche(n)} 
                          className="hover:text-red-400 text-slate-400 transition-colors focus:outline-none cursor-pointer"
                        >
                          <X className="w-2.5 h-2.5" />
                        </button>
                      </span>
                    ))}
                    
                    {/* Add Custom Tag Form Inline */}
                    <form onSubmit={handleAddNiche} className="inline-flex items-center">
                      <input 
                        type="text"
                        value={newNiche}
                        onChange={(e) => setNewNiche(e.target.value)}
                        placeholder="+ Add Niche"
                        className="bg-transparent border border-white/10 hover:border-white/20 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 px-2.5 py-1 text-[9px] font-mono font-bold rounded-lg text-slate-300 w-24 focus:w-36 transition-all outline-none"
                      />
                    </form>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3 pt-4">
                  {isEditingProfile ? (
                    <>
                      <button 
                        onClick={handleCancelProfileEdit}
                        className="py-1.5 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider border border-white/10 hover:bg-white/5 text-slate-400 hover:text-white transition-all cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button 
                        onClick={handleSaveProfile}
                        className={`py-1.5 px-5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider text-white bg-gradient-to-r ${gGradientBg} shadow-lg shadow-purple-500/10 hover:opacity-95 transition-all cursor-pointer`}
                      >
                        Save Changes
                      </button>
                    </>
                  ) : (
                    <button 
                      onClick={() => setIsEditingProfile(true)}
                      className="py-1.5 px-4 rounded-xl text-xs font-mono font-bold uppercase tracking-wider border border-white/15 hover:border-purple-400 text-slate-300 hover:text-white transition-all cursor-pointer"
                    >
                      Edit Profile
                    </button>
                  )}
                </div>

              </div>

            </div>
          </div>

          {/* ====================================================
              SECTION 2 — SOCIAL ACCOUNTS (CONNECTED PLATFORMS)
              ==================================================== */}
          <div className="rounded-[24px] p-6 bg-slate-950/60 border border-white/5 space-y-6 text-left relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Channel Matrix</span>
                <h3 className="text-lg font-display font-bold text-white">Connected Platforms</h3>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 bg-slate-900 border border-white/5 p-2 rounded-xl">
                  <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">24h Auto Sync</span>
                  <input 
                    type="checkbox" 
                    checked={autoSync}
                    onChange={() => {
                      setAutoSync(!autoSync);
                      onNotify(`24-hour metric synchronization state ${!autoSync ? "activated" : "deactivated"}.`);
                    }}
                    className="accent-cyan-400 w-3.5 h-3.5 cursor-pointer" 
                  />
                </div>
              </div>
            </div>

            {/* Platform grids */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {socials.map((soc) => {
                const Icon = soc.icon;
                return (
                  <div 
                    key={soc.id}
                    className={`rounded-2xl border ${soc.connected ? "bg-slate-900/80 border-white/10" : "bg-slate-950/40 border-white/5 bg-radial"} p-4 flex flex-col justify-between h-[150px] relative transition-all hover:bg-slate-900 group ${gBorderAccent}`}
                  >
                    
                    {/* Top Row details */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-xl bg-gradient-to-tr ${soc.theme} bg-opacity-20 flex items-center justify-center text-white scale-100 group-hover:scale-105 transition-transform`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-xs font-bold text-white block leading-tight">{soc.name}</span>
                          <span className="text-[10px] font-mono text-slate-400 line-clamp-1">{soc.connected ? soc.handle : "Unlinked"}</span>
                        </div>
                      </div>
                      
                      {soc.connected ? (
                        <span className="text-[8px] font-mono font-bold text-emerald-400 py-0.5 px-2 bg-emerald-500/10 rounded-full">SYNCED</span>
                      ) : (
                        <span className="text-[8px] font-mono font-bold text-slate-500 py-0.5 px-2 bg-white/5 rounded-full">OFFLINE</span>
                      )}
                    </div>

                    {/* Metric Row */}
                    <div className="py-2.5">
                      {soc.connected ? (
                        <div>
                          <span className="text-[9px] font-mono text-slate-500 uppercase font-medium block leading-none mb-1">{soc.metricName}</span>
                          <span className={`text-lg font-display font-extrabold ${gTextAccent} tracking-tight`}>{soc.metric}</span>
                        </div>
                      ) : (
                        <p className="text-[10px] text-slate-500 italic">No metrics synchronized yet.</p>
                      )}
                    </div>

                    {/* Action buttons Bottom */}
                    <div className="flex items-center justify-between border-t border-white/5 pt-2.5 mt-auto">
                      {soc.connected ? (
                        <>
                          <span className="text-[8px] text-slate-500 font-mono">OAuth Active</span>
                          <button 
                            onClick={() => disconnectSocial(soc.id)}
                            className="text-[10px] font-mono font-bold text-slate-500 hover:text-red-400 transition-colors uppercase cursor-pointer"
                          >
                            Disconnect
                          </button>
                        </>
                      ) : (
                        <button 
                          onClick={() => startOAuthFlow(soc.id)}
                          className={`w-full text-center py-1 bg-white/5 hover:bg-purple-500/10 border border-white/5 rounded-lg text-[10px] font-mono font-bold uppercase transition-all text-slate-400 hover:text-white cursor-pointer ${gHoverBorder}`}
                        >
                          Connect Account
                        </button>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>

            {/* 8. Personal Web Link */}
            <div className="p-4 rounded-2xl bg-slate-900/50 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-slate-950 flex items-center justify-center text-slate-400">
                  <Globe className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold leading-none mb-1">PERSONAL PORTFOLIO DOMAIN</span>
                  {isEditingWebsite ? (
                    <input 
                      type="text" 
                      value={tempWebsite} 
                      onChange={(e) => setTempWebsite(e.target.value)}
                      className={`bg-slate-950 border border-white/10 text-xs text-white rounded-lg px-2.5 py-1 box-border outline-none w-56 ${gRingAccent}`}
                    />
                  ) : (
                    <a href={`https://${personalWebsite}`} target="_blank" rel="noreferrer" className="text-xs font-semibold text-cyan-400 hover:underline flex items-center gap-1.5 align-middle">
                      {personalWebsite} <ExternalLink className="w-3 h-3 inline" />
                    </a>
                  )}
                </div>
              </div>
              
              <div className="flex items-center gap-3 self-end sm:self-auto">
                {isEditingWebsite ? (
                  <>
                    <button 
                      onClick={() => setIsEditingWebsite(false)}
                      className="text-[10.5px] font-mono text-slate-500 hover:text-slate-300 border border-white/10 py-1 px-3 rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={() => {
                        setPersonalWebsite(tempWebsite);
                        setIsEditingWebsite(false);
                        onNotify(`Portfolio address updated to: ${tempWebsite}`);
                      }}
                      className={`text-[10.5px] font-mono text-black font-extrabold py-1 px-4.5 rounded-lg cursor-pointer ${gBgAccent}`}
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <button 
                    onClick={() => {
                      setTempWebsite(personalWebsite);
                      setIsEditingWebsite(true);
                    }}
                    className="py-1 px-3.5 bg-slate-950 hover:bg-slate-900 border border-white/10 text-[10px] text-slate-400 font-mono uppercase tracking-wider rounded-lg hover:text-white transition-colors cursor-pointer"
                  >
                    Edit Link
                  </button>
                )}
              </div>
            </div>

          </div>

          {/* ====================================================
              SECTION 3 — AUDIENCE INSIGHTS (STAT WRAPPED MOCK)
              ==================================================== */}
          <div className="rounded-[24px] p-6 bg-slate-950/60 border border-white/5 space-y-6 text-left relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">COOPERATIVE ANALYSIS</span>
                <h3 className="text-lg font-display font-bold text-white flex items-center gap-2">
                  Audience Insights <span className="bg-pink-500/10 text-pink-300 text-[9px] py-0.5 px-2 rounded-full font-mono font-bold border border-pink-500/15">99.1% Confidence</span>
                </h3>
              </div>
              
              {/* Tabs segmented */}
              <div className="flex bg-slate-900 p-1 rounded-lg border border-white/5 text-[10px] font-mono font-bold uppercase self-start sm:self-auto">
                {(["demographics", "geography", "interests"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveInsightTab(t)}
                    className={`px-3 py-1 rounded-md transition-all cursor-pointer ${activeInsightTab === t ? "bg-slate-800 text-cyan-400 shadow" : "text-slate-500 hover:text-slate-300"}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Rendering of Demographics, Geography, or Interests */}
            <div>
              {activeInsightTab === "demographics" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  
                  {/* Segment A: Age Distribution */}
                  <div className="space-y-4">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider block font-semibold">Age Distribution Demographics</span>
                    <div className="space-y-3 font-sans">
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-300 font-medium">18–24 Year Olds</span>
                          <span className="text-cyan-400 font-mono font-bold">55%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500 rounded-full" style={{ width: "55%" }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-300 font-medium">25–34 Year Olds</span>
                          <span className="text-purple-400 font-mono font-bold">31%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: "31%" }} />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-slate-300 font-medium">35–44 Year Olds</span>
                          <span className="text-slate-400 font-mono font-bold">14%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                          <div className="h-full bg-white/20 rounded-full" style={{ width: "14%" }} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Segment B: Gender Split */}
                  <div className="p-4 rounded-2xl bg-slate-900/50 border border-white/5 space-y-4">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Active Gender Split Split Ratio</span>
                    
                    <div className="flex items-center justify-between text-center gap-4 py-3">
                      <div className="flex-1 space-y-1">
                        <span className="text-5xl block animate-pulse">👩</span>
                        <span className="text-2xl font-display font-extrabold text-pink-400 font-sans block">72%</span>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider font-bold">FEMALE</span>
                      </div>
                      
                      {/* Divider Gauge bar */}
                      <div className="w-1/3 h-12 flex relative items-center">
                        <div className="w-full h-3 rounded-full bg-slate-950 flex overflow-hidden">
                          <div className="bg-pink-500 h-full" style={{ width: "72%" }} />
                          <div className="bg-cyan-500 h-full" style={{ width: "28%" }} />
                        </div>
                        <div className="absolute inset-0 flex justify-center items-center">
                          <span className="text-[8px] font-mono p-1 bg-slate-950 text-slate-400 rounded-md border border-white/10">72 // 28</span>
                        </div>
                      </div>

                      <div className="flex-1 space-y-1">
                        <span className="text-5xl block animate-pulse">👨</span>
                        <span className="text-2xl font-display font-extrabold text-cyan-400 font-sans block">28%</span>
                        <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider font-bold">MALE</span>
                      </div>
                    </div>
                  </div>

                </div>
              )}

              {activeInsightTab === "geography" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { country: "India", flag: "🇮🇳", reach: "48% Account Reach", description: "Primary education & dev core hub", barColor: "from-orange-500 to-amber-400" },
                    { country: "USA", flag: "🇺🇸", reach: "32% Account Reach", description: "Key monetized advertiser bracket", barColor: "from-blue-500 to-cyan-400" },
                    { country: "United Kingdom", flag: "🇬🇧", reach: "20% Account Reach", description: "Bilingual productivity segment", barColor: "from-red-500 to-pink-400" }
                  ].map((geo) => (
                    <div key={geo.country} className="p-4 rounded-xl bg-slate-900/50 border border-white/5 space-y-3">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">{geo.flag}</span>
                        <div>
                          <span className="text-sm font-bold text-white block">{geo.country}</span>
                          <span className="text-[10px] text-slate-400 font-mono tracking-wide">{geo.reach}</span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                        <div className={`h-full bg-gradient-to-r ${geo.barColor}`} style={{ width: geo.reach }} />
                      </div>
                      <p className="text-[10px] text-slate-500 font-sans">{geo.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeInsightTab === "interests" && (
                <div className="space-y-4">
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Algorithmic Interest Telemetry Map</span>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { topic: "AI", strength: "94% affinity", desc: "Automated models, LLMs, GenAI", icon: Sparkles, color: "text-purple-400" },
                      { topic: "Coding", strength: "89% affinity", desc: "React, TS, shell OS integration", icon: Sliders, color: "text-cyan-400" },
                      { topic: "Productivity", strength: "86% affinity", desc: "Life design, system workflows", icon: Clock, color: "text-pink-400" },
                      { topic: "Career Growth", strength: "78% affinity", desc: "Startup incubation, revenue mapping", icon: Award, color: "text-emerald-400" }
                    ].map((interest) => {
                      const SpotIcon = interest.icon;
                      return (
                        <div key={interest.topic} className="p-4 rounded-2xl bg-slate-900/40 border border-white/5 hover:border-white/10 transition-colors text-left space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="p-1.5 rounded-lg bg-white/5 flex items-center justify-center">
                              <SpotIcon className={`w-3.5 h-3.5 ${interest.color}`} />
                            </div>
                            <span className="text-[9px] font-mono text-slate-500 tracking-wider uppercase font-semibold">{interest.strength}</span>
                          </div>
                          <div>
                            <span className="text-sm font-bold text-white block">{interest.topic}</span>
                            <span className="text-[10px] text-slate-400 mt-0.5 block line-clamp-2">{interest.desc}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* ====================================================
              SECTION 4 — BRAND PREFERENCES
              ==================================================== */}
          <div className="rounded-[24px] p-6 bg-slate-950/60 border border-white/5 space-y-6 text-left relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div>
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block font-bold">AUTOMATED CAMPAIGN MAP</span>
                <h3 className="text-lg font-display font-bold text-white">Brand Deal Preferences</h3>
              </div>
              
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400 font-sans">Accept Brand Requests</span>
                <button 
                  onClick={() => {
                    setAcceptBrandRequests(!acceptBrandRequests);
                    onNotify(`Creator Market discovery state is now ${!acceptBrandRequests ? "OPEN" : "CLOSED"}.`);
                  }}
                  className={`w-12 h-6 rounded-full p-0.5 transition-colors duration-300 outline-none cursor-pointer ${acceptBrandRequests ? "bg-emerald-500" : "bg-slate-800"}`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white transition-all transform duration-300 ${acceptBrandRequests ? "translate-x-6" : "translate-x-0"}`} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Box A: Categories & Minimum Budget */}
              <div className="space-y-5">
                
                {/* Preferred Categories */}
                <div className="space-y-2">
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block font-bold">Target Industry Segments</span>
                  <div className="flex flex-wrap gap-2">
                    {brandCategories.map((c) => (
                      <button
                        key={c.name}
                        onClick={() => toggleBrandCategory(c.name)}
                        className={`px-3 py-1 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                          c.selected 
                            ? "bg-cyan-500/10 border-cyan-500/30 text-cyan-300"
                            : "bg-slate-900 border-white/5 text-slate-500 hover:text-slate-300"
                        }`}
                      >
                        {c.name}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Minimum Budget range */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider block font-bold">Minimum Campaign Budget</span>
                    <span className="text-sm font-display font-bold text-white tracking-wide bg-emerald-500/10 text-emerald-400 px-2.5 py-0.5 rounded-full border border-emerald-500/15">
                      ₹{minBudget.toLocaleString()}
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    <input 
                      type="range"
                      min={5000}
                      max={100000}
                      step={5000}
                      value={minBudget}
                      onChange={(e) => setMinBudget(Number(e.target.value))}
                      className="w-full accent-cyan-400 bg-slate-900 h-1.5 rounded-lg appearance-none cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] font-mono text-slate-500 font-bold">
                      <span>₹5,000</span>
                      <span>₹50,000</span>
                      <span>₹1,00,000+</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Box B: Deliverables checklist */}
              <div className="space-y-4 p-4 rounded-2xl bg-slate-900/40 border border-white/5">
                <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest block font-bold mb-2">Preferred Deliverables Format</span>
                
                <div className="grid grid-cols-2 gap-2.5 text-left font-sans">
                  {preferredDeliverables.map((d) => (
                    <button
                      key={d.name}
                      onClick={() => toggleDeliverable(d.name)}
                      className={`flex items-center justify-between p-2 rounded-xl text-xs font-medium border text-left transition-all cursor-pointer ${
                        d.active 
                          ? "bg-purple-500/10 border-purple-500/25 text-purple-200"
                          : "bg-slate-950 border-white/5 text-slate-500 hover:text-slate-400"
                      }`}
                    >
                      <span>{d.name}</span>
                      <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 ${d.active ? "bg-purple-500 border-purple-400 text-white" : "border-white/10"}`}>
                        {d.active && <Check className="w-2.5 h-2.5" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* RIGHT PANEL: AI, REVENUE, ACHIEVEMENTS & SECURITY (lg:col-span-4) */}
        <div className="lg:col-span-4 space-y-8">
          
          {/* ====================================================
              SECTION 5 — AI SETTINGS
              ==================================================== */}
          <div className="rounded-[24px] p-6 bg-slate-950/60 border border-white/5 space-y-5 text-left relative overflow-hidden backdrop-blur-md">
            <div>
              <span className={`text-[10px] font-mono uppercase tracking-widest block font-bold ${gTextAccent}`}>SYSTEM // COGNITIVE</span>
              <h3 className="text-base font-display font-bold text-white">AI Engine Settings</h3>
            </div>

            {/* Creator Personality selection */}
            <div className="space-y-2">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">Coach Response Personality</span>
              <div className="grid grid-cols-2 gap-2">
                {["Professional", "Friendly", "Funny", "Educational"].map((p) => (
                  <button
                    key={p}
                    onClick={() => {
                      setAiPersonality(p as any);
                      onNotify(`AI Coach persona calibrated to: ${p.toUpperCase()}`);
                    }}
                    className={`p-2.5 rounded-xl border text-[11px] font-semibold text-center transition-all cursor-pointer ${
                      aiPersonality === p
                        ? "bg-purple-500/10 border-purple-500 text-purple-300 shadow-[0_0_15px_rgba(139,92,246,0.1)]"
                        : "bg-slate-900 border-white/5 text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Preferred frequency */}
            <div className="space-y-2">
              <span className="text-[9px] font-mono text-slate-400 uppercase tracking-wider block font-bold">Standard Schedule Frequency</span>
              <div className="grid grid-cols-3 gap-1 bg-slate-900 p-1 rounded-xl border border-white/5 text-[10px] font-mono font-bold">
                {["3 posts/week", "5 posts/week", "Daily"].map((freq) => (
                  <button
                    key={freq}
                    onClick={() => {
                      setPostingFrequency(freq as any);
                      onNotify(`Target weekly cycle configured for ${freq}.`);
                    }}
                    className={`py-1 rounded-lg text-center transition-all cursor-pointer ${postingFrequency === freq ? "bg-slate-800 text-cyan-400" : "text-slate-500 hover:text-slate-300"}`}
                  >
                    {freq.split(" ")[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Target platforms */}
            <div className="space-y-2 pt-2 border-t border-white/5">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">Primary Target Outlets</span>
              <div className="flex flex-wrap gap-1.5">
                {aiTargetPlatforms.map((pt) => (
                  <button
                    key={pt.name}
                    onClick={() => toggleAiPlatform(pt.name)}
                    className={`px-2.5 py-1 text-[10px] font-mono font-bold rounded-lg border transition-all cursor-pointer ${
                      pt.enabled
                        ? "bg-pink-500/10 border-pink-500/35 text-pink-300"
                        : "bg-slate-950 border-white/5 text-slate-600 hover:text-slate-400"
                    }`}
                  >
                    {pt.name}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* ====================================================
              SECTION 6 — REVENUE SETTINGS
              ==================================================== */}
          <div className="rounded-[24px] p-6 bg-slate-950/60 border border-white/5 space-y-5 text-left relative overflow-hidden backdrop-blur-md">
            <div>
              <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest block font-bold">FINANCIAL TELEMETRY</span>
              <h3 className="text-base font-display font-bold text-white">Revenue Strategy Settings</h3>
            </div>

            {/* Income progress and sliders */}
            <div className="space-y-4">
              
              <div className="space-y-1">
                <div className="flex justify-between items-baseline text-xs mb-1">
                  <span className="text-slate-400">Current Monthly Income</span>
                  <span className="font-display font-extrabold text-white text-sm">₹{currentIncome.toLocaleString()}</span>
                </div>
                <input 
                  type="range"
                  min={10000}
                  max={200000}
                  step={5000}
                  value={currentIncome}
                  onChange={(e) => setCurrentIncome(Number(e.target.value))}
                  className="w-full accent-purple-500 bg-slate-900 h-1 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-baseline text-xs mb-1">
                  <span className="text-slate-400">Target Monthly Income</span>
                  <span className="font-display font-extrabold text-cyan-400 text-sm">₹{targetIncome.toLocaleString()}</span>
                </div>
                <input 
                  type="range"
                  min={50000}
                  max={500000}
                  step={10000}
                  value={targetIncome}
                  onChange={(e) => setTargetIncome(Number(e.target.value))}
                  className="w-full accent-cyan-400 bg-slate-900 h-1 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              {/* Progress gauge math */}
              <div className="p-3 bg-slate-900/60 rounded-xl border border-white/5 text-left">
                <div className="flex justify-between items-baseline text-[10px] font-mono font-bold uppercase mb-1">
                  <span className="text-slate-500">Income Goal Progress</span>
                  <span className="text-emerald-400">{( (currentIncome/targetIncome) * 100 ).toFixed(0)}% Achieved</span>
                </div>
                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-emerald-400" style={{ width: `${Math.min(100, (currentIncome/targetIncome)*100)}%` }} />
                </div>
              </div>

            </div>

            {/* Monetization prefs checklist */}
            <div className="space-y-2 pt-2 border-t border-white/5 text-left font-sans">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold mb-2">Monetization Prefs Channels</span>
              <div className="grid grid-cols-1 gap-1.5">
                {monetizationPrefs.map((m) => (
                  <button
                    key={m.name}
                    onClick={() => toggleMonetizationPref(m.name)}
                    className="flex items-center gap-2.5 text-xs text-slate-300 hover:text-white transition-colors py-1.5 text-left cursor-pointer"
                  >
                    <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 ${m.checked ? "bg-emerald-500/20 border-emerald-400 text-emerald-400" : "border-white/10"}`}>
                      {m.checked && <Check className="w-3 h-3" />}
                    </div>
                    <span>{m.name}</span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* ====================================================
              SECTION 7 — ACHIEVEMENTS
              ==================================================== */}
          <div className="rounded-[24px] p-6 bg-slate-950/60 border border-white/5 space-y-4 text-left relative overflow-hidden backdrop-blur-md">
            <div>
              <span className="text-[10px] font-mono text-pink-400 uppercase tracking-widest block font-bold">GAMIFIED telemetry milestones</span>
              <h3 className="text-base font-display font-bold text-white flex items-center gap-2">
                Unlocked Achievements
              </h3>
            </div>

            {/* Badges container split */}
            <div className="space-y-3 font-sans">
              {badgesList.map((badge) => (
                <div 
                  key={badge.title}
                  className="p-3 bg-slate-900/40 border border-white/5 rounded-2xl flex items-start gap-3 hover:bg-slate-900 hover:border-white/10 transition-all group cursor-pointer"
                >
                  <span className="text-2xl pt-1 group-hover:scale-110 transition-transform block">{badge.title.split(" ")[0]}</span>
                  <div className="space-y-0.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-[11px] font-bold text-white tracking-tight">{badge.title}</span>
                      <span className="text-[7.5px] font-mono text-slate-500 uppercase font-bold tracking-widest">{badge.rarity}</span>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-normal">{badge.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* XP progress simulation */}
            <div className="pt-2 border-t border-white/5">
              <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-semibold mb-1">CREATOR REPUTATION CORE LEVEL</span>
              <div className="flex items-center gap-3">
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-pink-500" style={{ width: "68%" }} />
                </div>
                <span className="text-[10px] font-mono font-bold text-slate-300">68%</span>
              </div>
            </div>

          </div>

          {/* ====================================================
              SECTION 8 — SECURITY CONTROLS
              ==================================================== */}
          <div className="rounded-[24px] p-6 bg-slate-950/60 border border-white/15 space-y-5 text-left relative overflow-hidden backdrop-blur-md border-red-500/10">
            <div>
              <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest block font-bold">SYSTEM // INTEGRITY PROTOCOL</span>
              <h3 className="text-base font-display font-bold text-white">Security & Guardrails</h3>
            </div>

            <div className="space-y-2.5">
              
              {/* Option A: Change Password */}
              <button 
                onClick={() => setShowPasswordModal(true)}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-white/5 hover:border-white/15 text-slate-300 hover:text-white transition-all text-xs font-semibold cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-purple-400" />
                  Change Account Encryption Node
                </span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </button>

              {/* Option B: Two-Factor auth switch */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-white/5 text-xs font-semibold text-slate-300">
                <span className="flex items-center gap-2">
                  <Fingerprint className="w-4 h-4 text-cyan-400" />
                  Two-Factor Authentication (2FA)
                </span>
                <button 
                  onClick={toggleTwoFactor}
                  className={`px-2.5 py-1 font-mono text-[9px] uppercase font-bold rounded-lg border cursor-pointer ${
                    twoFactorAuth 
                      ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                      : "bg-slate-950 border-white/10 text-slate-500 hover:text-slate-300"
                  }`}
                >
                  {twoFactorAuth ? "ACTIVE" : "DEPLOY"}
                </button>
              </div>

              {/* Option C: Active Sessions count */}
              <div className="p-3 rounded-xl bg-slate-900/40 border border-white/5 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400 font-bold mb-1">
                  <span>DEPLOYED SYSTEM ACCESS SESSIONS</span>
                  <span className="text-cyan-400">{sessions.length} ACTIVE</span>
                </div>
                <div className="space-y-1.5">
                  {sessions.map((s) => (
                    <div key={s.id} className="flex justify-between items-center text-[10px] pt-1 border-t border-white/5">
                      <div className="text-left font-sans">
                        <span className="text-slate-200 block font-medium">{s.device}</span>
                        <span className="text-slate-500 text-[9px]">{s.location} // {s.ip}</span>
                      </div>
                      {s.active ? (
                        <span className="text-[8px] font-mono text-emerald-400 font-bold">CURRENT</span>
                      ) : (
                        <button 
                          onClick={() => revokeSession(s.id, s.device)}
                          className="hover:text-red-400 text-slate-500 font-mono text-[8.5px] cursor-pointer"
                        >
                          REVOKE
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Option D: Notification Settings toggle */}
              <div className="p-3 rounded-xl bg-slate-900/60 border border-white/5 flex items-center justify-between text-xs text-slate-300 font-semibold">
                <span className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-pink-400" />
                  Weekly Telemetry Emails
                </span>
                <input 
                  type="checkbox"
                  defaultChecked
                  className="accent-pink-400 w-4 h-4 cursor-pointer"
                />
              </div>

              {/* Danger Zone: Delete Profile */}
              <div className="pt-3 border-t border-red-500/15">
                <button 
                  onClick={() => setShowDeleteModal(true)}
                  className="w-full py-2.5 rounded-xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 hover:border-red-500/45 text-red-400 hover:text-red-300 transition-colors text-xs font-mono font-bold uppercase tracking-wider cursor-pointer"
                >
                  ⚠ Erase Creator Profile Core
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>

      {/* ====================================================
          OAUTH GATEWAY SIMULATED MODAL DEPLOY
          ==================================================== */}
      <AnimatePresence>
        {oauthModalPlatform && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-md p-6 rounded-3xl bg-slate-950 border border-white/10 shadow-2xl relative overflow-hidden text-left"
            >
              {/* Dynamic top bar background */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500" />
              
              <button 
                onClick={() => setOauthModalPlatform(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {oauthStep === "scopes" && (
                <div className="space-y-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-xl">
                      🔑
                    </div>
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-purple-400 uppercase font-bold">SECURE CONNECTOR DEPLOY</span>
                      <h4 className="text-base font-bold text-white">OAuth Integration: {oauthModalPlatform.toUpperCase()}</h4>
                    </div>
                  </div>

                  <p className="text-xs text-slate-400 font-sans leading-relaxed">
                    Creova Core requests authorization to interface securely with your {oauthModalPlatform.toUpperCase()} statistics engine. No private messages or static passwords will be read.
                  </p>

                  <div className="space-y-4 font-sans">
                    <div className="space-y-1.5">
                      <label className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">Configure Integration Channel Handle</label>
                      <input 
                        type="text"
                        value={oauthHandleInput}
                        onChange={(e) => setOauthHandleInput(e.target.value)}
                        placeholder="e.g. @sarahcreates"
                        className="w-full bg-slate-900 border border-white/10 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none"
                      />
                    </div>

                    <div className="p-4 bg-slate-900/60 rounded-xl border border-white/5 space-y-2">
                      <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block font-bold">REQUESTED API SCOPE PARAMETERS</span>
                      <div className="space-y-1.5">
                        {oauthScopes.map((scope) => (
                          <div key={scope} className="flex items-center gap-2 text-xs text-slate-300">
                            <span className="text-emerald-400 font-bold font-mono">✓</span>
                            <span className="font-mono text-[10.5px]">{scope}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 justify-end pt-2">
                    <button 
                      onClick={() => setOauthModalPlatform(null)}
                      className="text-xs font-mono font-bold uppercase tracking-wider py-2 px-4 rounded-xl border border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      Bypass Node
                    </button>
                    <button 
                      onClick={confirmOAuthSimulation}
                      className="text-xs font-mono font-bold uppercase tracking-wider py-2 px-5 rounded-xl bg-purple-600 text-white hover:bg-purple-500 shadow-lg shadow-purple-500/10 cursor-pointer"
                    >
                      Authorize Node
                    </button>
                  </div>
                </div>
              )}

              {oauthStep === "authenticating" && (
                <div className="py-12 flex flex-col items-center justify-center gap-5 text-center">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full border-2 border-purple-500/25 border-t-purple-500 animate-spin" />
                    <span className="absolute inset-0 flex items-center justify-center text-xl animate-pulse">🔒</span>
                  </div>
                  <div>
                    <h5 className="font-display font-semibold text-white tracking-wide">Syncing Encryption Stream</h5>
                    <p className="text-[10px] text-slate-400 font-mono mt-1 uppercase tracking-widest animate-pulse">ESTABLISHING OAUTH PROTOCOL HANDSHAKE...</p>
                  </div>
                </div>
              )}

              {oauthStep === "success" && (
                <div className="py-10 flex flex-col items-center justify-center gap-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 text-3xl shadow-[0_0_20px_rgba(16,185,129,0.15)]">
                    ✓
                  </div>
                  <div>
                    <h5 className="font-display font-bold text-white text-lg tracking-wide">Integration Fully Deployed!</h5>
                    <p className="text-xs text-slate-400 font-sans mt-1">
                      {oauthModalPlatform.toUpperCase()} has been authorized and matched to public channel handle: <span className="font-mono text-cyan-400 font-semibold">{oauthHandleInput}</span>
                    </p>
                  </div>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ====================================================
          CHANGE PASSWORD DIALOG MODAL
          ==================================================== */}
      <AnimatePresence>
        {showPasswordModal && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm p-6 rounded-3xl bg-slate-950 border border-white/10 shadow-2xl relative text-left"
            >
              <button 
                onClick={() => setShowPasswordModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <h4 className="text-lg font-display font-bold text-white mb-1">Re-encrypt Space Passkey</h4>
              <p className="text-xs text-slate-400 font-sans mb-4 leading-normal">
                Changes your local node bypass password. Make sure not to lose access to this memory index.
              </p>

              <form onSubmit={handlePasswordChange} className="space-y-4 font-sans">
                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">Current Account Passkey</label>
                  <input 
                    type="password" 
                    required
                    value={passwordForm.old}
                    onChange={(e) => setPasswordForm({ ...passwordForm, old: e.target.value })}
                    className="w-full bg-slate-900 border border-white/10 focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">New Password Index</label>
                  <input 
                    type="password" 
                    required
                    value={passwordForm.new}
                    onChange={(e) => setPasswordForm({ ...passwordForm, new: e.target.value })}
                    className="w-full bg-slate-900 border border-white/10 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-mono text-slate-400 uppercase font-bold tracking-wider">Verify New Password Index</label>
                  <input 
                    type="password" 
                    required
                    value={passwordForm.confirm}
                    onChange={(e) => setPasswordForm({ ...passwordForm, confirm: e.target.value })}
                    className="w-full bg-slate-900 border border-white/10 focus:border-purple-400 focus:ring-1 focus:ring-purple-400 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button 
                    type="button"
                    onClick={() => setShowPasswordModal(false)}
                    className="text-xs font-mono font-bold uppercase py-2 px-3.5 border border-white/10 rounded-xl text-slate-400 hover:text-white cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="text-xs font-mono font-bold uppercase py-2 px-5 rounded-xl bg-purple-600 text-white hover:bg-purple-500 cursor-pointer"
                  >
                    Deploy Passkey
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ====================================================
          TWO-FACTOR AUTH QR CODE SIMULATOR
          ==================================================== */}
      <AnimatePresence>
        {showQrSimulation && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm p-6 rounded-3xl bg-slate-950 border border-white/10 shadow-2xl relative text-center text-slate-100"
            >
              <button 
                onClick={() => setShowQrSimulation(false)}
                className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/5 hover:border-white/10 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <h4 className="text-lg font-display font-bold text-white mb-1">MFA Security QR Node</h4>
              <p className="text-xs text-slate-400 font-sans mb-5 leading-relaxed">
                Scan this cryptographical grid matrix using any standard Authenticator App (such as Google Authenticator) to fetch continuous 2FA codes.
              </p>

              {/* QR Code matrix layout inside simulator */}
              <div className="w-[180px] h-[180px] bg-white p-3 rounded-2xl mx-auto flex flex-col justify-between items-center shadow-lg relative overflow-hidden group">
                <div className="grid grid-cols-7 gap-1.5 w-full h-full bg-slate-50 p-2 rounded-lg justify-items-center items-center">
                  {/* Generate some QR blocks */}
                  {Array.from({ length: 49 }).map((_, i) => (
                    <div 
                      key={i} 
                      className={`h-4.5 w-4.5 rounded-[3px] transition-colors duration-500 ${
                        (i * 13 + 7) % 3 === 0 || i % 4 === 0 
                          ? "bg-slate-950" 
                          : "bg-transparent"
                      }`} 
                    />
                  ))}
                </div>
                {/* Neon focus lines */}
                <div className="absolute inset-x-0 h-0.5 bg-cyan-400/80 top-0 animate-bounce" />
              </div>

              <div className="mt-4 p-2 bg-slate-900 border border-white/5 rounded-xl text-center">
                <code className="text-[10px] font-mono text-cyan-300 font-bold tracking-tight">SECRET // CR30 N0V4 S3CR 3TP4 SS</code>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button 
                  onClick={() => setShowQrSimulation(false)}
                  className="text-xs font-mono font-bold uppercase py-2 px-3.5 border border-white/10 rounded-xl text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmTwoFactorSetup}
                  className="text-xs font-mono font-bold uppercase py-2 px-5 rounded-xl bg-cyan-500 text-black font-extrabold hover:bg-cyan-400 cursor-pointer"
                >
                  Confirm Setup
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ====================================================
          DELETE ACCOUNT CONFIRMATION MODAL (DANGER ZONE)
          ==================================================== */}
      <AnimatePresence>
        {showDeleteModal && (
          <div className="fixed inset-0 z-[155] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="w-full max-w-md p-6 sm:p-8 rounded-3xl bg-slate-950 border border-red-500/25 shadow-2xl relative text-left"
            >
              <div className="flex items-center gap-3 text-red-500 mb-4 border-b border-white/5 pb-3">
                <AlertTriangle className="w-8 h-8 text-red-500 shrink-0" />
                <div>
                  <span className="text-[10px] font-mono tracking-widest text-red-500 block font-bold leading-none mb-1">DANGER // EXTREME ACTIONS</span>
                  <h4 className="text-lg font-bold text-white">Critical Deletion Requested</h4>
                </div>
              </div>

              <p className="text-xs text-slate-300 font-sans leading-relaxed mb-4">
                You are about to irreversibly purge all creator configurations, linked credentials database connection feeds, preferred AI persona algorithms, achievements log scores, and system telemetry stats.
              </p>

              <div className="p-4 bg-red-500/5 rounded-2xl border border-red-500/15 mb-4 text-xs font-sans text-slate-400">
                To confirm this choice, type <span className="font-mono text-red-400 font-bold block bg-slate-950 p-2 rounded-xl mt-1.5 border border-white/5 select-all text-center">DELETE PROFILE</span> in the terminal verification index below.
              </div>

              <div className="space-y-4">
                <input 
                  type="text"
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  className="w-full bg-slate-900 border border-red-500/20 focus:border-red-500 focus:ring-1 focus:ring-red-500 rounded-xl px-4 py-3 text-xs text-white focus:outline-none placeholder-slate-600 font-mono font-bold"
                  placeholder="Verification keyword"
                />

                <div className="flex justify-end gap-3">
                  <button 
                    onClick={() => {
                      setShowDeleteModal(false);
                      setDeleteConfirmText("");
                    }}
                    className="text-xs font-mono font-bold uppercase py-2.5 px-4 border border-white/10 rounded-xl text-slate-400 hover:text-white cursor-pointer"
                  >
                    Bypass Erase
                  </button>
                  <button 
                    onClick={handleDeleteAccount}
                    disabled={deleteConfirmText !== "DELETE PROFILE"}
                    className="text-xs font-mono font-bold uppercase py-2.5 px-5 rounded-xl bg-red-600 text-white hover:bg-red-500 shadow-lg shadow-red-500/10 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    Purge All Core Indices
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

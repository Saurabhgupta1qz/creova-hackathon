export type ActiveTab =
  | "home" // landing page
  | "dashboard"
  | "coach"
  | "predictor"
  | "strategist"
  | "brands"
  | "collaborators"
  | "revenue"
  | "settings"
  | "profileHub";

export interface CoachResponse {
  sentiment: string;
  engagementScore: number;
  hookAnalysis: string;
  captions: string[];
  hashtags: string[];
  thumbnailSuggestions: string[];
  growthPlan: string;
}

export interface PredictorResponse {
  viralProbability: number;
  expectedReach: string;
  expectedLikes: string;
  expectedShares: string;
  confidence: number;
  reasoning: string;
  radarScores: {
    hookStrength: number;
    shareability: number;
    seoOptimization: number;
    trendRelevance: number;
    visualAppeal: number;
  };
}

export interface StrategistResponse {
  weekPlan: {
    day: string;
    type: string;
    topic: string;
    postingTime: string;
    ideas: string[];
  }[];
  trendingTopics: string[];
  generalAdvice: string;
}

export interface BrandDeal {
  id: string;
  brandName: string;
  logoUrl: string;
  budget: string;
  category: "fashion" | "tech" | "gaming" | "beauty" | "education";
  matchScore: number;
  estRevenue: number;
  campaignTitle: string;
  deliverables: string;
}

export interface CreatorGraphNode {
  id: string;
  name: string;
  role: "You" | "Editor" | "Videographer" | "Brand" | "Influencer";
  avatar: string;
  similarity: number;
  compatibility: number;
  x: number;
  y: number;
  connectedTo: string[];
}

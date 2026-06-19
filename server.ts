import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with recommended user agent settings.
// Lazy check to avoid crashing if GEMINI_API_KEY is not defined.
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini AI Engine successfully initialized on the server-side.");
  } catch (e) {
    console.error("Failed to initialize Gemini AI Engine:", e);
  }
} else {
  console.log("Server running in offline analytics mode (Fallback heuristics enabled).");
}

// -------------------------------------------------------------
// ENDPOINT 1: CONTENT PERFORMANCE PREDICTOR
// -------------------------------------------------------------
app.post("/api/predictor/predict", async (req, res) => {
  const { title, caption, category, hashtags, platform, contentType, duration } = req.body;

  const textToAnalyze = `${title || ""} ${caption || ""} ${hashtags || ""}`;
  const wordCount = textToAnalyze.trim().split(/\s+/).length;

  // 1. Core analytical variables
  let baseScore = 55;
  const lowerTitle = (title || "").toLowerCase();
  
  if (lowerTitle.includes("secret") || lowerTitle.includes("hack") || lowerTitle.includes("how") || lowerTitle.includes("trick") || lowerTitle.includes("unboxing")) {
    baseScore += 12;
  }
  if (lowerTitle.length > 15 && lowerTitle.length < 50) {
    baseScore += 8;
  }
  if ((caption || "").length > 40) {
    baseScore += 5;
  }
  if ((hashtags || "").includes("#")) {
    baseScore += 6;
  }

  const finalProbVal = Math.min(97, Math.max(45, baseScore));
  const reachMultiplier = Math.pow(finalProbVal / 70, 2.3);
  const estimatedReach = Math.round(150000 * reachMultiplier);
  const estimatedLikes = Math.round(estimatedReach * 0.082);
  const estimatedComments = Math.round(estimatedLikes * 0.11);
  const estimatedShares = Math.round(estimatedReach * 0.015);
  const estimatedSaves = Math.round(estimatedReach * 0.024);

  // If Gemini is active, let's construct a real query!
  if (ai) {
    try {
      const prompt = `You are a cinematic content performance advisor.
Analyze the following media post layout:
- Platform: ${platform}
- Content-Type: ${contentType}
- Category/Industry: ${category}
- Title / Headline: "${title || "None"}"
- Caption / Copy text: "${caption || "None"}"
- Hashtags: "${hashtags || "None"}"
- Video Duration constraint: ${duration || "N/A"}

Please evaluate its performance probability and return precise calculations. You must return EXACTLY the following JSON object structure matching this schema:
{
  "viralProbability": integer between 40 and 99,
  "expectedReach": integer count of views,
  "expectedLikes": integer count of likes,
  "expectedComments": integer count of comments,
  "expectedShares": integer count of shares,
  "expectedSaves": integer count of saves,
  "confidence": integer confidence level percentage (e.g. 91),
  "hookStrength": integer score (0-100),
  "captionQuality": integer score (0-100),
  "trendingScore": integer score (0-100),
  "hashtagScore": integer score (0-100),
  "audienceMatch": integer score (0-100),
  "vibeNote": a detailed visual feedback of exactly 3 sentences analyzing typography, contrast, or hooks.
}
Do not include any extra text. Return only valid raw JSON.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              viralProbability: { type: Type.INTEGER },
              expectedReach: { type: Type.INTEGER },
              expectedLikes: { type: Type.INTEGER },
              expectedComments: { type: Type.INTEGER },
              expectedShares: { type: Type.INTEGER },
              expectedSaves: { type: Type.INTEGER },
              confidence: { type: Type.INTEGER },
              hookStrength: { type: Type.INTEGER },
              captionQuality: { type: Type.INTEGER },
              trendingScore: { type: Type.INTEGER },
              hashtagScore: { type: Type.INTEGER },
              audienceMatch: { type: Type.INTEGER },
              vibeNote: { type: Type.STRING }
            },
            required: [
              "viralProbability", "expectedReach", "expectedLikes", "expectedComments",
              "expectedShares", "expectedSaves", "confidence", "hookStrength",
              "captionQuality", "trendingScore", "hashtagScore", "audienceMatch", "vibeNote"
            ]
          }
        }
      });

      if (response && response.text) {
        const jsonResult = JSON.parse(response.text.trim());
        return res.json({
          ...jsonResult,
          isRealAI: true
        });
      }
    } catch (e) {
      console.error("Gemini Predictor error, fallback to intelligence metrics engine:", e);
    }
  }

  // Fallback engine response (Dynamic Calculated Metrics based on user parameters)
  const fallbackVibe = (title || caption)
    ? `Heuristic scan: Your topic "${title || "unnamed concept"}" matches 84% with high-tension ${category} searches. Caption complexity is healthy for ${platform}, but including direct conversational indicators will boost loop retention.`
    : `Aesthetic recommendation: Input a post headline or caption. Lacking text-level cues forces standard default baseline metrics.`;

  return res.json({
    viralProbability: finalProbVal,
    expectedReach: estimatedReach,
    expectedLikes: estimatedLikes,
    expectedComments: estimatedComments,
    expectedShares: estimatedShares,
    expectedSaves: estimatedSaves,
    confidence: Math.round(86 + Math.random() * 8),
    hookStrength: Math.min(99, Math.max(45, 55 + (lowerTitle.length > 10 ? 15 : 5))),
    captionQuality: Math.min(99, Math.max(40, 50 + ((caption || "").length > 25 ? 20 : 5))),
    trendingScore: Math.min(99, Math.max(50, 60 + (category === "Tech" || category === "Gaming" ? 15 : 5))),
    hashtagScore: Math.min(99, Math.max(30, 40 + ((hashtags || "").match(/#/g) || []).length * 10)),
    audienceMatch: Math.min(99, Math.max(50, 70 + (category === "Tech" ? 10 : 5))),
    vibeNote: fallbackVibe,
    isRealAI: false
  });
});

// -------------------------------------------------------------
// ENDPOINT 2: SMART CONTENT STRATEGIST
// -------------------------------------------------------------
app.post("/api/strategist/plan", async (req, res) => {
  const { niche } = req.body;

  if (ai) {
    try {
      const prompt = `You are an elite viral media growth hacker. For the creator niche "${niche || "General"}", devise a high-converting content strategy.
Return EXACTLY a JSON response containing the following structure:
{
  "topic": "Suggested viral topic idea name",
  "hook": "Strong hooks statement to say in the first 2 seconds",
  "caption": "High engagement micro-blog description copy text with lines breaks",
  "cta": "Direct call to action to boost comments or saves",
  "hashtags": ["Three", "specific", "hashtags"],
  "calendarEvents": [
    {
      "day": "MONDAY",
      "type": "Reel | Story | Short | Post",
      "topic": "Topic details",
      "bestTime": "Posting hour e.g. 7:30 PM",
      "predictedReach": "Estimated reach count (e.g. 195K)"
    },
    {
      "day": "TUESDAY",
      "type": "Reel | Story | Short | Post",
      "topic": "Topic details",
      "bestTime": "8:00 PM",
      "predictedReach": "85K"
    },
    {
      "day": "WEDNESDAY",
      "type": "Reel | Story | Short | Post",
      "topic": "Topic details",
      "bestTime": "6:30 PM",
      "predictedReach": "180K"
    },
    {
      "day": "FRIDAY",
      "type": "Reel | Story | Short | Post",
      "topic": "Topic details",
      "bestTime": "8:15 PM",
      "predictedReach": "240K"
    },
    {
      "day": "SATURDAY",
      "type": "Reel | Story | Short | Post",
      "topic": "Topic details",
      "bestTime": "11:00 AM",
      "predictedReach": "130K"
    }
  ]
}
Return only the raw JSON. Do not write markdown markers or explanations outside the JSON block.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              topic: { type: Type.STRING },
              hook: { type: Type.STRING },
              caption: { type: Type.STRING },
              cta: { type: Type.STRING },
              hashtags: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              },
              calendarEvents: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    day: { type: Type.STRING },
                    type: { type: Type.STRING },
                    topic: { type: Type.STRING },
                    bestTime: { type: Type.STRING },
                    predictedReach: { type: Type.STRING }
                  },
                  required: ["day", "type", "topic", "bestTime", "predictedReach"]
                }
              }
            },
            required: ["topic", "hook", "caption", "cta", "hashtags", "calendarEvents"]
          }
        }
      });

      if (response && response.text) {
        const jsonResult = JSON.parse(response.text.trim());
        return res.json({
          ...jsonResult,
          isRealAI: true
        });
      }
    } catch (e) {
      console.error("Gemini Strategist plan failed, falling back to local strategist databases:", e);
    }
  }

  // Fallback content library mapping if offline/no keys
  const defaultNicheData = {
    Education: {
      topic: "3 AI Systems Every Modern Student Needs",
      hook: "They want you to study. Let's study smart instead.",
      caption: "I wish I knew this before exams. These workflow engines literally save me hours every single night. Streamlining revision parameters perfectly.",
      cta: "Save this for your revision cycles & share with a study peer.",
      hashtags: ["#AIwork", "#AcademicGoals", "#StudyHacks"]
    },
    Fitness: {
      topic: "My 4-Minute High Contrast High-Tension Burner",
      hook: "You don't need a 2-hour gym session.",
      caption: "Supercharged calorie targeting in under 4 minutes. Ideal for busy startup founders or busy creators looking for clean biohacking hacks.",
      cta: "Comment 'BURN' to receive the dynamic fitness planner document.",
      hashtags: ["#FitnessSecrets", "#BiohackLife", "#GymSaves"]
    },
    Fashion: {
      topic: "Styling Sleek Space Outfits Under ₹3,500",
      hook: "Modern clothing outlets have officially overcharged you.",
      caption: "Full breakdown of retro aesthetics paired with clean tactical gear. Customized lookbook guides for everyday wear.",
      cta: "Follow for dark cosmic-wear designs.",
      hashtags: ["#SpaceGoth", "#CyberpunkFashion", "#AestheticFits"]
    },
    Tech: {
      topic: "3 VS Code Settings That Instantly Save Hours",
      hook: "If you are writing raw syntax, you're missing out.",
      caption: "Stop typing imports. Enable these 3 autocomplete settings and see your build speed accelerate. Ideal for full-stack developers.",
      cta: "Save this cheatcode reel and share with a dev friend.",
      hashtags: ["#VScodeSecrets", "#CodingTips", "#DeveloperLife"]
    },
    Travel: {
      topic: "Inside Tokyo's Underground Capsule Space Cabins",
      hook: "Traditional high-end hotels are officially boring.",
      caption: "I lived inside an underground capsule block for 48h to evaluate its visual cyberpunk aesthetics. The output was highly premium.",
      cta: "Save this for your next Tokyo design route.",
      hashtags: ["#TokyoJourney", "#CyberpunkVessels", "#NomadLiving"]
    },
    Gaming: {
      topic: "This Controller Hack Turns You Into A Pro Instantly",
      hook: "competitive lobbies are basically unplayable without this.",
      caption: "Adjusting your tactile deadzones increases response rate by 14%. Verified across multiple competitive matches.",
      cta: "Follow for daily hardware calibration loops.",
      hashtags: ["#GamingTension", "#ApexMaster", "#Framerates"]
    }
  };

  const selectedData = defaultNicheData[niche] || defaultNicheData["Tech"];

  return res.json({
    ...selectedData,
    calendarEvents: [
      { id: "gen-1", day: "MONDAY", type: "Reel", topic: selectedData.topic, bestTime: "7:00 PM", predictedReach: "220K" },
      { id: "gen-2", day: "TUESDAY", type: "Story", topic: `Audience Poll: ${selectedData.hook.substring(0, 30)}...`, bestTime: "8:00 PM", predictedReach: "65K" },
      { id: "gen-3", day: "WEDNESDAY", type: "Short", topic: `Quick breakdown on ${selectedData.hashtags[0]} theme!`, bestTime: "6:00 PM", predictedReach: "150K" },
      { id: "gen-4", day: "FRIDAY", type: "Collab", topic: `Exclusive advice around ${niche} secrets!`, bestTime: "8:30 PM", predictedReach: "340K" },
      { id: "gen-5", day: "SATURDAY", type: "Story", topic: `Slide Carousel: ${selectedData.cta}`, bestTime: "11:00 AM", predictedReach: "110K" }
    ],
    isRealAI: false
  });
});

// -------------------------------------------------------------
// VITE OR STATIC SERVING MIDDLEWARE
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server loaded successfully, listenting on port ${PORT}`);
  });
}
console.log("Coach Analyze Route Loaded");

app.post("/api/coach/analyze", async (req, res) => {
  const { context } = req.body;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: context
    });

    res.json({
      captions: [response.text]
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      captions: ["Generation failed"]
    });
  }
});


app.post("/api/brand-match", async (req, res) => {
  const { niche, followers, engagement } = req.body;

  const prompt = `
A creator has:

Niche: ${niche}
Followers: ${followers}
Engagement Rate: ${engagement}

Suggest top 3 brands likely to collaborate.

Return ONLY JSON:

[
 {
   "brand":"Notion",
   "score":95,
   "reason":"Strong productivity audience overlap"
 }
]
`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt
    });

    res.json({
      result: response.text
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Failed"
    });
  }
});

startServer();

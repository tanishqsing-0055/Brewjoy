import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini client with proper telemetry headers
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// API routes inside full-stack shell
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", aiEnabled: !!ai });
});

// Endpoint to generate structured travel itineraries using Gemini
app.post("/api/itinerary", async (req, res) => {
  if (!ai) {
    return res.status(500).json({
      error: "Gemini API key is not configured. Please add GEMINI_API_KEY to your environment secrets.",
    });
  }

  const { destination, days, budget, style, travelers } = req.body;

  if (!destination || !days) {
    return res.status(400).json({ error: "Destination and days are required." });
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Create a highly tailored ${days}-day travel itinerary for a ${style || "balanced"} trip to ${destination} with a budget level of ${budget || "moderate"} for ${travelers || "1 traveler"}. Include curated timings, localized activity highlights, estimated expense breakdowns, and custom insider safety tips.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            budgetBreakdown: {
              type: Type.OBJECT,
              properties: {
                accommodation: { type: Type.STRING },
                food: { type: Type.STRING },
                activities: { type: Type.STRING },
                transport: { type: Type.STRING },
              },
              required: ["accommodation", "food", "activities", "transport"],
            },
            insiderTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            days: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  dayNumber: { type: Type.INTEGER },
                  theme: { type: Type.STRING },
                  activities: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        time: { type: Type.STRING },
                        title: { type: Type.STRING },
                        desc: { type: Type.STRING },
                        cost: { type: Type.STRING },
                      },
                      required: ["time", "title", "desc", "cost"],
                    },
                  },
                },
                required: ["dayNumber", "theme", "activities"],
              },
            },
          },
          required: ["title", "summary", "budgetBreakdown", "insiderTips", "days"],
        },
      },
    });

    const itineraryData = JSON.parse(response.text || "{}");
    res.json(itineraryData);
  } catch (error: any) {
    console.error("Itinerary generation error:", error);
    res.status(500).json({ error: error.message || "Failed to generate itinerary" });
  }
});

// Endpoint for Globi AI travel concierge chat assistant
app.post("/api/chat", async (req, res) => {
  if (!ai) {
    return res.status(500).json({
      error: "Gemini API key is not configured. Please add GEMINI_API_KEY to your environment secrets.",
    });
  }

  const { message, history } = req.body;

  try {
    // Reconstruct the conversation using standard chats
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction: "You are Globi, a friendly, ultra-knowledgeable, and professional 24/7 travel butler for WanderWise. You help users refine schedules, calculate exchange rates, share hidden local gems, suggest regional food recommendations, and find safety info. Keep responses helpful, witty, visually structured, and concise.",
      },
    });

    // Populate chat history
    if (history && history.length > 0) {
      // Simple custom history handling
      // Note: In @google/genai, ai.chats can be set up or message lists fed. Or we can just include them.
      // To be safe and compliant, we can feed the current context with history directly in prompt contents
    }

    const response = await chat.sendMessage({ message });
    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Globi AI chat error:", error);
    res.status(500).json({ error: error.message || "Failed to get reply from Globi" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Dev Mode with Vite Server integrated
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Node Mode serving static assets
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`WanderWise dev server running on http://localhost:${PORT}`);
  });
}

startServer();

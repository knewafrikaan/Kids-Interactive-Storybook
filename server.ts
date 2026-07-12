/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please add your key in the Secrets panel.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Dynamic story generation endpoint
app.post("/api/generate-story", async (req, res) => {
  try {
    const { childName, companion, setting, theme } = req.body;

    if (!childName || !companion || !setting || !theme) {
      res.status(400).json({ error: "Please provide childName, companion, setting, and theme." });
      return;
    }

    const ai = getGeminiClient();

    const prompt = `Write a magical, early-learner children's story about a child named "${childName}" who has a friend that is a "${companion}". 
The setting is "${setting}". 
The theme/moral lesson is "${theme}".

The story MUST have exactly 4 pages. Make the text simple, rhythmic, and easy to read (1-2 sentences per page, suitable for 4-7 year olds).
Choose 1 or 2 interesting words on each page to highlight, and provide a sweet definition and matching sound effect type.
Also include an interactive choice/prompt at the bottom of each page to make the child feel like they are co-creating or interacting with the story.`;

    const systemInstruction = `You are a professional children's storybook author and early-learner reading coach. Your goal is to write a highly engaging, interactive, and comforting story for a child.
The story MUST be beautifully infused with rich African themes, settings (such as the Golden Savannah, the majestic Serengeti, the lush rainforest, the busy Accra markets, or Kilimanjaro foothills), African character names (such as Kofi, Amara, Chika, Ayo, Zola), and traditional virtues such as 'Ubuntu' (sharing, unity, community kindness, respect for nature and elders) or clever, gentle lessons.
The language must use simple words and short, clear sentences perfect for kids ages 4 to 7 who are learning to read.
The story MUST have exactly 4 pages, following a clear narrative structure:
Page 1: Introduction of the protagonist, companion, and setting. A wondrous discovery or event.
Page 2: A small challenge or choice that aligns with the chosen theme/moral.
Page 3: Resolving the challenge through kindness, cooperation, or positive action.
Page 4: Celebration, closing lesson, and a heartwarming ending.

Ensure each page has:
- 1 to 2 key vocabulary words (e.g., "grand", "scrumptious", "gleaming") highlighted. They must be words actually used in the text of that page. Keep definitions sweet, magic, and easy.
- An interactive question/prompt that lets the child choose an option, feel involved, or make a sound/action.
- Warm, funny, encouraging feedback for each option. Make wrong or silly options playful, never scolding.
- Do not use scary, violent, or negative content. Keep the tone warm, bubbly, and positive.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "A highly creative, sweet title for the storybook." },
            pages: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  text: { type: Type.STRING, description: "Exactly 1-2 simple, easy-to-read sentences containing the highlighted words." },
                  illustrationEmoji: { type: Type.STRING, description: "A combination of 2-4 emojis depicting the page scene, e.g. 🏡🐰✨" },
                  highlightWords: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        word: { type: Type.STRING, description: "An interesting vocabulary word used in this page's text (e.g. 'shimmering' or 'giggled'). Must match the casing and spelling in the text." },
                        definition: { type: Type.STRING, description: "A simple, fun, magical definition for a 4-year-old." },
                        emoji: { type: Type.STRING, description: "A single emoji representing this word's meaning." },
                        soundType: { 
                          type: Type.STRING, 
                          description: "The sound effect to trigger on click. Must be exactly one of: 'sparkle', 'bounce', 'beep', 'giggle', 'fanfare'." 
                        }
                      },
                      required: ["word", "definition", "emoji", "soundType"]
                    }
                  },
                  choicePrompt: { type: Type.STRING, description: "A fun, child-friendly interactive prompt or question for this page." },
                  choices: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Exactly 2 to 3 friendly options for the child to choose."
                  },
                  choiceFeedback: {
                    type: Type.OBJECT,
                    description: "Key-value pairs mapping each option exactly to a warm, playful feedback message."
                  }
                },
                required: ["text", "illustrationEmoji", "highlightWords", "choicePrompt", "choices", "choiceFeedback"]
              }
            }
          },
          required: ["title", "pages"]
        }
      }
    });

    const storyText = response.text;
    if (!storyText) {
      throw new Error("No story text generated by the AI model.");
    }

    const storyData = JSON.parse(storyText);
    res.json(storyData);
  } catch (error: any) {
    console.error("Story generation error:", error);
    res.status(500).json({ error: error?.message || "Something went wrong generating the story." });
  }
});

// Setup Vite Dev server or production static serving
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Static files production serving configured.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

start();

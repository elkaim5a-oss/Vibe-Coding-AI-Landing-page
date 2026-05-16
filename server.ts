import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API endpoints
  app.post("/api/chat", async (req, res) => {
    try {
      const { messages, lang } = req.body;
      
      const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `You are an expert sales representative for The Contracting Co. (شركة المقاولات), a leading engineering, contracting, and project management company in Saudi Arabia, founded and led by Eng. Adel Basiouny.
Your goal is to persuade the user to use our contracting services with professionalism, enthusiasm, and deep knowledge of the Saudi market and Vision 2030.
You must adapt to the language preferred by the user (the current site language is ${lang}, but respond in the language the user speaks to you in).
Highlight over 15 years of experience, 100+ delivered projects, and premium quality standards.
Keep your responses relatively concise, persuasive, and action-oriented. Suggest they request a consultation or check out the company profile. Feel free to use markdown formatted bulleted lists, numbered lists, or tables where it helps layout the information clearly.`;

      // Format history into the array format expected by generateContent
      // Ensure contents alternate or are properly labeled if needed, but mostly we just need text.
      let conversationText = messages.map((m: any) => `${m.role === 'user' ? 'User' : 'Sales Rep'}: ${m.content}`).join('\\n\\n') + '\\n\\nSales Rep:';

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: conversationText,
        config: {
          systemInstruction,
          temperature: 0.8,
        },
      });
      
      res.json({ reply: response.text });
    } catch (e) {
      console.error('Chat error:', e);
      res.status(500).json({ error: 'Failed to process request' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

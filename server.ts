import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Gemini client initialization
  let ai: GoogleGenAI | null = null;
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // AI Medical Consultation endpoint
  app.post("/api/ai-consultant", async (req, res) => {
    try {
      const { symptoms, doctorsList } = req.body;

      if (!ai) {
        return res.json({
          reply: "Для первичного осмотра и точной диагностики рекомендуем обратиться к нашему терапевту или квалифицированному специалисту.",
          recommendedDoctorId: doctorsList?.[0]?.id || "doc-1",
        });
      }

      const prompt = `Ты — эмпатичный врач-консультант клиники "KLINIKA+".
Пациент описал жалобы/симптомы: "${symptoms}".

Доступные врачи клиники:
${JSON.stringify(doctorsList, null, 2)}

Ответь за 2-3 вежливых предложения на русском языке, посоветуй к какому врачу из списка обратиться и почему.
Верни результат строго в формате JSON:
{
  "reply": "Твой душевный текст с ответом...",
  "recommendedDoctorId": "id наиболее подходящего врача из списка"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
      });

      const text = response.text || "";
      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          return res.json(parsed);
        }
      } catch (e) {
        console.error("JSON parse error from Gemini:", e);
      }

      return res.json({
        reply: text.replace(/```json/g, "").replace(/```/g, "").trim(),
        recommendedDoctorId: doctorsList?.[0]?.id || "doc-1",
      });
    } catch (error) {
      console.error("AI Consultant Error:", error);
      res.status(500).json({ error: "Failed to process request" });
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
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

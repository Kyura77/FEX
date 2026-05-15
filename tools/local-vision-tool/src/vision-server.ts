import express from "express";
import { z } from "zod";
import { analyzeImage } from "./analyze-image";

const app = express();
app.use(express.json({ limit: "20mb" }));

const AnalyzeRequest = z.object({
  image_path: z.string(),
  tasks: z.array(z.enum(["palette", "ocr", "layout", "shapes"])).default(["palette", "layout"])
});

app.post("/analyze", async (req, res) => {
  const parsed = AnalyzeRequest.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ ok: false, error: parsed.error.flatten() });
  try {
    const result = await analyzeImage(parsed.data.image_path, parsed.data.tasks);
    res.json({ ok: true, result });
  } catch (err: any) {
    res.status(500).json({ ok: false, error: { message: err.message } });
  }
});

app.listen(4411, () => console.log("FEX Local Vision Tool on http://localhost:4411"));

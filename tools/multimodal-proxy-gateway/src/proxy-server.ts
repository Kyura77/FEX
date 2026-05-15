import express from "express";
import { z } from "zod";
import { sanitizeRequest } from "./request-sanitizer";
import { checkRateLimit } from "./rate-limit";
import { estimateAndApproveCost } from "./cost-guard";
import { getCached, setCached, hashPayload } from "./cache";
import { generateImageReference } from "./openai-image-client";

const app = express();
app.use(express.json({ limit: "10mb" }));

const ProxyRequest = z.object({
  request_id: z.string(),
  caller_agent: z.string(),
  task: z.string(),
  sensitivity: z.enum(["public", "sanitized", "private_blocked"]),
  project_context: z.record(z.any()).optional(),
  visual_grammar: z.record(z.any()).optional(),
  output: z.record(z.any()).optional()
});

app.post("/proxy/image/generate", async (req, res) => {
  const parsed = ProxyRequest.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ ok: false, error: parsed.error.flatten() });
  if (parsed.data.sensitivity === "private_blocked") return res.status(403).json({ ok: false, reason: "private_payload_blocked" });

  const rate = checkRateLimit(parsed.data.caller_agent);
  if (!rate.ok) return res.status(429).json({ ok: false, reason: "rate_limited" });

  const sanitized = sanitizeRequest(parsed.data);
  const cost = estimateAndApproveCost(sanitized);
  if (!cost.ok) return res.status(402).json({ ok: false, reason: "cost_guard_blocked", cost });

  const key = hashPayload(sanitized);
  const cached = getCached(key);
  if (cached) return res.json({ ok: true, request_id: parsed.data.request_id, cache: { hit: true }, result: cached });

  const result = await generateImageReference(sanitized);
  setCached(key, result);
  res.json({ ok: true, request_id: parsed.data.request_id, cache: { hit: false }, cost, result });
});

app.listen(Number(process.env.FEX_PROXY_PORT ?? 4422), () => console.log("FEX Proxy Gateway ready"));

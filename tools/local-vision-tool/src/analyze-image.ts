import sharp from "sharp";
import { extractPalette } from "./extract-palette";
import { detectLayout } from "./detect-layout";

export async function analyzeImage(imagePath: string, tasks: string[]) {
  const meta = await sharp(imagePath).metadata();
  const result: any = { image: { width: meta.width, height: meta.height }, confidence: {} };

  if (tasks.includes("palette")) result.palette = await extractPalette(imagePath);
  if (tasks.includes("layout")) result.regions = await detectLayout(imagePath);
  if (tasks.includes("ocr")) result.text = { note: "Implementar OCR com tesseract.js em produção." };
  if (tasks.includes("shapes")) result.shape_hints = { note: "Implementar OpenCV/ONNX para shape detection." };

  result.needs_proxy = false;
  result.notes = [
    "Esta ferramenta é intentionally lightweight.",
    "Quando a confiança for baixa, escale para Multimodal Proxy Gateway."
  ];
  return result;
}

if (process.argv[1]?.includes("analyze-image")) {
  const image = process.argv[2];
  analyzeImage(image, ["palette", "layout"]).then(r => console.log(JSON.stringify(r, null, 2)));
}

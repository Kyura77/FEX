# Local Vision Tool — Arquitetura

## Objetivo

Processar screenshots localmente para dar ao Decomposer uma primeira leitura barata, privada e rápida.

## Tarefas

- extrair paleta;
- detectar blocos de layout;
- OCR básico;
- detectar zonas de texto;
- detectar possíveis botões;
- identificar densidade;
- classificar famílias de formas;
- detectar safe areas;
- criar mapa visual inicial.

## Entrada

```json
{
  "image_path": "captures/home-desktop.png",
  "task": "full_visual_analysis",
  "options": {
    "ocr": true,
    "palette": true,
    "layout": true,
    "shape_detection": true
  }
}
```

## Saída

```json
{
  "image": {
    "width": 1407,
    "height": 807
  },
  "palette": ["#F7F4EF", "#101010", "#FF3B14"],
  "regions": [
    {"id":"hero_text", "bbox":[420,180,560,260], "role":"primary_text"},
    {"id":"left_shapes", "bbox":[0,0,260,807], "role":"decorative_frame"}
  ],
  "detected_shapes": [
    {"family":"blob", "confidence":0.74, "bbox":[70,110,120,95]},
    {"family":"heart", "confidence":0.66, "bbox":[1130,140,80,75]}
  ],
  "layout_hypothesis": "centered_hero_with_side_decorative_field",
  "needs_proxy": false
}
```

## Modelo mental

A visão local não precisa ser genial. Ela precisa ser útil:

```txt
90% dos casos: fornecer pistas.
10% dos casos: dizer “não sei” e escalar ao proxy.
```

## Técnicas sugeridas

- k-means para paleta;
- OCR com Tesseract;
- OpenCV para contornos;
- detecção de bounding boxes por contraste;
- CLIP/ViT leve via ONNX quando possível;
- YOLO treinado para UI se houver dataset.

## Thresholds

```json
{
  "proxy_escalation_threshold": {
    "shape_confidence_below": 0.55,
    "ocr_noise_above": 0.35,
    "layout_ambiguity_above": 0.45,
    "critical_asset_unknown": true
  }
}
```

## Regra

Local Vision não decide direção. Ele produz evidência para o Decomposer.

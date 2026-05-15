# Local Vision Tool

Ferramenta leve para processar screenshots localmente antes de escalar para proxy multimodal.

## Funções

- `/analyze` — análise completa;
- `/palette` — extrair paleta;
- `/ocr` — extrair texto;
- `/layout` — detectar blocos;
- `/shapes` — detectar contornos e famílias.

## Instalação sugerida

```bash
npm install
npm run dev
```

## Entrada

```json
{
  "image_path": "captures/home.png",
  "tasks": ["palette", "ocr", "layout", "shapes"]
}
```

## Saída

```json
{
  "palette": [],
  "regions": [],
  "text": [],
  "shape_hints": [],
  "needs_proxy": false
}
```

## Filosofia

Não precisa ser perfeito. Precisa ser barato, privado e honesto sobre incerteza.

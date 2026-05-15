# Procedural Asset Engine — Especificação Profunda

## Tese

Asset visual em frontend premium não é ornamento. É uma língua.

## Estratégias de geração

### 1. SVG Procedural

Para formas, símbolos, linhas técnicas, blobs, patterns e elementos animáveis.

### 2. Canvas

Para partículas, mapas, simulações leves ou campos dinâmicos.

### 3. Rive

Para assets interativos com state machine visual.

### 4. Lottie

Para animações lineares controladas, quando não houver interação complexa.

### 5. Proxy Image

Para gerar referência conceitual, não asset final obrigatório.

## Fluxo

```txt
visual grammar
↓
shape families
↓
procedural rules
↓
component factory
↓
responsive placement
↓
motion presets
↓
QA collision/performance
```

## Regras de safe area

- Nunca cobrir texto primário.
- Nunca competir com CTA.
- Reduzir densidade em mobile.
- Desligar motion em prefers-reduced-motion.
- Cada shape deve ter propósito ou ser removido.

## Para JG Alumínios

Famílias recomendadas:

- `AluminumProfileLine`
- `GlassReflectionPanel`
- `LambriModulePattern`
- `SlidingGateTrack`
- `MeasurementLine`
- `TechnicalCornerMark`
- `MetallicShadowPlane`

Proibido:

- blobs fofinhos;
- flores infantis;
- ilustração cripto;
- mascotinho;
- gradiente SaaS.

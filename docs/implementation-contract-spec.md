# Especificação do Implementation Contract

## Objetivo

Impedir que o Implementation Agent invente uma interface nova durante o código.

## Estrutura obrigatória

```md
# Implementation Contract

## Project

## Goal

## Non-goals

## Pages

## Sections

## Components

## State Machines

## Data Sources

## Visual Tokens

## Asset System

## Motion Map

## Responsive Rules

## Accessibility Rules

## Performance Budget

## Integration Points

## QA Acceptance Criteria

## Forbidden Moves
```

## Exemplo de proibição

```txt
O Implementation Agent não pode trocar a estética “showroom técnico premium” por SaaS escuro genérico.
```

## Performance budget sugerido

```json
{
  "lcp_target_ms": 2500,
  "cls_max": 0.1,
  "initial_js_budget_kb": 180,
  "image_policy": "next/image or optimized assets",
  "svg_policy": "inline only for small procedural assets"
}
```

## Critérios de aceite

- Todos os componentes principais têm estado hover/focus.
- CTA principal visível na primeira dobra e em seção de decisão.
- Mobile não perde fluxo.
- Reduced motion respeitado.
- Visual diff dentro de limite.
- Nenhum secret no frontend.

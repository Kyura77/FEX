# Pipeline Blueprint — FEX

## Fluxo mestre

```mermaid
flowchart TD
  A[Brief] --> B[Reference Intelligence]
  B --> C[Experience Decomposer]
  C --> D[Brand Translator]
  D --> E[UX Architect]
  E --> F[Visual System Composer]
  F --> G[Procedural Asset Engine]
  G --> H[Motion & Interaction Engine]
  H --> I[Frontend Implementation Agent]
  I --> J[Integration Agent]
  J --> K[QA / Replay / Visual Diff]
  K --> L[Memory & Evolution]
  K -->|falhou| D
```

## Gates de aprovação

### Gate 1 — Brief Lock

O projeto só avança se existir:

- objetivo primário;
- público;
- CTA principal;
- restrições;
- tom de marca;
- anti-objetivos.

### Gate 2 — Reference Lock

A referência só entra se possuir função explícita:

```txt
Não: “site bonito”.
Sim: “simulador de preço com prova visual de escala”.
```

### Gate 3 — Decomposition Lock

Precisa existir:

- visual grammar;
- interaction map;
- state machine;
- motion map;
- emotional thesis;
- implementation risks.

### Gate 4 — Translation Lock

Precisa existir:

- tese da referência;
- tese da marca;
- tradução permitida;
- tradução proibida;
- metáforas visuais.

### Gate 5 — Implementation Lock

Precisa existir contrato formal.

### Gate 6 — QA Lock

Precisa passar:

- replay;
- responsivo;
- visual diff;
- acessibilidade;
- performance;
- anti-template;
- anti-copy.

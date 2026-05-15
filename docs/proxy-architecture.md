# Multimodal Proxy Gateway — Arquitetura

## Nome

```txt
FEX Multimodal Proxy Gateway
```

## Dono

**Integration Agent**.

## Consumidores

- Experience Decomposer
- Brand Translator
- Procedural Asset Engine
- QA Agent

## O que o proxy faz

- recebe pedidos estruturados;
- sanitiza payload;
- aplica rate limit;
- calcula custo estimado;
- consulta cache;
- chama API multimodal/imagem;
- normaliza resposta;
- registra logs;
- devolve JSON.

## O que o proxy não faz

- não decide direção artística;
- não escolhe referência;
- não implementa código;
- não aprova resultado;
- não guarda memória criativa final.

## Fluxo

```mermaid
sequenceDiagram
  participant A as Asset Engine
  participant I as Integration Agent
  participant P as Proxy Gateway
  participant C as Cache
  participant O as OpenAI/Image API
  participant Q as QA Agent

  A->>I: solicitar geração/refino visual
  I->>P: payload validado
  P->>P: sanitizar + rate limit + cost guard
  P->>C: consultar hash
  alt cache hit
    C-->>P: resposta
  else cache miss
    P->>O: chamada externa
    O-->>P: imagem/resposta
    P->>C: salvar se permitido
  end
  P-->>I: resposta normalizada
  I-->>A: resultado
  A->>Q: pedir validação
```

## Endpoints

```txt
POST /proxy/vision/escalate
POST /proxy/image/generate
POST /proxy/image/refine
POST /proxy/visual-direction
GET  /proxy/costs
GET  /proxy/cache/:hash
POST /proxy/cache/purge
```

## Payload base

```json
{
  "request_id": "asset_hero_shapes_v1",
  "caller_agent": "procedural_asset_engine",
  "task": "generate_reference_image",
  "sensitivity": "public_or_sanitized",
  "project_context": {
    "brand": "JG Alumínios",
    "direction": "showroom técnico premium"
  },
  "visual_grammar": {
    "materials": ["alumínio", "vidro", "lambri", "trilho"],
    "mood": "precisão, segurança, luxo técnico",
    "avoid": ["infantil", "SaaS genérico", "gradiente roxo"]
  },
  "output": {
    "type": "concept_reference",
    "count": 3,
    "format": "png"
  }
}
```

## Política de fallback

1. Tentar cache.
2. Tentar modelo principal.
3. Reduzir resolução/quantidade.
4. Trocar para análise textual sem imagem.
5. Gerar SVG procedural sem proxy.
6. Retornar falha estruturada.

## Falha estruturada

```json
{
  "ok": false,
  "reason": "rate_limit_or_sensitive_payload",
  "fallback_used": "procedural_svg_only",
  "human_action_needed": false
}
```

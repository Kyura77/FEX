# Multimodal Proxy Gateway

Proxy controlado para chamadas multimodais e geração/refino de imagens.

## Dono

Integration Agent.

## Consumidores

Experience Decomposer, Brand Translator, Procedural Asset Engine, QA Agent.

## Regras

- Nunca enviar dados sensíveis sem sanitização.
- Cache antes de chamar API.
- Rate limit obrigatório.
- Cost guard obrigatório.
- Resposta sempre normalizada.
- O proxy não decide design.

## Endpoints

```txt
POST /proxy/image/generate
POST /proxy/image/refine
POST /proxy/vision/escalate
GET  /proxy/costs
```

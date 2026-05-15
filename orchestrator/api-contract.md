# API Contract do Orquestrador

## POST /skill/run

```json
{
  "skill": "experience-decomposer",
  "input": {},
  "artifacts": []
}
```

## Resposta

```json
{
  "ok": true,
  "skill": "experience-decomposer",
  "artifacts": [],
  "risks": [],
  "next": "brand-translator"
}
```

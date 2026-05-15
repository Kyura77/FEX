# Prompt — Uso do Proxy Multimodal

```txt
Solicite uso do Multimodal Proxy Gateway apenas se Local Vision não for suficiente.

Antes de chamar:
1. explique por que a visão local falhou;
2. declare quais dados serão enviados;
3. sanitize payload;
4. defina output esperado;
5. limite quantidade;
6. declare fallback.

Formato:
{
  "request_id": "...",
  "caller_agent": "...",
  "task": "...",
  "sensitivity": "public|sanitized|private_blocked",
  "project_context": {},
  "visual_grammar": {},
  "output": {}
}
```

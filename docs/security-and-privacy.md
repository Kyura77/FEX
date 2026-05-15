# Segurança, Privacidade e Controle

## Princípio

Ferramenta de IA sem fronteira vira vazamento com interface bonita.

## Dados que nunca devem ir ao proxy sem autorização

- dados pessoais;
- prints de painel interno;
- chaves/API secrets;
- conversas privadas;
- tokens de sessão;
- dados financeiros;
- banco de clientes;
- imagens com documentos;
- URLs privadas autenticadas.

## Sanitização antes do proxy

O `request-sanitizer.ts` deve:

1. remover emails;
2. mascarar telefones;
3. substituir nomes por placeholders;
4. bloquear cookies e headers;
5. resumir contexto em vez de enviar dump completo;
6. reduzir imagem quando possível;
7. enviar apenas crop relevante.

## Política local-first

```txt
Sempre tente Local Vision antes de enviar imagem ao proxy.
```

## Política de cache

- cache por hash do payload;
- TTL por tipo de tarefa;
- não cachear dados sensíveis;
- registrar custo estimado por chamada.

## Política de logs

Logs devem conter:

- request_id;
- caller_agent;
- task_type;
- timestamp;
- custo estimado;
- status;
- erro sanitizado.

Logs não devem conter:

- API key;
- imagem bruta sensível;
- prompt completo com dados privados;
- cookie;
- token;
- header Authorization.

## Isolamento

- Playwright em sandbox.
- Navegação com timeout.
- Domínios permitidos.
- Bloqueio de download automático.
- Sem execução de arquivos baixados.
- Dependências auditadas.

## Regra final

O Integration Agent deve bloquear qualquer chamada externa quando não conseguir explicar: quem pediu, por quê, qual dado sai, qual custo e qual fallback.

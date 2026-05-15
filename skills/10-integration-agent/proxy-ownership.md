# Responsabilidade do Proxy no Integration Agent

## Decisão

O Multimodal Proxy Gateway pertence ao Integration Agent.

## Justificativa

O proxy envolve:

- secrets;
- API keys;
- rate limit;
- custo;
- cache;
- logs;
- sanitização;
- fallback;
- compliance;
- segurança.

Isso é infraestrutura. Logo, o dono é Integration Agent.

## Fluxo de autorização

1. Agente consumidor cria pedido.
2. Integration Agent valida necessidade.
3. Sanitizer limpa payload.
4. Cost Guard aprova custo.
5. Rate Limit aprova frequência.
6. Cache é consultado.
7. Chamada externa acontece.
8. Resposta é normalizada.
9. QA decide se presta.

## Frase guia

```txt
O proxy não decide. O proxy executa com controle.
```

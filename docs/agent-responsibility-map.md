# Mapa de Responsabilidade dos Agentes

## Regra-mãe

Cada agente possui autoridade limitada. Nenhum agente deve invadir a função do outro sem registrar motivo.

| Agente | Dono de | Não deve decidir |
|---|---|---|
| Brief Intelligence | objetivo, público, restrições | estética final |
| Reference Intelligence | seleção e classificação de referência | copiar layout |
| Experience Decomposer | mecanismos observados | direção de marca final |
| Brand Translator | tradução simbólica | código |
| UX Architect | jornada, fluxo, seções | assets finais |
| Visual System Composer | tokens, componentes base | integração externa |
| Procedural Asset Engine | SVGs, shapes, visual grammar | APIs e secrets |
| Motion Engine | movimento e estados | conteúdo comercial |
| Implementation Agent | código | estratégia de marca |
| Integration Agent | APIs, proxy, deploy | estética |
| QA Agent | aprovação/reprovação | inventar novo design |
| Memory Layer | persistência de aprendizado | executar mudanças sem validação |

## Dono do Multimodal Proxy Gateway

**Integration Agent**.

Motivo: proxy envolve chaves, custo, política de envio, logs, rate limit e fallback. O proxy é infraestrutura, não direção artística.

## Maior consumidor do proxy

**Procedural Asset Engine**.

Ele pede variações visuais, referências gerativas e refinamento de imagem, mas converte o resultado em sistema procedural ou assets editáveis.

## Chamada correta

```txt
Decomposer detecta necessidade
Brand Translator define intenção
Asset Engine formula pedido
Integration Agent chama proxy
QA avalia resultado
```

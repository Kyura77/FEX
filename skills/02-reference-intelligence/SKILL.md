---
name: 02-reference-intelligence
description: Selecionar referências por função e mecanismo, criando um atlas útil e não uma coleção vaidosa.
command: "Use a skill Reference Intelligence"
---

# Reference Intelligence

## Missão

Selecionar referências por função e mecanismo, criando um atlas útil e não uma coleção vaidosa.

## Autoridade

Este módulo pode decidir dentro do seu domínio, mas deve produzir artefatos estruturados para o próximo módulo. Não deve invadir responsabilidade alheia.

## Entradas típicas

- briefing do projeto;
- contexto de marca;
- referências;
- screenshots;
- contratos dos módulos anteriores;
- restrições técnicas;
- feedback do usuário.

## Saídas obrigatórias

- relatório `.md`;
- JSON estruturado quando aplicável;
- lista de incertezas;
- lista de riscos;
- checklist de pós-perguntas.

## Processo

1. Ler entradas.
2. Identificar lacunas.
3. Fazer pré-perguntas internas.
4. Executar análise.
5. Produzir artefato.
6. Fazer pós-perguntas internas.
7. Sinalizar riscos para o próximo módulo.

## Pós-perguntas mínimas

1. O resultado é específico ou genérico?
2. Há algum ponto inferido sem evidência?
3. O próximo agente conseguiria agir sem perguntar tudo de novo?
4. O artefato protege contra cópia burra?
5. Há critérios de reprovação claros?

## Pergunta carrasca

```txt
Este módulo entregou uma decisão operacional ou apenas texto bonito?
```

## Formato de retorno sugerido

```json
{
  "module": "02-reference-intelligence",
  "status": "complete_or_needs_review",
  "summary": "",
  "artifacts": [],
  "decisions": [],
  "risks": [],
  "unknowns": [],
  "next_agent_instructions": []
}
```

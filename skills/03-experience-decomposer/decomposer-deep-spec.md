# Experience Decomposer — Especificação Profunda

## Definição correta

O Decomposer não descreve estética. Ele reconstrói experiência.

## Subagentes internos

1. Browser Forensics Agent
2. Visual Grammar Agent
3. Interaction State Agent
4. Motion Choreography Agent
5. Asset System Agent
6. Emotion Mapper
7. Implementation Contract Agent
8. Replay QA Agent

## Browser Forensics

Captura:

- URL;
- viewport;
- screenshot;
- DOM;
- CSS computado;
- computed bounding boxes;
- árvore de acessibilidade;
- network hints;
- fontes;
- vídeos/canvas/SVG.

## Interaction State

Mapeia:

```txt
input → state → output → emotion → conversion effect
```

## Motion Choreography

Classifica motion:

- entrance;
- hover;
- idle;
- scroll;
- drag;
- click;
- loading;
- transition.

## Asset System

Pergunta se o asset é:

- decorativo;
- informacional;
- simbólico;
- interativo;
- marca;
- prova;
- ruído.

## Emotion Mapper

Não “adivinha sentimento”. Ele infera intenção pela relação entre visual e tarefa.

Exemplo:

```txt
mapa global + contador + preço = escala viva e confiança operacional
```

## Saídas

- `01-reference-summary.md`
- `02-visual-grammar.json`
- `03-interaction-map.json`
- `04-state-machine.json`
- `05-motion-map.json`
- `06-asset-system.json`
- `07-emotional-thesis.md`
- `08-implementation-contract.md`
- `09-replay-tests.spec.ts`
- `10-visual-qa-report.md`

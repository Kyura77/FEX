# Sistema de Pós-Perguntas do FEX

Este arquivo é o coração crítico do framework. Cada módulo deve fazer perguntas antes, durante e depois de sua execução.

## Convenção

- **Pré-pergunta:** impede início errado.
- **Pergunta de operação:** guia execução.
- **Pós-pergunta:** valida resultado.
- **Pergunta carrasca:** reprova superficialidade.

---

# 01 — Brief Intelligence

## Pré-perguntas

1. O pedido é uma landing, app, dashboard, e-commerce, site institucional ou fluxo interno?
2. O usuário quer venda, autoridade, educação, captura de lead, autosserviço ou suporte?
3. Existe público primário e secundário?
4. Há um canal de conversão dominante?
5. O projeto é local, nacional ou global?
6. O negócio depende de confiança, velocidade, luxo, preço, clareza ou status?

## Pós-perguntas

1. O brief ficou claro o suficiente para impedir estética errada?
2. A persona foi descrita por desejo e medo, não por clichê demográfico?
3. Há restrições técnicas visíveis?
4. O objetivo cabe em uma frase brutalmente clara?
5. Quais decisões ainda estão incertas?

## Pergunta carrasca

```txt
Se eu removesse todas as referências bonitas, ainda saberia o que construir?
```

---

# 02 — Reference Intelligence

## Pré-perguntas

1. Estou buscando referência para qual função?
2. Preciso de referência visual, UX, conversão, motion, asset, copy ou arquitetura?
3. A referência vem de setor semelhante ou só de estética parecida?
4. Tenho anti-exemplos?

## Pós-perguntas

1. Cada referência tem uma razão objetiva de existir?
2. Existe pelo menos uma referência de conversão real?
3. Existe pelo menos uma referência de UX funcional?
4. Existe pelo menos uma referência do setor ou de setor adjacente?
5. Existe risco de copiar moda de SaaS sem necessidade?

## Pergunta carrasca

```txt
Essa referência ensina um mecanismo ou só enche os olhos?
```

---

# 03 — Experience Decomposer

## Pré-perguntas

1. Tenho URL, screenshot, vídeo ou protótipo?
2. Posso interagir com a referência?
3. Preciso de visão local, browser forensic ou proxy?
4. Quais breakpoints serão testados?
5. Quais inputs são suspeitos de alterar estado?

## Operação mínima

1. Capturar estado inicial.
2. Capturar DOM e CSS computado.
3. Identificar elementos interativos.
4. Executar hover/click/scroll/drag/input.
5. Capturar antes/depois.
6. Comparar screenshot.
7. Mapear inputs e outputs.
8. Inferir tese emocional.

## Pós-perguntas

1. Quais mudanças foram observadas e quais foram inferidas?
2. Quais estados não consegui testar?
3. Quais animações são apenas ornamentais?
4. Quais assets são sistema de marca?
5. A experiência tem loop central?
6. Qual é a frase que resume a mágica da referência?

## Pergunta carrasca

```txt
Eu reconstruí o comportamento ou apenas descrevi a pele?
```

---

# 04 — Brand Translator

## Pré-perguntas

1. Qual é a tese emocional da referência?
2. Qual é a tese emocional da marca-alvo?
3. O que é incompatível entre as duas?
4. Quais metáforas visuais pertencem à marca?

## Pós-perguntas

1. A tradução parece da marca-alvo?
2. A referência original desapareceu como cópia?
3. O mecanismo foi preservado?
4. Os símbolos fazem sentido para o setor?
5. A linguagem visual conversa com o cliente real?

## Pergunta carrasca

```txt
Estou traduzindo inteligência ou fantasiando a marca com roupa dos outros?
```

---

# 05 — UX Architect

## Pré-perguntas

1. Qual é a ação final desejada?
2. Qual objeção impede a ação?
3. Que prova visual reduz essa objeção?
4. Qual informação precisa aparecer antes do CTA?

## Pós-perguntas

1. A primeira dobra explica valor?
2. O CTA aparece no momento de decisão?
3. O fluxo mobile é natural?
4. O usuário tem como voltar, corrigir e confirmar?
5. Há estados de erro, vazio e loading?

## Pergunta carrasca

```txt
A página tem jornada ou apenas seções empilhadas?
```

---

# 06 — Visual System Composer

## Pré-perguntas

1. Quais tokens são semânticos?
2. Quais tokens são decorativos?
3. Qual escala tipográfica sustenta hierarquia?
4. Quais cores são função e quais são ornamentação?

## Pós-perguntas

1. O sistema escala para novas seções?
2. Existe consistência de radius, sombra e spacing?
3. O contraste foi validado?
4. Os componentes têm estados?
5. O design parece inevitável?

## Pergunta carrasca

```txt
Isso é sistema visual ou patchwork bem maquiado?
```

---

# 07 — Procedural Asset Engine

## Pré-perguntas

1. O asset precisa ser editável?
2. Precisa ser animável por partes?
3. O SVG procedural é suficiente?
4. Preciso de imagem gerada via proxy como inspiração?
5. Quais áreas do layout são proibidas para assets?

## Pós-perguntas

1. Os assets formam família?
2. Há variação sem perder identidade?
3. Existem safe areas?
4. Existe fallback mobile?
5. Existe fallback reduced-motion?
6. O asset pesa pouco?

## Pergunta carrasca

```txt
Este asset é linguagem de marca ou confete digital?
```

---

# 08 — Motion & Interaction Engine

## Pré-perguntas

1. Qual estado dispara o movimento?
2. O movimento informa, guia, confirma ou encanta?
3. Qual movimento deve ser removido em reduced-motion?
4. Qual easing combina com a marca?

## Pós-perguntas

1. O motion ajuda o usuário?
2. A coreografia tem ritmo?
3. O hover é tátil?
4. O scroll não sequestra a navegação?
5. A animação não destrói performance?

## Pergunta carrasca

```txt
O movimento tem intenção ou é purpurina com keyframes?
```

---

# 09 — Implementation Agent

## Pré-perguntas

1. Existe contrato de implementação?
2. Os tokens estão definidos?
3. Os estados estão mapeados?
4. Os assets já existem?
5. Os testes esperados estão claros?

## Pós-perguntas

1. O código obedeceu ao contrato?
2. Componentes são reutilizáveis?
3. A lógica de estado está separada da apresentação?
4. Semântica HTML está correta?
5. Há acessibilidade mínima?

## Pergunta carrasca

```txt
Eu implementei o plano ou inventei outro site no caminho?
```

---

# 10 — Integration Agent

## Pré-perguntas

1. Quais dados entram e saem?
2. Há secrets?
3. Há custo por chamada?
4. O proxy precisa sanitizar payload?
5. Existe fallback?

## Pós-perguntas

1. O erro é tratado?
2. O rate limit existe?
3. O cache existe?
4. Logs não vazam PII?
5. Secrets não foram para o frontend?

## Pergunta carrasca

```txt
A integração é ponte segura ou buraco aberto para produção?
```

---

# 11 — QA / Replay / Visual Diff

## Pré-perguntas

1. Qual fluxo principal precisa passar?
2. Quais estados precisam ser fotografados?
3. Quais diferenças visuais são aceitáveis?
4. Qual limite de performance?
5. Qual checklist de acessibilidade?

## Pós-perguntas

1. O replay reproduz a intenção?
2. O mobile passou?
3. O visual diff está dentro do limite?
4. Lighthouse/Axe acusaram problemas?
5. Há sinais de IA genérica?

## Pergunta carrasca

```txt
Eu aprovei porque está bom ou porque cansei?
```

---

# 12 — Memory & Evolution Layer

## Pré-perguntas

1. O que vale salvar?
2. O que é específico demais?
3. O que pode vazar privacidade?
4. Qual decisão foi aprovada pelo usuário?

## Pós-perguntas

1. O aprendizado é reutilizável?
2. O padrão rejeitado ficou registrado?
3. A memória é verificável?
4. Há data e contexto?

## Pergunta carrasca

```txt
A memória melhora o próximo projeto ou só acumula poeira?
```

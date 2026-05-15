# FEX MASTER DOSSIER — Frontend Experience System

## Manifesto

O frontend moderno morreu de excesso de templates bonitos. Há heróis com gradiente, cards em bento, botões brilhantes e animações sem alma espalhados como névoa em pântano. O FEX existe para cortar essa fumaça.

Um agente de frontend sério precisa operar como arquiteto, investigador, designer, engenheiro, coreógrafo e auditor. Ele deve enxergar a interface não como imagem, mas como sistema vivo.

```txt
visual → comportamento → estado → sensação → conversão → prova
```

## Tese central

Sites como Visitors, Vercel Ship, Notion, Acctual ou páginas lúdicas como Family não funcionam apenas por cores, fontes e grid. Eles funcionam porque possuem mecanismos:

- preço que vira simulação;
- mapa que transforma número em escala viva;
- desenho que vira sistema de marca;
- motion que revela estado;
- copy que reduz objeção;
- layout que protege foco;
- CTA que aparece no momento certo;
- assets que parecem pertencer à marca, não ao prompt.

O FEX força o agente a dissecar esses mecanismos.

---

# 1. Arquitetura Geral

```txt
Input
├─ briefing
├─ referências
├─ screenshots
├─ identidade da marca
├─ stack técnica
└─ restrições

Pipeline
├─ Brief Intelligence
├─ Reference Intelligence
├─ Experience Decomposer
├─ Brand Translator
├─ UX Architect
├─ Visual System Composer
├─ Procedural Asset Engine
├─ Motion & Interaction Engine
├─ Frontend Implementation Agent
├─ Integration Agent
├─ QA / Replay / Visual Diff
└─ Memory & Evolution Layer

Output
├─ documentação
├─ contratos JSON
├─ componentes
├─ assets
├─ animações
├─ testes
├─ relatórios
└─ memória
```

---

# 2. Divisão de Responsabilidade

## Brief Intelligence

Pergunta dominante:

```txt
O que este projeto realmente precisa fazer antes de parecer bonito?
```

Responsabilidades:

- identificar negócio;
- objetivo primário;
- objetivo secundário;
- público;
- canal de conversão;
- restrições técnicas;
- riscos comerciais;
- grau de luxo;
- grau de clareza;
- complexidade de fluxo.

Anti-erro:

```txt
Não deixar referência visual esmagar o objetivo real do projeto.
```

## Reference Intelligence

Pergunta dominante:

```txt
Quais referências são úteis por função, não por vaidade?
```

As referências são classificadas como:

- hero impact;
- pricing simulator;
- motion system;
- visual grammar;
- product demo;
- dashboard clarity;
- landing conversion;
- editorial luxury;
- app flow;
- anti-example.

Uma referência só entra se responder:

```txt
O que exatamente ela ensina ao projeto?
```

## Experience Decomposer

Pergunta dominante:

```txt
Como esta experiência funciona quando está viva?
```

Ele deve capturar:

- screenshots;
- DOM;
- CSS computado;
- árvore de acessibilidade;
- interações;
- before/after;
- estados;
- animações;
- assets;
- densidade;
- tese emocional;
- padrão de conversão.

Regra:

```txt
Se não interagiu, não decompôs.
```

## Brand Translator

Pergunta dominante:

```txt
Qual inteligência da referência pode ser traduzida sem copiar sua pele?
```

Exemplo:

```txt
Family:
cripto → familiar
complexo → simples
frio → humano
risco → confiança

JG Alumínios:
alumínio → precisão
vidro → luz
portão → segurança
obra → confiança
orçamento → medida concreta
```

## UX Architect

Pergunta dominante:

```txt
Como o usuário percorre a página até agir?
```

Ele desenha a jornada:

```txt
atenção → entendimento → desejo → confiança → ação → confirmação
```

## Visual System Composer

Pergunta dominante:

```txt
Quais regras visuais impedem o projeto de virar colagem?
```

Ele cria tokens:

- cor;
- tipo;
- spacing;
- radius;
- shadow;
- grid;
- motion;
- imagens;
- estado.

## Procedural Asset Engine

Pergunta dominante:

```txt
Como a marca desenha o mundo dela?
```

Ele não gera decoração. Ele cria linguagem visual:

- famílias de formas;
- SVGs parametrizados;
- materiais;
- símbolos;
- regra de densidade;
- safe areas;
- variações responsivas;
- animações iniciais.

## Motion & Interaction Engine

Pergunta dominante:

```txt
O que se move, por quê, quando e o que muda depois?
```

Categorias:

- entrance;
- idle;
- hover;
- click;
- drag;
- scroll reveal;
- scroll-linked;
- state transition;
- loading;
- route transition;
- reduced motion.

## Frontend Implementation Agent

Pergunta dominante:

```txt
Como transformar contratos em código limpo sem inventar design novo?
```

Ele não cria direção visual. Ele implementa.

## Integration Agent

Pergunta dominante:

```txt
Como este frontend conversa com o mundo real?
```

Responsável por:

- APIs;
- auth;
- CMS;
- WhatsApp;
- CRM;
- banco;
- upload;
- deploy;
- proxy gateway;
- segurança;
- logs.

## QA / Replay / Visual Diff

Pergunta dominante:

```txt
Isso funciona, converte, responde, performa e não parece IA barata?
```

Ele testa e reprova.

## Memory & Evolution Layer

Pergunta dominante:

```txt
O que aprendemos que não deve ser esquecido?
```

Armazena:

- padrões aprovados;
- padrões rejeitados;
- decisões de marca;
- tokens;
- referências úteis;
- erros recorrentes;
- feedback do usuário;
- snapshots de QA.

---

# 3. Decomposer Real

O decomposer raso diz:

```json
{"mood":"tecnológico", "colors":"preto e branco"}
```

O decomposer real diz:

```json
{
  "experience_machine": {
    "core_loop": "usuário ajusta controle → interface muda preço → visualização reforça escala → CTA fica mais convincente",
    "inputs": ["slider", "billing_toggle"],
    "outputs": ["price", "discount", "counter", "map_density"],
    "emotional_thesis": "infraestrutura viva, calibrável e confiável"
  }
}
```

## Fases do decomposer

1. Captura instrumentada.
2. Varredura de DOM/CSS.
3. Mapeamento de interações.
4. Testes before/after.
5. Diferença visual.
6. Inferência de estado.
7. Gramática visual.
8. Sistema de assets.
9. Motion map.
10. Tese emocional.
11. Tradução de padrões.
12. Contrato de implementação.
13. Replay tests.

---

# 4. Local Vision + Proxy

## Decisão arquitetural

```txt
Local Vision Tool = olhos rápidos e baratos.
Multimodal Proxy Gateway = ponte controlada para IA pesada.
Procedural Asset Engine = transforma resposta em sistema real.
QA Agent = impede que vire lixo visual.
```

## Quem é dono do proxy?

O **Integration Agent** é dono técnico do proxy.

Motivo:

- API keys;
- rate limit;
- cache;
- custo;
- logs;
- segurança;
- fallback;
- sanitização;
- auditoria.

## Quem usa o proxy?

- Experience Decomposer: quando visão local não entende algo.
- Procedural Asset Engine: para gerar referências visuais e variações.
- Brand Translator: para enriquecer prompt de direção visual.
- QA Agent: para avaliação multimodal de resultado, se necessário.

## Regra

```txt
O proxy não decide. O proxy executa.
```

---

# 5. Contrato de Implementação

Antes de codar, o agente deve produzir:

```txt
implementation-contract.md
```

Esse contrato deve conter:

- objetivo da página;
- módulos obrigatórios;
- componentes;
- estados;
- dados;
- animações;
- tokens;
- assets;
- regras responsivas;
- critérios QA;
- riscos;
- proibições.

Sem contrato, sem código.

---

# 6. Traduções de referência

## Visitors-style

Não copiar o mapa. Copiar a inteligência:

```txt
input de escala → output de valor → visualização de prova → CTA contextual
```

Para JG:

```txt
tipo de projeto → medida → acabamento → prazo/faixa → exemplos reais → WhatsApp com resumo
```

## Family-style

Não copiar flores. Copiar a gramática:

```txt
complexo → amigável
risco → confiança
sistema técnico → linguagem visual humana
```

Para JG:

```txt
obra complexa → visual guiado
medida abstrata → simulação concreta
alumínio frio → showroom premium
```

---

# 7. Checklist de Pós-Perguntas

Cada agente deve fazer pós-perguntas internas.

## Após Brief

- O objetivo principal está explícito?
- O público foi definido por comportamento, não por rótulo?
- Existe canal de conversão claro?
- O projeto pede espetáculo ou clareza?
- Há restrições legais, técnicas ou comerciais?
- Quais seriam os 3 modos de fracassar?

## Após Referências

- Esta referência ensina qual mecanismo?
- Ela é aplicável ao setor?
- O que deve ser traduzido?
- O que deve ser proibido?
- A referência é bonita, útil ou só famosa?

## Após Decomposer

- Quais estados foram testados?
- Quais interações mudaram outputs?
- Quais animações têm função real?
- Quais assets compõem linguagem?
- Qual é a tese emocional?
- O que foi inferência e o que foi observado?

## Após Brand Translator

- A tradução preserva a marca-alvo?
- O resultado parece original?
- Existe risco de parecer cópia?
- Existe risco de parecer genérico?

## Após UX

- O usuário sabe o que fazer em 5 segundos?
- O CTA principal está próximo do momento de decisão?
- A jornada tem fricção desnecessária?
- O mobile é fluxo real ou só responsividade cosmética?

## Após Visual System

- Os tokens impedem inconsistência?
- A escala tipográfica suporta leitura real?
- As cores têm contraste?
- O design parece sistema ou colagem?

## Após Asset Engine

- O asset é marca ou enfeite?
- Pode ser animado por partes?
- Pode ser responsivo?
- Cobre texto?
- Tem versão reduzida?

## Após Motion

- O movimento comunica estado?
- Existe reduced motion?
- O motion melhora compreensão?
- Há excesso de distração?

## Após Implementação

- O código respeitou contrato?
- Inventou regra visual nova sem autorização?
- Separou estado, visual e dados?
- Acessibilidade foi prevista?

## Após QA

- O fluxo principal passou?
- O visual bate com a intenção?
- O site performa?
- O mobile presta?
- Há cheiro de template IA?

---

# 8. Conclusão

O FEX não é sobre fazer “site bonito”. É sobre construir uma máquina de experiência que pensa, se move, responde e vende.

A diferença é simples:

```txt
Prompt comum: faça uma landing bonita.
FEX: construa uma experiência original a partir de mecanismos provados, traduzidos para marca, implementados com contratos e validados por replay.
```

Essa é a linha entre pintar parede e erguer catedral.

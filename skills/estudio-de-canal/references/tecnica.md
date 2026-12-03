# Técnica — a montagem

A montagem é **dados**, não HTML. Um arquivo descreve cenas, peças, tempos e gestos; o motor compõe o HTML de cada cena, junta tudo numa timeline e valida.

Um arquivo por vídeo, em `montagem/<slug>.js`. O contrato completo de cada peça está em `biblioteca/CATALOGO.md`, regenerado a cada build.

## 1. Anatomia do arquivo

```js
export default {
  titulo: "O que o vídeo é",        // vira o <title> e o nome no player
  slug: "meu-video",               // nome do MP4 e da pasta de entrega
  formato: "16:9",                 // ou "9:16" (padrão 16:9)
  fps: 30,
  watermark: null,                 // null desliga; "assets/logomarca.png" liga

  cenas: [ /* … */ ],
  transicoes: [{ nome: "tinta", em: 6.9, dur: 0.6 }],
  overlays: [{ nome: "marca", em: 1.2, dur: 4.2 }],

  fala: [{ json: "montagem/fala.json", em: 0 }],   // opcional, sem narração
  audio: [{ id: "vo-01", src: "assets/audio/01-gancho.wav", start: 0 }],
  sfx: [],
};
```

- A duração do filme é a soma das cenas. O `fim` (cartão final) tem piso de **10 s** e estica a cena sozinho.
- `watermark` põe a logomarca fixa no canto em todas as cenas. No `fim` a marca já aparece como avatar; escolha um, não os dois.

Outros campos que o motor lê, todos opcionais:

| Campo | O que faz | Padrão |
| --- | --- | --- |
| `mode` | força o manifesto a tratar o filme como `"short"` ou `"long"` | deduzido do formato e da duração |
| `quality` | qualidade de render gravada no manifesto | `"looks"` |
| `crf` | qualidade de compressão do MP4 (menor = melhor e maior) | `23` |
| `palavras` | tabela de fala em memória, no lugar de `fala` | — |

**Texto de tela começa com maiúscula, sozinho.** O motor corrige a primeira letra de toda frase antes de desenhar — inclusive dentro de `cartao`, `grupo` e `linha`. Para manter o texto literal (nome de arquivo, identificador), use `semMaiuscula: true` na peça ou `caixa: "livre"`.

## 2. Os três blocos de cena

```js
{ bloco: "livre", dur: 7, valores: { pecas: [ /* … */ ] } }
```

| Bloco | Quando usar | Mínimo |
| --- | --- | --- |
| `livre` | 95% dos casos: quadro fixo, peças posicionadas | `pecas` |
| `canvas` | mapa 2.5D com estações e câmera (plano-sequência) | `estacoes` |
| `custom` | composição HTML/CSS/GSAP sob medida | `src` **ou** `html` |

### `livre` — posição e pilha

```js
valores: {
  pecas: [
    { tipo: "fundo", qual: "ondas" },
    { tipo: "tag", texto: "parte 1", x: 140, y: 160, at: 0.2 },
    { tipo: "titulo", linhas: ["a pergunta", "que ninguém faz"], x: 140, y: 240, at: 0.4 },
    { tipo: "figura", pose: "explicando", altura: 820, at: 1.2 },
  ],
}
```

- Sem `x`/`y`, a peça nasce na margem do formato ([`visual.md`](visual.md) §4).
- `layout: "pilha"` empilha na vertical e cuida das margens — é o jeito do 9:16:

  ```js
  valores: { layout: "pilha", pilha: { gap: 30 }, pecas: [ /* na ordem */ ] }
  ```

  Peça com `x`/`y` fica absoluta mesmo dentro da pilha (fundo e figura, por exemplo).

### `canvas` — plano-sequência

```js
{
  bloco: "canvas",
  dur: 14,
  valores: {
    estacoes: [
      { id: "a", titulo: "entrada", pecas: [{ tipo: "texto", texto: "…" }] },
      { id: "b", titulo: "modelo", pecas: [{ tipo: "cartao", rotulo: "processo" }] },
    ],
    layout: "trilha",          // grade | trilha | espiral
    conectores: "auto",
    camera: "auto",            // ou lista de pernas com estilo: mergulho|sobrevoo|revelacao|orbita
  },
}
```

Use quando o vídeo é sobre **um sistema** (um fluxo, uma arquitetura, uma rede) e a câmera precisa viajar entre pontos. Para explicar com texto e imagem, `livre` é melhor e mais barato.

### `custom` — HTML sob medida

```js
{
  bloco: "custom",
  dur: 6,
  valores: {
    html: "<div class='relogio'>12:00</div>",
    css: ".relogio{font-family:var(--mono);font-size:120px;color:var(--cyan)}",
    script: "tl.from('.relogio',{opacity:0,duration:1});",   // tl, S, dur, W, H prontos
  },
}
```

Regra de ouro: **nada de `requestAnimationFrame`, `setInterval` ou `transition` CSS**. O render dá seek, não assiste: só GSAP preso à timeline pausada (`tl`).

## 3. Tempo: `at` por número ou por palavra

| Forma | Significado |
| --- | --- |
| `at: 4.2` | 4,2 s **dentro da cena** |
| `at: null` | já nasce visível — é o que garante o frame 0 |
| `at: "ninguém"` | quando a palavra é falada |
| `at: "ninguém#2"` | a segunda ocorrência |
| `at: "ninguém+0.3"` | a palavra + 0,3 s |

A âncora por palavra lê o `fala.json` (item `fala`). Sem transcrição carregada, o build acusa `palavra "x" não encontrada` — nunca anima no tempo errado em silêncio. Quando o texto muda, a âncora acompanha; por isso ela é preferível ao número.

## 4. As 19 peças

| Peça | Uso |
| --- | --- |
| `texto` | corpo, lead, mono, legenda; `destaques` acendem palavras |
| `titulo` | a frase grande; `linhas: []`, `glow`, `marcar` |
| `tag` | rótulo pequeno com ponto de luz (contexto, pilar, "parte 1") |
| `nota` | régua de luz curta + legenda pequena (rodapé de cena, fonte) |
| `grupo` | empilha peças na vertical |
| `linha` | coloca peças lado a lado (ícone + texto, chips) |
| `cartao` | card que segura outras peças (ou HTML pronto) |
| `chip` | pílula curta: estado, categoria, versão |
| `selo` | carimbo torto: "testado", "beta", "em 2026" |
| `icone` | glifo de interface em traço de luz (42 nomes em `biblioteca/markup.js`) |
| `imagem` | PNG/SVG solto: logo, captura, desenho do acervo |
| `figura` | o personagem ([`personagem.md`](personagem.md)) |
| `regua` | linha de luz que cresce (separador, sublinhado) |
| `fundo` | o mundo atrás: `ondas`, `grade`, `aurora`, `globo`, `circuito`, `scan`, `vazio` |
| `marcador` | traço à mão em volta de algo que já está na tela |
| `numero` | número grande que conta de 0 até o valor |
| `passos` | sequência numerada em cartões ligados por linha |
| `checklist` | lista que ganha o traço do check em ordem |
| `fim` | cartão final: avatar, nome, próximo vídeo e botão de inscrição |

Duas peças merecem cuidado:

- **`fim`** tem piso de 10 s e não concorre com a última frase da narração: entre com `at: 0.2` e deixe respirar.
- **`marcador`** recebe uma caixa em coordenadas (`caixa: { left, top, width, height }`) — use depois de posicionar o alvo, não antes.

## 5. Áudio e efeitos

```js
audio: [
  { id: "vo-01", src: "assets/audio/01-gancho.wav", start: 0, vol: 1 },
  { id: "trilha", src: "assets/audio/trilha.wav", start: 0, vol: 0.18, lane: 2 },
],
sfx: [
  { src: "assets/sfx/whoosh.wav", start: 6.9, vol: 0.3 },
],
```

- O pacote **não carrega áudio** (o formato de skill não aceita `.wav`). Os vídeos de exemplo são mudos e o `check` avisa `film_silent` — esperado.
- Título com `marcar: "circulo"` pede o som do gesto. Sem o arquivo, o build avisa `SFX_AUSENTE` e segue mudo; com o arquivo em `assets/sfx/caneta.wav`, o som entra sozinho.
- `sfx` **declarado por você** com caminho inexistente é erro (`SFX_INEXISTENTE`): o que você pediu tem de existir.
- WAV mono 48 kHz. A duração é medida pelo ffmpeg; se informar `dur`, vale o seu número.

## 6. Transições e overlays

```js
transicoes: [{ nome: "tinta", em: 6.9, dur: 0.6 }],
overlays: [{ nome: "marca", em: 1.2, dur: 4.2 }],
```

- Transição ocupa uma faixa por cima do corte e cobre 0,4–0,7 s. Nunca substitui o corte.
- Overlay ocupa a faixa mais alta do filme (por cima de cena e transição).
- Disponíveis: transições `scan`, `tinta`, `circulo`; overlays `marca`, `barra-progresso`.

## 7. Criar uma peça nova

```js
// biblioteca/pecas/minha-peca.js
import { px, entrada } from "./base.js";

export const contrato = {
  nome: "minha-peca",
  funcao: "o que ela desenha, em uma frase",
  usa: "texto, cor, x, y, at, anim",
  naoFaz: "o que ela não faz (a frase que evita o erro)",
};

export function montar(p = {}) {
  return {
    html: `<div class="mp" ${entrada(p)}>${p.texto ?? ""}</div>`,
    css: `.mp{font-family:var(--body);font-size:32px;color:var(--ink)}`,
  };
}
```

1. registre em `biblioteca/pecas/index.js` (`import` + entrada no mapa `PECAS`);
2. rode o build: `biblioteca/CATALOGO.md` é regenerado com o contrato novo;
3. use na montagem como qualquer peça.

O `css` devolvido vale só para a cena onde a peça foi montada — o compilador recolhe e injeta no `<style>` daquela composição.

## 8. Erros que o build já pega

| Código | O que aconteceu |
| --- | --- |
| `ASSET_INEXISTENTE` | caminho de imagem/áudio errado em alguma peça |
| `SFX_INEXISTENTE` | `sfx` aponta para WAV que não existe |
| `SFX_AUSENTE` (aviso) | marca quer som e o WAV não está no pacote |
| `ANCORA_NAO_RESOLVIDA` | `at` por palavra sem transcrição ou com formato inválido |
| `FALA_INEXISTENTE` / `FALA_INVALIDA` | `fala.json` com caminho errado ou JSON quebrado |
| `TEMPO_FORA_DA_CENA` | `at` fora da janela da cena (`0..dur`) |
| `CONFLITO_CSS_GSAP_TRANSFORM` | `custom`: `transform` inline e GSAP no mesmo elemento |
| `CAUDA_LONGA` (aviso) | a cena termina e fica muito tempo sem entrada nova |
| `COMECO_VAZIO` / `ENTRADA_TARDIA` (aviso) | a cena demora a começar, ou uma peça entra colada no corte |
| `ESTOURO_HORIZONTAL` / `SOBREPOSICAO_TEXTO` (aviso) | texto passando da margem, ou duas peças que podem colidir |

Texto pequeno **não** é erro do build: quem cobra o piso de 28 px é o `check` (`text_below_floor`, [`render.md`](render.md) §3).

O build só grava quando não há erro. `--forcar` existe para depuração, não para entrega.

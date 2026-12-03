# Visual — cor, tipo, espaço e movimento

O sistema visual vive em `assets/film.css`. Peça, transição, overlay e motor leem os mesmos tokens: trocar um valor muda o filme inteiro, sem tocar em cena.

## 1. A regra da cor

Fundo profundo sempre. Três papéis, nesta ordem:

1. **quem aponta** — o ciano (`--cyan`): foco, dado, brilho, o que o olho deve seguir;
2. **quem sustenta** — o gelo (`--ink`) e o azul (`--panel`): texto e superfície;
3. **o que significa** — verde, amarelo, vermelho (`--lime`, `--amber`, `--red`): positivo, alerta, erro. **Nunca como decoração.**

A paleta é fechada: se a cor não está em `:root`, ela não entra no vídeo. Trocar a identidade é trocar o bloco `:root` ([`identidade.md`](identidade.md) §5).

## 2. Tipografia

| Papel | Família | Token | Uso |
| --- | --- | --- | --- |
| Título | Montserrat 600–900, caixa alta | `--display` | a frase grande da cena |
| Texto | Nunito 400–800 | `--body` | corpo, lead, legenda |
| Ferramenta | JetBrains Mono | `--mono` | código, comando, contador, rótulo técnico |

- **Piso de leitura: 28 px** no quadro de 1080. Abaixo disso o `check` avisa (`text_below_floor`) e o texto deixa de ser legível no celular. Rótulo de textura (não de leitura) pode ser menor — mas é exceção, não regra.
- Título quebra com `linhas: []`. `\n` dentro de `texto` não funciona.
- Uma linha de título por ideia: três linhas de título é uma cena falando sozinha.

## 3. Forma

O canto arredondado é assinatura: `--r-sm` 14 px (chip e selo), `--r-md` 22 px (cartão), `--r-lg` 28 px (painel grande). Sombra e brilho existem para dar profundidade a um fundo chapado — não para decorar.

## 4. Espaço — as margens que o layout respeita

| Formato | Quadro | Esquerda | Direita | Topo | Base |
| --- | --- | --- | --- | --- | --- |
| 16:9 | 1920×1080 | 140 | 60 | 100 | 90 |
| 9:16 | 1080×1920 | 88 | 88 | 180 | 380 |

Esses são os números da **área segura** — o que o `check` cobra. A peça de texto que não recebe `x` nasce na margem esquerda; a altura (`y`) você sempre declara, porque só você sabe o que vem acima. No **9:16**, a base de 380 px existe porque o player e a legenda cobrem o rodapé: texto ali é texto que ninguém lê.

A pilha do 9:16 é um pouco mais conservadora que a área segura (108 px de margem lateral, 292 px de topo e 420 px de base). Use os números dela como piso: se o `check` reclamar, o conteúdo ainda estava fora.

O `check` cobra o que o HyperFrames conhece:

- em filme **9:16** ele injeta `--safe-zone shorts` e `--caption-zone` sozinho — topo, direita, base e a faixa da legenda passam a ser erro;
- em **16:9** ele confere a área segura padrão.

Não passe essas flags à mão: o wrapper já faz. Se o aviso aparecer, **mova o conteúdo** — não diminua a fonte abaixo de 28 px.

### Pilha (o jeito do 9:16)

```js
valores: {
  layout: "pilha",
  pilha: { gap: 30 },          // x/y/w opcionais; o padrão já respeita as margens
  pecas: [/* entram na ordem, uma embaixo da outra */],
}
```

Peça com `x`/`y` explícito sai da pilha e vai para o quadro — é assim que o fundo e a `figura` ficam absolutos.

## 5. Frame 0 é a thumbnail do player

O primeiro frame do filme é a capa que o YouTube mostra antes do play. Por isso **toda cena 1 precisa de algo visível com `at: null`**: a tag, o título ou o fundo. Peça que só entra em 0,4 s deixa o frame 0 vazio e o `check` avisa `first_frame_empty`.

## 6. Movimento

Gestos prontos (`anim`): `rise`, `riseSlow`, `fade`, `pop`, `slam`, `slideL`, `slideR`, `drop`, `draw`, `growX`, `growY`, `scanIn`, `blurIn`, `glitchIn`, e os gestos de texto (`chars`, `charsSlam`, `words`).

- Movimento serve à leitura: entra para o olho encontrar, não para preencher tempo.
- Nada fica parado mais de 3 s sem mudança visível (`dead_stretch`).
- Texto com tempo de leitura curto demais vira aviso (`line_unread`): segure a linha — regra prática: 0,5 s + 0,3 s por palavra.

## 7. Antes de aprovar

- [ ] paleta só com tokens (`var(--…)`), nenhuma cor literal na cena;
- [ ] texto de leitura com 28 px ou mais;
- [ ] nada na base do 9:16;
- [ ] frame 0 com algo visível;
- [ ] snapshot aberto: contraste, corte e alinhamento conferidos no olho.

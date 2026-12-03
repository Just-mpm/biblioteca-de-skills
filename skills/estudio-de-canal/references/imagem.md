# Arte — gerar, recortar, pesar

O estilo do canal é decidido **na geração da imagem**, não no CSS. Uma arte com gradiente, textura fotográfica ou fundo chapado não tem conserto depois: ou volta para o gerador, ou sai do pacote.

> Preencha o bloco de estilo com o traço do **seu** canal ([`identidade.md`](identidade.md) §5 e §6). O resto é método.

## 1. O que é imagem e o que é SVG

> **Se o desenho poderia ser recortado e colado num storyboard, é imagem (PNG).
> Se precisa se mover, medir ou apontar, é SVG.**

| É imagem | É SVG |
| --- | --- |
| objeto (porta, fone, xícara, calendário) | raio, seta, sublinhado, conexão, rabisco |
| pessoa (pose do personagem, retrato, silhueta) | círculo pontilhado, eixos, barra, gráfico |
| cenário (corredor, quarto, rua, mesa posta) | ondas de som, arco, faísca, marca-texto |
| papel com forma (folha rasgada, bilhete, foto) | marca no chão, halo, poça de luz |

**Imagem não anima.** Nada de girar, esticar ou deformar o PNG: se o beat é movimento, o movimento é desenhado por cima (peça `custom`, ou uma peça nova com SVG preso à timeline).

## 2. O prompt que acerta o traço

Peça o desenho **já no estilo**. Nunca "realista para depois estilizar" — o estilo não sobrevive à segunda passada.

```
Ilustração para vídeo educativo, no estilo do canal.
Traço ⟨preto firme e contínuo, espessura constante, contorno fechado⟩.
Preenchimento em ⟨cores chapadas, no máximo uma segunda cor de sombra com borda definida⟩.
Sem gradiente, sem textura fotográfica, sem sombra desfocada, sem 3D.
Fundo transparente.
Sem letras, sem números, sem marca d'água, sem o elemento que vai se mover.
[o objeto, a pose, a expressão]
```

O que nunca pode faltar:

- **fundo transparente** — fundo chapado obriga recorte e deixa sujeira na borda;
- **sem letra nem número** — texto é tipografia do sistema, não desenho;
- **sem o que vai animar** — peça "o ventilador sem as hélices" e desenhe as hélices em SVG;
- **a paleta do canal em hexadecimal** — pegue os valores de `:root` em `assets/film.css` e cole no prompt. "Azul" não é instrução.

Para pose do personagem, **anexe a folha de referência** (`assets/personagem/folha-de-personagem.png`) e descreva a ação, o enquadramento e a expressão. Descreva também o que ele **não** está fazendo: gerador de imagem adora acrescentar objeto de fundo.

## 3. Preparar o arquivo

```bash
py -3 ferramentas/imagem.py assets/desenhos/pilha-de-livros.png
py -3 ferramentas/imagem.py assets/personagem/pose-nova.png --lado 1200
py -3 ferramentas/imagem.py assets/desenhos/*.png --seco    # só mostra o que faria
```

O script recorta a margem transparente, limita o lado maior e **quantiza para 256 cores**. A quantização não é capricho: uma pose de 580 KB vira ~66 KB sem diferença visível, e é isso que permite o pacote caber em 100 MB.

| Arte | Lado maior |
| --- | --- |
| Desenho de peça, ícone, objeto | **900 px** |
| Pose do personagem | **1200 px** (aparece com até ~820 px de altura no filme) |
| Cenário de fundo | **1920 px** de largura, também quantizado |

Nunca suba PNG de 4 MB. Se a arte não passou pelo script, ela ainda não está pronta.

## 4. Usar a arte

`assets/desenhos/` já vem com dois desenhos de exemplo — `icone-caderno.png` (usado na cena 2 do exemplo longo) e `multidao.png` (sem uso, é acervo para você aproveitar ou apagar). São arte do kit, não do seu canal: troque ou remova quando a identidade estiver definida.

**Como objeto de cena** — é a peça `imagem`:

```js
{ tipo: "imagem", src: "assets/desenhos/pilha-de-livros.png", w: 420, raio: 18, at: 1.2 }
```

**Como ícone** — o PNG entra como **máscara**, então continua aceitando `cor`:

```css
background: currentColor;
mask-image: url(assets/desenhos/orelha.png);
mask-size: contain; mask-repeat: no-repeat; mask-position: center;
```

O pacote não traz mapa de ícones em PNG: os ícones da peça `icone` são paths de `biblioteca/markup.js`. Para usar um desenho seu como ícone, aplique a máscara acima numa peça nova (ou estenda `icone.js`) — assim ele aceita `cor` como os outros.

**Com SVG por cima** — alinhe por **fração medida**, não no olho:

```bash
py -3 -c "from PIL import Image; im=Image.open('assets/desenhos/ventilador.png'); print(im.size)"
```

Anote a fração do centro do aro (`0.502, 0.432`) e o raio (`0.379`) no comentário da peça. Chutar é o que faz o SVG descolar do desenho quando o render muda de tamanho.

## 5. Conferir antes do filme

Um `check` limpo não diz que a arte está certa. Builde e olhe:

```bash
node build/build.js montagem/<slug>.js
node build/hf.js snapshot --at 2,8 --no-end --keep
```

Abra o PNG do snapshot. Os defeitos que aparecem na hora:

- fundo branco ou halo em volta do desenho (não era transparente);
- traço fino demais ao lado do texto;
- cor fora da paleta;
- personagem maior que o texto, competindo com o título;
- objeto cortado pela margem.

## 6. Quando o gerador não entrega o que você pediu

1. **Traço grosso/fino demais** — repita o prompt citando espessura e contorno; não "conserte" no CSS.
2. **Fundo que não sai transparente** — gere de novo. Este pacote **não** remove fundo: recortar no olho sempre deixa borda.
3. **Personagem diferente da folha** — anexe a folha e diga "o mesmo personagem da referência".
4. **Sobra objeto de fundo** — diga o que não entra, um por um ("sem mesa, sem janela, sem texto").
5. **Nada resolve** — escreva "pendente" no `youtube.md` e siga com a peça `icone` ou o quadro de espera da `figura`. Melhor um vídeo honesto que uma arte fora do padrão.

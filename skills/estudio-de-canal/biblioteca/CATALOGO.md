# Catálogo da biblioteca

Gerado por `build/compilar.js` a cada build. Não edite à mão.

## Cenas

| Bloco | Quando usar | Duração | Obrigatórios | Opcionais | Não faz |
| --- | --- | --- | --- | --- | --- |
| `livre` | a cena: peças soltas sobre o fundo escuro, na posição que o autor escolher | 2,4–15 s | pecas | moldura | HTML solto, peça que não existe, peça de texto sem x/y |
| `canvas` | palco 2.5D / Infinite Canvas: layouts automáticos, conectores SVG com partículas, holofote de foco, minimapa HUD e câmera 3D com macros (mergulho, sobrevoo, revelacao, orbita) | 5–180 s (cena mista ou vídeo inteiro em plano-sequência) | estacoes | layout, camera, conectores, props, fundo, perspectiva, drift, dof, focoDestaque, pulso, minimapa, motionBlur, moldura | estação sem id, alvo de câmera inexistente, texto para leitura sem pouso da câmera |
| `custom` | composição sob medida em HTML/CSS/GSAP (ou Canvas/WebGL) acoplada à timeline oficial do filme | 2–180 s | — | src, html, css, script, transparent, herdarEstilos, dados | misturar src e html juntos; depender de requestAnimationFrame fora da timeline GSAP |

## Transições

| Nome | Efeito | Duração |
| --- | --- | --- |
| `scan` | varredura: uma linha de luz desce e um véu escuro cobre o corte | 0.5–0.7 s |
| `circulo` | pulso de luz cresce do centro, cobre o corte e dissolve | 0.45–0.6 s |
| `tinta` | faixa de cor chapada atravessa a tela cobrindo o corte, com fio de luz na frente | 0.45–0.6 s |

## Overlays

| Nome | Efeito | Duração |
| --- | --- | --- |
| `barra-progresso` | orientar em vídeo longo: onde estamos dentro do bloco | 2–3 s (entra no começo da cena) |
| `marca` | logomarca discreta no canto, para identificar o canal sem competir com a cena | o vídeo inteiro (ou o trecho escolhido) |

## Peças (o desenho)

| Peça | Quando usar | Aceita | Não faz |
| --- | --- | --- | --- |
| `figura` | o personagem do canal recortado, em qualquer ponto do quadro | pose, lado, x, y, altura, largura, bottom, pad, at, anim | pose que não existe (o build falha e lista as válidas) |
| `texto` | texto de apoio em quatro tons: body (corpo), lead (frase de destaque), mono (código/rótulo) e small (legenda) | texto, tom, tamanho, cor, destaques, anim, at, x, y, w, lineHeight, maiusculas, alinhamento | texto de mais de 3 linhas no tom lead; para isso use cartao |
| `titulo` | a frase grande (display): título de cena, palavra-chave, conclusão | texto (frase de uma linha), linhas (um item por linha — é assim que se quebra), tamanho, cor, caixa, glow, marcar, marcaNa, destaques, anim, at, x, y, w, contorno | parágrafo longo; título é para 2–6 palavras. Deixar a frase quebrar sozinha dentro de `w` — a altura do bloco vira imprevisível. Quebre com `linhas: []` (um item por linha): cada linha é um bloco fechado e o build sabe a altura exata. `\n` dentro de `texto` é erro. |
| `tag` | rótulo pequeno em mono, com ponto de luz: contexto, categoria, 'parte 1', 'teste real' | texto, tamanho, cor, ponto, espacamento, x, y, at, anim | frase inteira; a tag é etiqueta, não argumento |
| `nota` | régua de luz curta + legenda pequena (rodapé de cena, fonte, assinatura) | texto, cor, larguraRegua, espessura, gap, x, y, at, anim | duas linhas de texto; a nota é uma linha |
| `grupo` | empilha peças na vertical, com espaço entre elas | pecas, x, y, w, gap, alinhar, at, anim | grupo com posição própria dentro de outro grupo (use o fluxo) |
| `linha` | coloca peças lado a lado numa faixa (ícone + texto, chip + texto, botões) | pecas, x, y, w, gap, alinhar, justificar, at, anim | quebrar linha sozinha; se não couber, diminua o conteúdo ou use grupo |
| `cartao` | card azul arredondado que segura outras peças (ou HTML pronto); com `hud` ganha cantos de interface | pecas|html, tom (azul|destaque|escuro|vazio), hud, rotulo, x, y, w, h, pad, layout, gap, alinhar, justificar, borda, raio, sombra, at, anim | cartão dentro de cartão; use grupo dentro do cartão. Com `h` fixo o conteúdo já centraliza no eixo vertical — só passe `justificar` para mudar isso |
| `chip` | pílula curta: estado, categoria, versão, atalho, nome de ferramenta | texto, estilo (cyan|solid|dashed|violet|amber), tamanho, icone, x, y, at, anim | frase com mais de 4 palavras; para argumento use texto |
| `selo` | carimbo torto de luz: 'testado', 'beta', 'grátis', 'em 2026' | texto, cor, tamanho, rot, x, y, at, anim | frase longa; o selo é uma ou duas palavras |
| `icone` | glifo de interface (spark, brain, chip, bot, chat, search, code…) em traço de luz | nome, tamanho, cor, fundo, raio, x, y, at, anim | desenho de cena; objeto e personagem são imagem gerada |
| `imagem` | imagem solta no quadro: logomarca, captura de tela, arte de outro vídeo | src, w, h, raio, borda, sombra, ajustar, x, y, at, anim | objeto do canal desenhado à mão (isso é peça própria com PNG em assets/desenhos) |
| `regua` | linha de luz que cresce: separador, sublinhado de bloco, eixo | largura, espessura, cor, degradê (true), x, y, at, anim, dur | desenhar caixa; para moldura use cartao |
| `fundo` | o mundo atrás da cena: ondas da marca, grade, aurora, globo pontilhado, circuito ou scanlines | qual (ondas|grade|aurora|globo|circuito|scan|vazio), opacidade, x, y, d, at | duas variantes na mesma cena; o fundo é um só e a cena se desenha por cima |
| `marcador` | traço à mão em volta de algo que já está na tela: círculo, retângulo arredondado ou seta | forma (circulo|caixa|seta), caixa {left,top,width,height}, cor, grossura, rot, fatias, at, dur | marcar sem saber a caixa do alvo — meça a peça e passe os números |
| `numero` | número grande que conta de 0 até o valor, com sufixo e rótulo | valor, sufixo, rotulo, tamanho, cor, contagem, pulsar, x, y, at | dois números na mesma peça; número sem unidade quando a unidade importa |
| `passos` | sequência numerada em cartões ligados por uma linha: passo 1, 2, 3 | passos [{titulo, texto}], ativo, w, gap, x, y, at, anim | mais de 5 passos numa faixa; a partir daí use lista vertical (grupo) |
| `checklist` | lista de conferência: cada item ganha o traço do check em ordem | itens [{texto, ok, nota}], titulo, contador, w, x, y, at, anim | mais de 6 itens; para etapas numeradas use passos |
| `fim` | cartão final: avatar do canal, nome, slot 16:9 do próximo vídeo e botão de inscrever | titulo, sub, avatar, promessa, rec {rotulo, nota}, inscrever, janela, t {avatar, nome, sub, promessa, slot, play, botao, onda1, onda2, onda3, pulso1, pulso2}, x, y, at, anim | mais de um slot de recomendação; texto corrido; concorrer com a última frase da narração |

## Poses do personagem (assets/personagem)

| Pose | O que a imagem mostra | Enquadramento | Sugerida para |
| --- | --- | --- | --- |
| `apresentando` | de pé, braço estendido para o lado com a palma aberta e sorriso amigável — apresentando algo | inteiro | abertura · apresentar o tema · apresentar uma ferramenta |
| `explicando` | de pé, indicador erguido na altura do peito, sobrancelha firme — explicando um ponto | inteiro | definição · conceito · 'preste atenção nisso' |
| `pensativo` | de pé, mão no queixo, olhar para cima e de lado — dúvida ou reflexão | inteiro | pergunta · dúvida comum · 'será que funciona?' |
| `apontando` | de pé, braço estendido apontando para o lado, expressão de quem mostra algo | inteiro | apontar para um painel · para um dado ao lado dele |
| `surpreso` | de pé, os dois braços abertos na altura do peito com as palmas para cima, olhos arregalados — espanto | inteiro | reviravolta · 'como assim?' · número que não fecha |
| `concluindo` | de pé, as duas mãos abertas na altura da cintura, sorriso satisfeito — resumindo | inteiro | fechamento · resumo · convite |

Transição entra na montagem como `{ nome, em, dur }` e ocupa uma faixa própria,
por cima do corte. Ela nunca substitui o corte: cobre 0,4–0,7 s dele.

Overlay entra como `{ nome, em, dur, valores }` e ocupa a faixa mais alta.

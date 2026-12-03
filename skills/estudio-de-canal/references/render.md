# Render — do HTML ao MP4

## 1. A ordem que não se pula

```bash
node build/build.js montagem/<slug>.js                 # 1. dados → HTML
node build/hf.js check                                 # 2. conferência no navegador
node build/hf.js snapshot --at 5.5,19 --no-end --keep  # 3. olho humano
mkdir -p entregas/<slug>
node build/hf.js render --quality delivery -o entregas/<slug>/<slug>.mp4
```

**Sempre builde antes do `check`.** O `check` valida o `index.html` que estiver na raiz — e a raiz do pacote **não vem buildada de propósito**. Se o build falhou e você for direto para o `check`, ele reprova (ou aprova) um arquivo que não é o seu vídeo.

O `build` gera `index.html`, `compositions/` e `assets/lib/kit-motor.js`. São **artefatos**: podem ser apagados, são refeitos no próximo build. Nunca edite à mão — e nunca os entregue junto com o vídeo.

## 2. Build

```bash
node build/build.js montagem/<slug>.js
```

Saída esperada (exemplo, sem áudio):

```
[kit-video] Meu vídeo · 16:9 (1920×1080) · 32.00s · 7 composições
✓ Build concluído em <raiz do pacote> [composição local]
```

O build **bloqueia** quando:

| Erro | O que significa |
| --- | --- |
| `peça "x" não existe` | o `tipo` não está registrado; a mensagem lista os válidos |
| `pose "x" não existe` | a pose não está em `biblioteca/personagem.js`; a mensagem lista as válidas |
| `ícone inexistente` | o `nome` não está em `biblioteca/markup.js` |
| `tipo de cena inválido` | o `bloco` não é `livre`, `canvas` ou `custom` |
| `ANCORA_NAO_RESOLVIDA` | `at` por palavra sem `fala` carregada, ou formato inválido |
| `FALA_INEXISTENTE` / `FALA_INVALIDA` | `fala.json` com caminho errado ou JSON quebrado |
| `ASSET_INEXISTENTE` | imagem que não existe no caminho informado |
| `SFX_INEXISTENTE` | você declarou `sfx` apontando para WAV que não existe |
| `TEMPO_FORA_DA_CENA` | `at` ou `data-at` fora da janela da cena (`0..dur`): a peça nunca apareceria |
| `CONFLITO_CSS_GSAP_TRANSFORM` | no bloco `custom`, o mesmo elemento tem `transform` inline e animação GSAP — use `data-rot` ou um wrapper |

A mensagem sempre lista a alternativa válida. Leia a lista — não tente adivinhar o nome.

Avisos que **não** bloqueiam:

| Aviso | O que fazer |
| --- | --- |
| `SFX_AUSENTE` | marca quer som e o WAV não está em `assets/sfx/`. Esperado neste pacote; some sozinho quando o arquivo existe |
| `CAUDA_LONGA` | a cena fica muito tempo sem entrada nova: acrescente uma peça ou encurte a cena |
| `COMECO_VAZIO` | mais de 1 s entre a primeira e a segunda entrada: o começo da cena fica parado |
| `ENTRADA_TARDIA` | uma peça entra a menos de 1 s do corte: não dá tempo de ler |
| `ESTOURO_HORIZONTAL` | o texto passa do limite útil à direita: encurte ou quebre com `linhas` |
| `SOBREPOSICAO_TEXTO` | duas peças de texto podem colidir: reposicione uma delas |
| `PROP_OVERLAY_IGNORADA` | você passou em `valores` uma prop que o overlay não aceita: a mensagem lista as aceitas |
| `[figura] pose "x" sem arte` | quadro tracejado no lugar do personagem: gere o PNG ([`personagem.md`](personagem.md)) |

`--forcar` existe **só** para depuração: o filme sai incompleto.

`--json` imprime o resultado em JSON (`ok`, `slug`, `duracao`, `composicoes`, `erros`, `avisos`) — útil quando outra ferramenta lê a saída.

## 3. Check

```bash
node build/hf.js check
```

Roda o linter do HyperFrames contra o `index.html`. Interpretação:

- **erro** → bloqueio. Corrija antes de seguir.
- **aviso** → julgue:
  - `film_silent` — esperado no exemplo sem áudio; num vídeo real significa que falta trilha ou narração;
  - `text_below_floor` — texto de leitura abaixo de 28 px: aumente a fonte ou reduza o texto;
  - `line_unread` — a linha sai antes de dar tempo de ler: segure ~0,5 s + 0,3 s por palavra;
  - `dead_stretch` — mais de 3 s sem mudança visível;
  - `first_frame_empty` — o frame 0 não tem nada visível;
  - contraste — cor de texto fraca sobre o fundo.
- **info** → não age.

Em filme **9:16** o wrapper injeta `--safe-zone shorts` e `--caption-zone` sozinho: topo, direita, base e a faixa da legenda passam a ser cobrados. Não passe flag nenhuma à mão, e não reaproveite as margens do 16:9 — a área útil do Short é outra ([`visual.md`](visual.md) §4).

## 4. Snapshot — o teste que o linter não faz

```bash
node build/hf.js snapshot --at 2,5.5,19 --no-end --keep
```

As imagens caem em `.hyperframes/artifacts/snapshots/<id>/`. Abra e procure, em cada uma:

1. **primeiro frame** — nada pode já estar no estado final (é a thumbnail do player);
2. **meio de cada movimento** — nada congelado, nada desalinhado;
3. **fim** — a última cena cabe sem cortar texto;
4. **área segura** — nada encostando na borda ou na faixa da legenda.

Um `check` limpo com a cena errada continua sendo a cena errada.

## 5. Render

```bash
mkdir -p entregas/<slug>
node build/hf.js render --quality delivery -o entregas/<slug>/<slug>.mp4
```

- `--quality delivery` é o padrão de entrega; `draft` serve para olhar rápido.
- O render usa o Chromium do ambiente. Se ele não estiver nos caminhos comuns: `export CHROME_PATH=/usr/bin/chromium` (Windows: defina a variável com o caminho do `chrome.exe`).
- Render é a parte lenta. Não rode dois renders na mesma pasta.
- O nome do arquivo deve ser o `slug` da montagem: `entregas/<slug>/<slug>.mp4`.

## 6. Áudio

O pacote **não carrega áudio** — o formato de skill não aceita `.wav`. Narração, trilha e efeitos entram pela tarefa, na pasta do projeto:

```js
audio: [
  { id: "vo-01", src: "assets/audio/01-gancho.wav", start: 0, vol: 1.2, lane: 2 },
  { id: "mus", src: "assets/audio/trilha-<slug>.wav", start: 0, vol: 0.17, lane: 3 },
],
sfx: [{ src: "assets/sfx/whoosh.wav", start: 6.9, vol: 0.16 }],
```

- O `start` da segunda narração é o `off` impresso pelo `palavras.py` — ele já soma a pausa entre blocos. **Não** calcule pela duração do arquivo.
- Trilha a **0,15–0,20** de volume: acima disso compete com a voz.
- Efeito a **0,12–0,18**, e só em ação visível.
- Silêncio é escolha válida — mas precisa ser escolha declarada, não esquecimento.
- A duração de cada clipe é medida com `ffprobe`. Sem ffmpeg instalado o build **avisa** no console e assume 1,5 s — se aparecer esse aviso, instale o ffmpeg ou informe `dur` no clipe.
- WAV mono 48 kHz. TTS que entrega MP3 vira WAV antes:

```bash
ffmpeg -i entrada.mp3 -ar 48000 -ac 1 assets/audio/01-gancho.wav
```

## 7. Entrega

Renderize **direto em `entregas/<slug>/`**. É essa pasta que se entrega, com o MP4, a capa e o `youtube.md`. Molde em [`modelos/modelo.md`](modelos/modelo.md), regras em [`embalagem.md`](embalagem.md).

Antes de dizer que acabou: `build` sem erro, `check` com 0 erros, snapshots conferidos, MP4 no lugar, `youtube.md` com caminhos reais e os artefatos de build fora da pasta de entrega. O [`CHECKLIST.md`](../CHECKLIST.md) na raiz é a versão curta disso.

---
name: estudio-de-canal
description: Estúdio-guia para criar vídeos narrados no YouTube com HyperFrames — longos (16:9) e Shorts (9:16) — a partir de um canal ainda sem identidade. Traz o questionário de preenchimento, o manual visual e editorial, a arte de referência e um motor enxuto de montagem, checagem e render. Use para definir o canal, escrever roteiro, montar cenas, animar, embalar (título, capa, descrição) e entregar o vídeo.
---

# Estúdio de canal — guia

Este pacote é um **estúdio de canal de YouTube** em forma de manual: a estrutura de produção (motor, peças, ferramentas) vem pronta; a identidade — nome, tema, público, cor, personagem, marca — é o que **você preenche primeiro**.

O que muda por vídeo é **um arquivo**: `montagem/<slug>.js`. O resto é referência.

Rode todo comando a partir da raiz do pacote, com caminhos em `/`. Os exemplos são POSIX: no Windows, use WSL ou Git Bash, ou troque `mkdir -p` pela criação da pasta.

> **Antes de qualquer vídeo**, faça a Etapa 1 ([`references/identidade.md`](references/identidade.md)). Sem canal definido, todo o resto vira vídeo genérico.

## 0. Dependências

| Precisa de | Versão | Para quê |
| --- | --- | --- |
| Node | **22+** | build, ferramentas e o CLI HyperFrames 0.9.104 |
| Python | 3.10+ | `ferramentas/palavras.py`, tratamento de imagem |
| ffmpeg | qualquer recente | áudio, render, medição de SFX |
| Chromium ou Chrome | qualquer recente | `check`, `snapshot`, `render` |
| Pillow (Python) | atual | `ferramentas/imagem.py` — recortar e quantizar arte |

O ambiente tem internet: instale o que faltar, fixando a versão do HyperFrames.

```bash
node -v && python3 -V && ffmpeg -version | head -1
which chromium || which chromium-browser || which google-chrome
npx --yes hyperframes@0.9.104 --version        # baixa e fixa o CLI
pip install --quiet pillow                     # só se for tratar imagem
export CHROME_PATH=/usr/bin/chromium           # se o binário não estiver no caminho comum
```

GSAP já vem em `assets/lib/gsap.min.js`; não instale. **O pacote não depende de rede em tempo de execução** — instalação é passo seu, antes de montar.

## 1. Definir o canal (uma vez)

[`references/identidade.md`](references/identidade.md) guia o preenchimento em ordem: nome e promessa, público, pilares, tom, visual, personagem, marca.

Ao terminar, o pacote tem:

- `assets/film.css` com a **sua** paleta (todos os tokens em `:root`);
- `assets/logomarca.png` com a **sua** marca (512 px, fundo transparente);
- `biblioteca/personagem.js` com as fichas das **suas** poses — e os PNGs em `assets/personagem/`;
- `references/editorial.md` e `references/visual.md` atualizados com o tom e o traço do canal.

Nada disso é opcional: peça, cena e embalagem leem esses quatro pontos.

## 2. Fechar a embalagem antes do roteiro

1. Crie **três pares capa × título** (no Short, a capa pergunta e o título entrega o atrito; no vídeo longo, três conceitos de título + thumbnail).
2. Escolha um par. Ele decide o gancho da primeira cena.
3. O roteiro sai do par escolhido, não o contrário.

Regras em [`references/editorial.md`](references/editorial.md) §5 e §6.

## 3. Narração e tempo

1. Escreva o roteiro em blocos curtos (um por cena ou por ideia).
2. Crie as pastas de trabalho — elas não viajam no pacote porque pasta vazia não sobe:

   ```bash
   mkdir -p assets/audio assets/personagem work/transcricoes/<slug> entregas/<slug>
   ```

3. Gere a narração com a voz do ambiente, em WAV mono 48 kHz, um arquivo por bloco, em `assets/audio/`.
   Se o TTS entregar MP3: `ffmpeg -i entrada.mp3 -ar 48000 -ac 1 assets/audio/01-gancho.wav`
4. Transcreva com marcação por palavra:
   `npx --yes hyperframes@0.9.104 transcribe assets/audio/01-gancho.wav --json --model small --language pt`
   A saída cai **na pasta do WAV**. Mova para `work/transcricoes/<slug>/` com o mesmo prefixo (`01-gancho.transcript.json`).
5. Monte o `fala.json`:
   `py -3 ferramentas/palavras.py work/transcricoes/<slug> assets/audio montagem/fala.json`
   Ela imprime cada bloco com o `off` (o atraso acumulado). Esse número é o `start` do WAV em `audio`. A limpeza das transcrições é automática: `limpar-transcricao.py` já está embutido nela — só rode aquele script à mão quando quiser conferir um arquivo isolado.

```js
audio: [
  { id: "vo-01", src: "assets/audio/01-gancho.wav", start: 0 },
  { id: "vo-02", src: "assets/audio/02-virada.wav", start: 12.40 }, // off impresso
],
fala: [{ json: "montagem/fala.json", em: 0 }],
```

## 4. Escrever a montagem

Copie `montagem/exemplo.js` (16:9) ou `montagem/exemplo-short.js` (9:16) para `montagem/<slug>.js` e troque o conteúdo. A anatomia está em [`references/tecnica.md`](references/tecnica.md).

Regras que evitam retrabalho:

- `at: "palavra"` ancora na fala; `at: 4.2` é tempo absoluto dentro da cena. Prefira a palavra.
- Título com duas linhas se declara com `linhas: ["primeira", "segunda"]`. `\n` dentro de `texto` não funciona.
- Uma ideia por cena. Se a cena precisa de três explicações, são três cenas.
- No 9:16 use `layout: "pilha"` e deixe a coluna se posicionar; não posicione no olho.
- Sem áudio no exemplo é normal; no vídeo real, `audio` + `fala` (e `sfx`, se houver) são obrigatórios.

## 5. Build, conferência, render

```bash
node motor/build.js montagem/<slug>.js
node motor/hf.js check                       # no vertical injeta --safe-zone shorts + --caption-zone
node motor/hf.js snapshot --at 5.5,19 --no-end --keep
mkdir -p entregas/<slug>
node motor/hf.js render --quality delivery -o entregas/<slug>/<slug>.mp4
```

- `build` gera `index.html`, `compositions/` e `assets/lib/kit-motor.js` — **artefatos**, nunca vão na entrega. Sempre builde antes do `check`: ele valida o `index.html` da raiz, e o pacote não vem buildado.
- `check` com erro é bloqueio. Com aviso, julgue: `film_silent` é esperado nos exemplos (não têm áudio) e `SFX_AUSENTE` aparece quando um título usa `marcar`, porque o pacote não carrega WAV.
- `snapshot` olha os momentos de virada. Não aprove no escuro.

## 6. Arte nova

Quando falta um objeto, uma pose, um cenário ou a marca: gere a imagem e trate com [`references/imagem.md`](references/imagem.md).

- Desenho novo entra em `assets/desenhos/` e é usado pela peça `imagem` (ou por uma peça nova).
- Pose nova: PNG em `assets/personagem/<nome>.png`, recorte com `py -3 ferramentas/normalizar-poses.py`, ficha em `biblioteca/personagem.js`. Escolha pela ficha (`ve`), não pelo nome.
- Peça nova: `biblioteca/pecas/<nome>.js` com `contrato` e `montar`, registrada em `biblioteca/pecas/index.js`. O build regenera `biblioteca/CATALOGO.md`.

## 7. Entrega

`entregas/<slug>/` com MP4, capa, roteiro (quando houver) e `youtube.md`. Moldes em [`references/modelos/`](references/modelos/modelo.md); regras em [`references/embalagem.md`](references/embalagem.md).

**Pronto quando:**

- `build` conclui e `check` termina com 0 erros;
- snapshots dos momentos de virada conferidos;
- MP4 em `entregas/<slug>/`;
- `youtube.md` com título, descrição, capítulos (só no longo) e caminhos reais;
- peças e poses novas registradas, com o catálogo regenerado.

## 8. Mapa do pacote

| Caminho | O que é |
| --- | --- |
| `SKILL.md` | este manual |
| `CHECKLIST.md` | fumaça, checklist por vídeo e tabela sintoma → onde olhar |
| `references/identidade.md` | **o preenchimento do canal** (comece aqui) |
| `references/` | editorial, visual, personagem, tecnica, imagem, render, embalagem, ambiente |
| `references/modelos/` | molde do `youtube.md` (longo e Short) |
| `montagem/` | o vídeo (um `.js` por vídeo) + `exemplo.js` (16:9) + `exemplo-short.js` (9:16) |
| `biblioteca/cenas/` | `livre`, `canvas`, `custom` |
| `biblioteca/pecas/` | 19 peças (o `CATALOGO.md` lista o contrato de cada) |
| `biblioteca/transicoes/` · `overlays/` | 3 transições e 2 overlays |
| `biblioteca/personagem.js` | fichário das poses (vem como sugestão; as suas entram aqui) |
| `assets/` | `film.css` (tokens), `fontes-<família>.css` (fontes embutidas), logomarca, desenhos, GSAP |
| `ferramentas/` | `palavras.py`, `imagem.py`, `normalizar-poses.py`, `capitulos.js`, `limpar-transcricao.py` |
| `entregas/` | a saída de cada vídeo |

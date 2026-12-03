# Ambiente — o que instalar, onde rodar, o que ficou de fora

## 1. O pacote é uma skill, não um repositório

Ele cabe nos limites do Gemini Apps: **até 100 arquivos**, **até 100 MB**, no máximo 10 níveis de pasta, e só estes tipos: `.md .py .sh .js .css .html .json .png .jpg .svg`. Não sobem `.mjs`, `.woff2` solto, áudio, vídeo nem `.zip`.

Três consequências que você vai notar:

- **Todo o código é `.js`.** O `package.json` declara `"type": "module"`, então ES modules funcionam normalmente. Arquivo novo: crie `.js`.
- **As fontes estão em `assets/fontes-<família>.css`** (um arquivo por família, em `data:font/woff2;base64`), ligados antes de `film.css`. Não existe `.woff2` solto, e não precisa: o `@font-face` já resolve. Arquivo por família e subset enxuto não são capricho: o upload no Gemini falha quando **a soma de todo o texto do pacote** passa de ~540 KB (medido: 540 KB salva, 565 KB não). O `unicode-range` de cada arquivo declara exatamente o que foi embutido.
- **Não há `VERSION`.** Esse nome não está na lista de tipos aceitos, e o upload recusa o pacote inteiro por causa dele. A versão fica no `package.json`.

Para instalar no Gemini (app ou `gemini.google.com`): **Menu → Personalizar → Habilidades → Criar → Fazer upload**, e escolha a pasta ou um `.zip` com o `SKILL.md` na pasta principal. O `name` do `SKILL.md` precisa ser igual ao nome da pasta (`estudio-de-canal`), em minúsculas com hífen. O Gemini lê as instruções e os arquivos de referência, mas **não executa** `node build/…`: o build, o `check` e o render rodam no seu computador. Para o pacote trabalhar de ponta a ponta, use uma ferramenta com execução (Gemini CLI, OpenCode, Claude Code) apontando para esta pasta.

## 2. Dependências

| Ferramenta | Versão | Para quê | Sem ela |
| --- | --- | --- | --- |
| **Node** | **22+** | build, ferramentas e CLI HyperFrames | não roda |
| **Python** | 3.10+ | `palavras.py` (só stdlib), `imagem.py` (Pillow), `normalizar-poses.py` | sem `fala.json` e sem tratar arte |
| **Chromium/Chrome** | recente | `check`, `snapshot`, `render` | os três falham |
| **ffmpeg** | recente | converter áudio e medir duração de SFX | MP3 não vira WAV |
| **Pillow** | atual | `ferramentas/imagem.py` | não recorta nem quantiza PNG |
| **rede** | — | baixar `hyperframes@0.9.104` e o modelo do Whisper | fixe o `node_modules` local |

O ambiente tem internet: **instale o que faltar**, fixando a versão.

```bash
node -v && python3 -V && ffmpeg -version | head -1
which chromium || which chromium-browser || which google-chrome
export CHROME_PATH=/usr/bin/chromium        # só se o binário não estiver no caminho comum
npx --yes hyperframes@0.9.104 --version     # baixa e fixa o CLI
pip install --quiet pillow                  # só se for tratar imagem
```

- `motor/hf.js` resolve o binário sozinho: usa o HyperFrames do workspace quando existe e cai para `npx --yes hyperframes@0.9.104` fora dele.
- **A versão é fixa de propósito.** Não atualize para 0.10.x sem refazer um build de exemplo e um `check`.
- GSAP já vem em `assets/lib/gsap.min.js`. Não instale.
- Em tempo de execução o pacote **não** depende de rede: instalação é passo seu, antes de montar.

## 3. Primeira execução (fumaça)

Antes de qualquer vídeo, na raiz do pacote:

```bash
node motor/build.js montagem/exemplo.js
node motor/hf.js check
node motor/build.js montagem/exemplo-short.js
node motor/hf.js check
```

Espere, no 16:9, `[kit-video] … · 16:9 (1920×1080) · 32.00s · 7 composições` e `✓ Build concluído`; no 9:16, `· 30.50s · 5 composições`. Nos dois, `check` com `0 error(s)` e o aviso `film_silent` — o exemplo não tem áudio, é esperado.

Se falhar aqui, o problema é ambiente, não a montagem.

## 4. Caminhos e sistema

- Rode tudo a partir da raiz do pacote; os caminhos da montagem são relativos a ela.
- `compositions/` é **saída do build**, não acervo: pode ser apagado e refeito. Peça reaproveitável não mora ali — peça nova vai para `biblioteca/pecas/` e cena nova para `biblioteca/cenas/`.
- Use `/` nos caminhos, inclusive no Windows (o Node aceita). Os comandos deste manual estão em POSIX: no Windows, rode dentro do WSL ou do Git Bash, ou troque `mkdir -p` pela criação da pasta.
- `ferramentas/capitulos.js` tem a lista `CHAPTERS` **vazia de propósito**: com ela vazia, o script lista as cenas do build para você escolher os cortes.
- Se o sistema for Windows, cuidado com `Set-Content -Encoding UTF8` no PowerShell 5.1: ele grava BOM e quebra arquivos lidos por Python. Grave sem BOM.

## 5. Áudio e voz

- Narração: WAV mono 48 kHz, um arquivo por bloco (`01-gancho.wav`, `02-...`), em `assets/audio/`.
- TTS que entrega MP3/Ogg: converta antes — `ffmpeg -i in.mp3 -ar 48000 -ac 1 out.wav`. O `palavras.py` abre WAV com a biblioteca `wave`; sem WAV ele usa o fim da transcrição como duração e o `off` sai errado **sem avisar**.
- Transcrição: `npx --yes hyperframes@0.9.104 transcribe assets/audio/01-gancho.wav --json --model small --language pt`. O padrão `small.en` traduz para inglês. A saída é `transcript.json` **na pasta do WAV**; mova para `work/transcricoes/<slug>/<prefixo>.transcript.json` (mesmo prefixo do WAV). A primeira execução baixa o modelo do Whisper.
- `palavras.py` empilha os blocos com **0,55 s** de pausa e imprime `(off …)`; esse `off` é o `start` do WAV.
- `assets/audio/` e `assets/sfx/` são criadas pela tarefa e **não** se entregam: o pacote é texto e imagem.
- **A voz é assinatura do canal.** Se o ambiente gera TTS, use; se a voz não for a do canal, a narração chega como arquivo. Não troque a voz no meio do caminho sem que seja decisão explícita.

## 6. Imagem

Se o ambiente tiver gerador de imagem, use para capa, thumbnail e desenho novo — no estilo do canal, fundo transparente nos desenhos ([`imagem.md`](imagem.md)). Se não tiver, use o que já está em `assets/desenhos/` e escreva **"pendente"** no `youtube.md`. Não improvise desenho por código.

## 7. O que ficou de fora, de propósito

- **Personagem pronto.** As poses são a cara do seu canal: o pacote traz o encaixe (peça `figura` + fichário) e seis fichas de sugestão, não a arte ([`personagem.md`](personagem.md)).
- **Narração, trilha e SFX.** Ocupam centenas de MB e entram pela tarefa.
- **Vídeos renderizados, `compositions/` e `index.html`.** Artefato de build não viaja: o `check` validaria o filme errado.
- **Fontes soltas (`.woff2`).** Embutidas em `assets/fontes-<família>.css`, uma família por arquivo.
- **`VERSION`.** Não é extensão aceita; a versão fica no `package.json`.
- **O acervo grande.** Você recebe 19 peças, 3 cenas, 3 transições e 2 overlays — o suficiente para montar e para aprender o padrão. O resto se escreve por vídeo ([`tecnica.md`](tecnica.md) §7).

## 8. Manter o pacote coerente

- Peça criada na tarefa: devolva o módulo, a linha nova em `biblioteca/pecas/index.js` e o `CATALOGO.md` regenerado pelo build.
- Antes de exportar, rode a fumaça do §3 e confira que os números batem com os deste arquivo.
- **Uma direção por vez.** Não edite a mesma peça em dois lugares para mesclar no olho depois.
- O `CATALOGO.md` é gerado: se você o editar à mão, o próximo build sobrescreve — e a diferença entre o que existe e o que está documentado é o que quebra a próxima pessoa.

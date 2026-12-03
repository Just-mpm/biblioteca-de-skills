# Checklist

## Fumaça (antes de qualquer vídeo)

```bash
node build/build.js montagem/exemplo.js        # [kit-video] … · 32.00s · 7 composições
node build/hf.js check                         # 0 error(s), 1 warning(s) → film_silent
node build/build.js montagem/exemplo-short.js  # [kit-video] … 9:16 … · 30.50s · 5 composições
node build/hf.js check                         # 0 error(s), 1 warning(s) → film_silent
```

O aviso `film_silent` é esperado: os exemplos não têm áudio. Em qualquer outro lugar, é falta de trilha. Short com aviso de `outside_safe_zone` ou `line_unread` é bloqueio de qualidade: reescreva a cena.

Se o build falhar aqui, o problema é ambiente — não a sua montagem.

## Uma vez por canal (identidade)

- [ ] Nome, promessa, público e pilares escritos ([`references/identidade.md`](references/identidade.md)).
- [ ] Paleta trocada em `assets/film.css` e contraste conferido no snapshot.
- [ ] `assets/logomarca.png` substituída (512 px, fundo transparente).
- [ ] Personagem: folha de referência + 6 poses geradas e recortadas.
- [ ] Fichas das poses registradas em `biblioteca/personagem.js`.
- [ ] `references/editorial.md` e `references/visual.md` com o tom e o traço do canal.

## Por vídeo

- [ ] **Embalagem fechada antes do roteiro** — três pares capa × título, um escolhido.
- [ ] Narração em WAV mono 48 kHz, um arquivo por bloco, em `assets/audio/`.
- [ ] Transcrições em `work/transcricoes/<slug>/`, com o mesmo prefixo do WAV.
- [ ] `fala.json` gerado; os `off` impressos copiados para `start` em `audio`.
- [ ] `montagem/<slug>.js` escrito a partir do `exemplo.js`.
- [ ] Frame 0 com algo visível (peça com `at: null`) — é a thumbnail do player.
- [ ] Uma ideia por cena; texto de leitura com no mínimo 28 px.
- [ ] Título quebrado com `linhas: []`; nada de `\n` em `texto`.
- [ ] No 9:16: `layout: "pilha"`, sem posição no olho.

## Antes de fechar

- [ ] `node build/build.js montagem/<slug>.js` sem erro.
- [ ] `node build/hf.js check` com **0 erros**.
- [ ] `node build/hf.js snapshot --at <momentos de virada> --no-end --keep` e as imagens abertas.
- [ ] Primeiro frame sem estado final; meio dos movimentos sem congelamento; último frame sem texto cortado.
- [ ] `mkdir -p entregas/<slug>` e `node build/hf.js render --quality delivery -o entregas/<slug>/<slug>.mp4`.
- [ ] `entregas/<slug>/` com MP4, capa e `youtube.md` com caminhos reais.
- [ ] Peça nova (se houve) registrada em `index.js` e `CATALOGO.md` regenerado pelo build.
- [ ] Artefatos limpos: `index.html`, `compositions/`, `assets/lib/kit-motor.js` e `.hyperframes/` não vão na entrega.

## Sintoma → onde olhar

| Sintoma | Causa provável | Onde |
| --- | --- | --- |
| `peça "x" não existe` | peça não registrada no recorte | `biblioteca/pecas/index.js` |
| `Transição "…" não existe` | nome fora de `scan`, `tinta`, `circulo` | `biblioteca/transicoes/` |
| Cena em branco no frame 0 | nada com `at: null` | `references/tecnica.md` §3 |
| Texto fora da área segura | posição no olho | `references/visual.md` §4 |
| `palavra "x" não encontrada` | transcrição ausente ou `fala` não carregada | `references/tecnica.md` §3 |
| `SFX_AUSENTE` | marca quer som e o WAV não está em `assets/sfx/` | `references/tecnica.md` §5 |
| `TEMPO_FORA_DA_CENA` | `at` maior que a `dur` da cena | `references/tecnica.md` §3 |
| `COMECO_VAZIO` / `ENTRADA_TARDIA` | cena demora a começar, ou peça entra colada no corte | `references/tecnica.md` §3 |
| `ESTOURO_HORIZONTAL` | texto passa da margem direita | `references/visual.md` §4 |
| `SOBREPOSICAO_TEXTO` | duas peças de texto se cruzam | `references/visual.md` §4 |
| `CONFLITO_CSS_GSAP_TRANSFORM` | `custom` com `transform` inline e GSAP no mesmo elemento | `references/tecnica.md` §2 |
| `ASSET_INEXISTENTE` | caminho de imagem/áudio errado | mensagem no build |
| Caixa tracejada no lugar do personagem | pose sem PNG | `references/personagem.md` §3 |
| `check` reprova o filme anterior | esqueceu de buildar | rode o build antes |
| Render lento ou falhando | Chromium ausente | `CHROME_PATH` |

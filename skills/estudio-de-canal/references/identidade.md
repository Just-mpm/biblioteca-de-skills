# Identidade — o preenchimento do canal

Este é o primeiro arquivo a ler e o último a fechar. **Tudo no vídeo lê daqui**: o motor, as peças, a embalagem e o prompt de imagem.

Preencha na ordem abaixo. Cada campo tem um exemplo e o lugar que ele ocupa no código.

## 1. Nome, promessa e slogan

| Campo | Exemplo | Onde vive |
| --- | --- | --- |
| Nome | `Refúgio do Mundo` | `montagem/*.js` (`titulo` do filme, cartão final); `assets/logomarca.png` |
| Promessa (uma frase) | "Você entra para respirar um pouco e sai enxergando alguma coisa de outro jeito." | `references/editorial.md`; primeira cena de abertura |
| Slogan (até 6 palavras) | "Um refúgio para mentes curiosas." | `fim` da sua montagem (`sub`) |

Regra: se a promessa serviria para qualquer canal, não é promessa. Ela precisa dizer **o que muda** na cabeça de quem assiste.

## 2. Público e recorte

- **Quem assiste:** idade, o que já sabe, o que sente ao clicar. Ex.: "adultos curiosos e mentalmente cansados, sem tempo para aula longa".
- **O que a pessoa ganha:** uma ideia nova, um alívio, uma explicação que faltava.
- **O que o canal não faz:** os limites explícitos. Ex.: "não diagnostica, não promete solução milagrosa".

Escreva isso em `references/editorial.md` §1. É o que impede o roteiro de virar autoajuda genérica ou sensacionalismo.

## 3. Pilares (2 a 4)

Cada pilar é uma família de assunto que você consegue sustentar por meses. Ex.:

1. **Mente** — psicologia, comportamento, emoções.
2. **Mundo** — ciência, fenômenos, curiosidades.
3. **Histórias** — casos reais com uma ideia de fundo.

Cada vídeo declara o pilar numa `tag` na primeira cena. Serve para o espectador se orientar e para você não repetir assunto.

## 4. Tom de voz

Escolha três adjetivos e um limite:

- Ex.: "direto, curioso, acolhedor — nunca professoral".
- Escreva **como se fala**: frases curtas, segunda pessoa, exemplo cotidiano antes da definição.
- Proibido: metáfora decorativa, jargão sem tradução, promessa de cura.

O tom entra em `references/editorial.md` §3 e aparece no texto das cenas.

## 5. Visual: a paleta

Todas as cores do filme saem do bloco `:root` de `assets/film.css`. Não existe cor literal fora dele: peça, transição e motor leem os tokens.

```css
:root {
  /* marca — troque estas cinco e o vídeo inteiro acompanha */
  --navy: #0b1e4d;   /* fundo profundo */
  --blue: #1565d8;   /* superfície e estrutura */
  --cyan: #00d4ff;   /* quem aponta: brilho, foco, dado */
  --lime: #a8f05a;   /* acento de significado (positivo) */
  --ice:  #f2f8ff;   /* texto e volume claro */
}
```

Depois de trocar a marca, ajuste os **derivados** (superfícies, texto, linhas) olhando o resultado na tela — eles são aproximações de olho, não cálculos:

- `--bg`, `--bg-2`, `--panel`, `--panel-2` — superfícies, do mais fundo ao mais claro;
- `--ink`, `--ink-soft`, `--ink-dim`, `--on-accent` — texto e contraste sobre acento;
- `--cyan-d`, `--blue-l`, `--violet`, `--amber`, `--red` — acentos de significado;
- as triplas `--*-rgb` alimentam todo `rgba()` — se mudar `--cyan`, mude `--cyan-rgb` também;
- `--shadow-rgb` é a cor da sombra. Só mexa se o fundo deixar de ser escuro.

**Fundo escuro é a assinatura do kit**: texto claro sobre superfície profunda, brilho como foco. Se o seu canal é de fundo claro, ajuste todos os derivados e confira o contraste no snapshot antes de gravar.

Tipografia: `--display` (título), `--body` (texto) e `--mono` (código, rótulo, contador). As fontes viajam em base64 nos arquivos `assets/fontes-<família>.css`; trocar família significa trocar o `@font-face` do arquivo dela e os três tokens.

## 6. Personagem

O pacote vem **sem** poses: elas são a arte do seu canal. Antes do primeiro vídeo, defina:

1. **Quem é** — idade aproximada, roupa, cabelo, traço. Uma folha de referência (imagem única, várias expressões) evita pose que muda de rosto.
2. **Como aparece** — sempre de corpo inteiro? reage ao texto ou só observa?
3. **As seis poses base** — apresentar, explicar, pensar, apontar, surpreender, concluir.

Passo a passo, prompts e registro das fichas: [`personagem.md`](personagem.md).

Enquanto o PNG não existir, a peça `figura` desenha um quadro tracejado no lugar e o build avisa qual arquivo gerar. É de propósito: o vídeo compila, o buraco aparece no tamanho certo.

## 7. Marca

- Substitua `assets/logomarca.png` pela sua: **512 px**, fundo transparente, traço legível em **64 px** (é o tamanho do overlay `marca`; a marca d'água do canto usa 84 px).
- Ela entra no cartão final (`fim`), no overlay `marca` e na abertura, se você quiser.
- A capa não usa a logomarca: usa a cena. Ver [`embalagem.md`](embalagem.md).

## Se você não é técnico

Abra o projeto na sua ferramenta de IA e cole:

> Leia `references/identidade.md` e me faça as perguntas dos sete blocos, uma de cada vez. Com as respostas, atualize `assets/film.css` (paleta), `references/editorial.md` (público, pilares e tom) e `references/visual.md` (traço). Depois, no personagem: gere a folha de referência, gere as seis poses com fundo transparente, salve em `assets/personagem/`, rode `py -3 ferramentas/normalizar-poses.py` e registre as fichas em `biblioteca/personagem.js`; troque também `assets/logomarca.png`. Ao terminar, rode `node build/build.js montagem/exemplo.js` e me mostre o snapshot — se aparecer caixa tracejada no lugar do personagem, é pose faltando.

## Pronto quando

- [ ] nome, promessa e slogan escritos;
- [ ] público, pilares e tom em `editorial.md`;
- [ ] paleta trocada e conferida no snapshot;
- [ ] logomarca substituída;
- [ ] personagem definido, seis poses geradas e fichadas;
- [ ] `node build/build.js montagem/exemplo.js` passa sem erro.

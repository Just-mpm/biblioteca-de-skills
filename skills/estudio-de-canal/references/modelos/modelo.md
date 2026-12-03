# Modelo de `youtube.md`

Copie a estrutura ao criar a embalagem de um vídeo novo. Cada seção tem uma razão de existir; não invente seção nova e não apague as que não se aplicam — escreva "não se aplica" e diga por quê.

O arquivo mora em `entregas/<slug>/youtube.md`, ao lado do MP4 e do `roteiro.md` (quando houver). O critério de conteúdo é [`../editorial.md`](../editorial.md) §3 e §6; este molde é só a forma.

**Este molde é do vídeo longo.** Short usa [`modelo-short.md`](modelo-short.md): sem capítulos, com o par capa × título no lugar do título solto.

---

## Cabeçalho — o índice da pasta

Uma tabela com o que existe ali. Em três meses é o que responde "onde está o quê" sem abrir pasta por pasta.

| | |
|---|---|
| vídeo | arquivo do render e a duração |
| montagem | o caminho do `.js` no pacote |
| roteiro | `roteiro.md`, quando o vídeo tiver roteiro escrito |
| thumbnails | arquivos gerados nesta pasta |
| status | o que falta |

## 1. Tema, recorte e promessa

- **Tema:** o assunto em uma linha.
- **Recorte:** o ângulo específico — não o assunto, a forma de abordar.
- **Pilar:** qual dos pilares do canal ([`../identidade.md`](../identidade.md) §3).
- **Promessa central:** o que o espectador sai sabendo ou sentindo.
- **O que o vídeo entrega, em ordem:** os blocos reais, do gancho ao fecho.
- **Onde a promessa é cumprida:** o segundo ou a cena em que o vídeo começa a entregar o que o título prometeu.

## 2. Título

O escolhido em bloco de código (para copiar sem formatação), com a contagem de caracteres e por que ele vence. Depois, uma tabela das outras opções com o motivo de cada uma ter ficado de fora.

## 3. Conceitos de thumbnail

Três conceitos, cada um com:

- **Texto** na imagem (2 a 4 palavras) e como está destacado.
- **Composição:** personagem, objetos, enquadramento, onde o olho cai.
- **Conflito:** o que a imagem mostra acontecendo.
- **Por que funciona** — ou por que não.

Feche com a direção recomendada e o motivo.

## 4. Arquivos de thumbnail

Nome real de cada arquivo salvo nesta pasta, um por linha, ligado ao conceito. Sem imagem gerada ainda: escreva "pendente". Nunca invente caminho.

## 5. Descrição

Em bloco de código, pronta para colar:

1. duas ou três linhas de resumo que dão o benefício;
2. capítulos com timestamps;
3. referências em lista curta;
4. pergunta para comentário;
5. convite ao canal;
6. as hashtags.

Se alguma afirmação da descrição depende de fonte ainda não conferida, registre isso logo abaixo do bloco, em nota.

## 6. Capítulos

Os timestamps e de onde vieram (`node ferramentas/capitulos.js`) — não escritos à mão. Diga quantos são, o menor intervalo e a duração total.

## 7. Hashtags

Duas ou três, em bloco de código.

## 8. Tags

De 5 a 10 termos, em bloco de código, separados por vírgula.

## 9. Referências e créditos

Autoria, trilha, estudos e conceitos usados. Estudo citado sem link: marcar como pendente de confirmação.

---

## Pendências antes de publicar

Uma checklist curta — o que falta para o pacote estar fechado. Quando tudo estiver feito, a lista sai ou fica com os itens riscados.

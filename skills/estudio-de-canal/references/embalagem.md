# Embalagem — o `youtube.md`

O pacote legível de cada vídeo é `entregas/<slug>/youtube.md`, ao lado do MP4 (e do `roteiro.md`, quando houver). Não é o manifesto de upload: é o documento que responde "o que é este vídeo e por que ele está embalado assim".

Critério de conteúdo: [`editorial.md`](editorial.md) §3 (tom) e §5–§6 (capa × título). Aqui é só a forma.

## Quando preencher

O arquivo tem dois momentos:

- **Antes do roteiro:** tema, recorte, promessa, o par capa × título e os conceitos de capa.
- **No fecho:** capa gerada, descrição, hashtags, tags, comentário fixado, vídeo relacionado e referências.

Se uma seção não se aplica, escreva "não se aplica" e diga por quê. Não invente seção nova.

## Vídeo longo × Short

| | Longo | Short |
| --- | --- | --- |
| Molde | [`modelos/modelo.md`](modelos/modelo.md) | [`modelos/modelo-short.md`](modelos/modelo-short.md) |
| Título | um, escolhido entre opções | par **capa × título** |
| Capítulos | sim | **não** |
| Comunidade | pergunta para comentário | comentário fixado + vídeo relacionado |
| Duração | ~4–6 min | ~30–60 s |
| Montagem | `montagem/<slug>.js` | `montagem/<slug>.js` com `formato: "9:16"` |

## Capítulos — só no vídeo longo

Capítulos nunca são escritos à mão. O processo:

1. Faça o build (`node motor/build.js montagem/<slug>.js`) — ele gera o `index.html` compilado.
2. Edite a lista `CHAPTERS` em `ferramentas/capitulos.js`: cada item é `["id-da-cena", "título do capítulo"]`, e o `id` tem que existir no build (`s01`, `s05`...). Deixe a lista vazia para o script **listar as cenas do seu build** — ele mostra `m:ss id (duração)`.
3. Rode `node ferramentas/capitulos.js`. Ele imprime `m:ss Título` por capítulo, avisa se algum intervalo tem menos de 10 s ou está fora de ordem, e mostra a duração total.
4. Cole a saída na seção de capítulos e registre que veio do build.

No Short não há capítulos.

## Capa e thumbnails

- **Longo:** três conceitos de thumbnail, cada um com texto (2–4 palavras), composição, conflito e por que funciona. Feche com a direção recomendada.
- **Short:** três conceitos de capa em 9:16 (1080×1920), manchete em dois blocos, até 5 palavras, o personagem como espectador.
- A capa sai do vídeo, não de um cartaz à parte: mesma paleta, mesmo traço, mesmo personagem. Se fosse preciso explicar de que canal é, a capa está errada.
- Registre **só o nome real do arquivo** salvo em `entregas/<slug>/`. Se a imagem ainda não existe, escreva "pendente" — nunca invente caminho.

## Descrição, hashtags e tags

- **Descrição (longo):** duas ou três linhas de resumo, capítulos, referências, pergunta para comentário, convite ao canal, hashtags — em bloco de código, pronta para colar.
- **Descrição (Short):** uma ou duas linhas de gancho, convite ao canal, hashtags.
- **Hashtags:** duas ou três. No Short, `#shorts` + uma do pilar.
- **Tags:** de 5 a 10 termos, separados por vírgula.

## Publicação

Publique **só com pedido explícito**. Se o ambiente não tiver ferramenta de upload, a entrega termina no pacote (`MP4 + youtube.md + capa`): diga o que falta para publicar em vez de fingir que publicou.

Visibilidade padrão: privado com agendamento, no dia seguinte, 18:00 no fuso do Brasil para o longo e 12:00 para o Short. Público agora só se pedirem.

## Pendências

Termine com uma checklist curta do que falta para o pacote fechar. Quando tudo estiver feito, risque os itens ou remova a seção.

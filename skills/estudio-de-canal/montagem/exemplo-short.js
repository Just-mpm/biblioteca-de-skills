/* ============================================================
   MONTAGEM DE SHORT — 9:16, ~30 s, uma ideia só.

   É o mesmo arquivo do vídeo longo com `formato: "9:16"`. O que muda é a
   geometria: 1080×1920. A área segura do Short é 88 px nas laterais, 180 no
   topo e 380 na base (a faixa do player e da legenda); a `pilha` é ainda mais
   conservadora — 108 nas laterais, 292 no topo e 420 na base — e já nasce
   dentro dessas margens. Não posicione no olho: se você puser algo em y: 180
   "porque a área segura começa ali", cai sob o player.

   Ritmo de Short: nada fica parado mais de 3 s (o `check` cobra isso) e
   nenhuma linha fica menos de 2,4 s na tela.
   ============================================================ */

export default {
  titulo: "Template de canal — exemplo de Short",
  slug: "exemplo-short",
  formato: "9:16",

  cenas: [
    // 1 · o gancho
    {
      bloco: "livre",
      dur: 5,
      valores: {
        layout: "pilha",
        pilha: { gap: 30, w: 820 },
        pecas: [
          { tipo: "fundo", qual: "ondas" },
          { tipo: "tag", texto: "template de canal", at: null },
          {
            tipo: "titulo",
            linhas: ["seu canal", "começa", "aqui"],
            tamanho: 112,
            glow: true,
            at: 0.3,
            anim: "rise",
          },
          {
            tipo: "texto",
            tom: "lead",
            texto: "um estúdio inteiro para montar vídeos",
            tamanho: 34,
            cor: "var(--ink-soft)",
            at: 1.4,
          },
        ],
      },
    },

    // 2 · o atrito: o que trava a maioria
    {
      bloco: "livre",
      dur: 8,
      valores: {
        layout: "pilha",
        pilha: { gap: 28, w: 820 },
        pecas: [
          { tipo: "fundo", qual: "aurora", opacidade: 0.9 },
          { tipo: "tag", texto: "o que trava", at: 0.1 },
          {
            tipo: "titulo",
            linhas: ["a ideia existe", "o vídeo não"],
            tamanho: 96,
            at: 0.5,
            anim: "slam",
          },
          {
            tipo: "texto",
            texto: "o que falta não é assunto — é o meio de produzir",
            tamanho: 32,
            cor: "var(--ink-soft)",
            at: 2.6,
          },
          {
            tipo: "nota",
            texto: "por isso o motor vem antes do roteiro",
            at: 4.6,
          },
        ],
      },
    },

    // 3 · a virada
    {
      bloco: "livre",
      dur: 7.5,
      valores: {
        layout: "pilha",
        pilha: { gap: 26, w: 820 },
        pecas: [
          { tipo: "fundo", qual: "grade", opacidade: 0.5 },
          { tipo: "tag", texto: "o caminho", at: 0.1 },
          {
            tipo: "titulo",
            linhas: ["um arquivo", "por vídeo"],
            tamanho: 104,
            at: 0.5,
          },
          {
            tipo: "texto",
            texto: "montagem/<slug>.js — o resto já está pronto",
            tamanho: 30,
            cor: "var(--cyan)",
            at: 2.4,
          },
          {
            tipo: "selo",
            texto: "16:9 e 9:16",
            rot: -5,
            tamanho: 28,
            at: 4.6,
          },
        ],
      },
    },

    // 4 · o fecho do canal (piso de 10 s)
    {
      bloco: "livre",
      dur: 10,
      valores: {
        pecas: [
          {
            tipo: "fim",
            x: 0,
            y: 0,
            at: 0.2,
            titulo: "seu canal",
            sub: "troque o nome, a cor e a marca",
            rec: { rotulo: "próximo vídeo", nota: "em breve" },
            inscrever: "se inscreve no canal",
          },
        ],
      },
    },
  ],

  transicoes: [{ nome: "scan", em: 4.9, dur: 0.6 }],
  overlays: [],

  // sem áudio neste exemplo; num Short real, narração e trilha são obrigatórias
  audio: [],
  sfx: [],
};

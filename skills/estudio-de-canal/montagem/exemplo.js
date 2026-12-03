/* ============================================================
   MONTAGEM DE EXEMPLO — 16:9, ~32 s, sem áudio.

   É este arquivo que você copia e reescreve a cada vídeo. Nada aqui é
   HTML: o desenho é da peça, a composição é sua (posição, tempo, gesto).

   `at` aceita número (segundos dentro da cena) ou uma palavra da
   transcrição: `at: "ninguém"` entra quando a palavra é falada e
   `"palavra#2"` pega a segunda ocorrência. Com narração, prefira a palavra.

   A cena 1 mostra o mínimo que todo vídeo precisa: algo visível no frame 0
   (a thumbnail do player), uma tag, um título grande e um fecho de leitura.
   ============================================================ */

export default {
  titulo: "Template de canal — exemplo do guia",
  slug: "exemplo",

  cenas: [
    // 1 · abertura: o que o pacote é
    {
      bloco: "livre",
      dur: 7,
      valores: {
        pecas: [
          { tipo: "fundo", qual: "ondas" },
          { tipo: "tag", texto: "template de canal", x: 140, y: 160, at: null },
          {
            tipo: "titulo",
            linhas: ["seu canal", "começa aqui"],
            tamanho: 132,
            glow: true,
            x: 140,
            y: 236,
            at: 0.4,
            anim: "rise",
          },
          {
            tipo: "texto",
            tom: "lead",
            texto: "manual, motor e arte de referência para montar vídeos sem escrever HTML",
            tamanho: 34,
            cor: "var(--ink-soft)",
            x: 140,
            y: 596,
            at: 0.9,
          },
          { tipo: "selo", texto: "preencha", rot: -6, tamanho: 30, x: 145, y: 720, at: 2.6 },
          {
            tipo: "texto",
            tom: "small",
            texto: "vertical e horizontal no mesmo kit",
            tamanho: 30,
            x: 145,
            y: 812,
            at: 4.2,
          },

        ],
      },
    },

    // 2 · o que preencher antes de gravar
    {
      bloco: "livre",
      dur: 7.5,
      valores: {
        pecas: [
          { tipo: "fundo", qual: "grade", opacidade: 0.55 },
          { tipo: "tag", texto: "antes do primeiro vídeo", x: 140, y: 150, at: 0.15 },
          { tipo: "titulo", texto: "a identidade vem primeiro", tamanho: 92, x: 140, y: 222, at: 0.4 },
          {
            tipo: "texto",
            texto: "o canal existe quando você responde três perguntas",
            tamanho: 32,
            cor: "var(--ink-soft)",
            x: 140,
            y: 350,
            at: 0.9,
          },
          {
            tipo: "checklist",
            x: 140,
            y: 440,
            w: 860,
            itens: [
              { texto: "quem assiste — e o que essa pessoa já sabe", ok: true },
              { texto: "o que o canal promete entregar em cada vídeo", ok: true },
              { texto: "como o vídeo se parece: cor, traço e voz", ok: false },
            ],
            at: 1.6,
          },
          {
            tipo: "imagem",
            src: "assets/desenhos/icone-caderno.png",
            x: 1260,
            y: 352,
            w: 340,
            raio: 32,
            at: 2.2,
            anim: "pop",
          },
          {
            tipo: "nota",
            texto: "references/identidade.md preenche os três de uma vez",
            x: 1120,
            y: 780,
            at: 4.6,
          },
        ],
      },
    },

    // 3 · o que montar em cada vídeo
    {
      bloco: "livre",
      dur: 7.5,
      valores: {
        pecas: [
          { tipo: "fundo", qual: "aurora", opacidade: 0.9 },
          { tipo: "tag", texto: "a cada vídeo", x: 140, y: 150, at: 0.15 },
          { tipo: "titulo", texto: "um arquivo só", tamanho: 100, x: 140, y: 220, at: 0.4 },
          {
            tipo: "passos",
            x: 140,
            y: 372,
            w: 1440,
            gap: 18,
            passos: [
              { titulo: "escreva a montagem", texto: "cenas, peças e tempos num .js" },
              { titulo: "builde e confira", texto: "o check aponta o que quebra" },
              { titulo: "renderize", texto: "MP4 e capa na pasta do vídeo" },
            ],
            at: 1.1,
          },
          {
            tipo: "texto",
            tom: "mono",
            texto: "node motor/build.js montagem/SEU-VIDEO.js",
            tamanho: 28,
            cor: "var(--cyan)",
            x: 140,
            y: 720,
            at: 5.0,
          },
        ],
      },
    },

    // 4 · cartão final do canal (piso de 10 s)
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
            rec: { rotulo: "próximo vídeo", nota: "o que entra na próxima semana" },
            inscrever: "se inscreve no canal",
          },
        ],
      },
    },
  ],

  transicoes: [
    { nome: "tinta", em: 6.9, dur: 0.6 },
    { nome: "scan", em: 14.3, dur: 0.5 },
  ],
  overlays: [{ nome: "marca", em: 1.2, dur: 4.2 }],

  // sem áudio neste exemplo: número de produção entra em `audio` e `sfx`
  audio: [],
  sfx: [],
};

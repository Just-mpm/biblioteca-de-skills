/* FICHÁRIO DO PERSONAGEM — a fonte de verdade das poses.

   A pose é escolhida pela ficha, não pelo nome. O campo `ve` descreve o que a
   imagem realmente mostra (conferido no PNG), `escala` compensa o enquadramento
   de cada geração e `de` diz de onde a pose veio.

   ESTE PACOTE NÃO TRAZ AS POSES: elas são a arte do SEU personagem. Enquanto o
   PNG não existir, a peça `figura` desenha um quadro de espera no lugar e avisa
   no console — o vídeo compila, o buraco aparece no tamanho certo e o recado diz
   qual arquivo gerar.

   As seis fichas abaixo são um roteiro de geração, não uma galeria pronta:
   geram-se essas seis primeiro e depois as que o vídeo pedir. O nome da chave é
   o mesmo do arquivo (`assets/personagem/<nome>.png`) e o mesmo que a montagem
   usa em `pose`.

   Para acrescentar uma pose:
     1. gere a imagem com fundo transparente, no estilo do canal;
     2. salve em `assets/personagem/<ação>.png` (kebab-case);
     3. rode `py -3 ferramentas/normalizar-poses.py` (recorta a margem);
     4. registre a ficha aqui — `ve` descreve o que a imagem mostra de fato.

   Guia completo em `references/personagem.md`. */

export const FICHAS = {
  apresentando: {
    arquivo: "apresentando",
    ve: "de pé, braço estendido para o lado com a palma aberta e sorriso amigável — apresentando algo",
    enquadramento: "inteiro",
    de: "sugestao",
    serve: ["abertura", "apresentar o tema", "apresentar uma ferramenta"],
    escala: 1,
  },
  explicando: {
    arquivo: "explicando",
    ve: "de pé, indicador erguido na altura do peito, sobrancelha firme — explicando um ponto",
    enquadramento: "inteiro",
    de: "sugestao",
    serve: ["definição", "conceito", "'preste atenção nisso'"],
    escala: 1,
  },
  pensativo: {
    arquivo: "pensativo",
    ve: "de pé, mão no queixo, olhar para cima e de lado — dúvida ou reflexão",
    enquadramento: "inteiro",
    de: "sugestao",
    serve: ["pergunta", "dúvida comum", "'será que funciona?'"],
    escala: 1,
  },
  apontando: {
    arquivo: "apontando",
    ve: "de pé, braço estendido apontando para o lado, expressão de quem mostra algo",
    enquadramento: "inteiro",
    de: "sugestao",
    serve: ["apontar para um painel", "para um dado ao lado dele"],
    escala: 1,
  },
  surpreso: {
    arquivo: "surpreso",
    ve: "de pé, os dois braços abertos na altura do peito com as palmas para cima, olhos arregalados — espanto",
    enquadramento: "inteiro",
    de: "sugestao",
    serve: ["reviravolta", "'como assim?'", "número que não fecha"],
    escala: 1,
  },
  concluindo: {
    arquivo: "concluindo",
    ve: "de pé, as duas mãos abertas na altura da cintura, sorriso satisfeito — resumindo",
    enquadramento: "inteiro",
    de: "sugestao",
    serve: ["fechamento", "resumo", "convite"],
    escala: 1,
  },
};

/* apelidos: nomes curtos usados nas montagens */
export const APELIDOS = {
  personagem: "apresentando",
  ola: "apresentando",
  aula: "explicando",
  duvida: "pensativo",
  mostra: "apontando",
  choque: "surpreso",
  espanto: "surpreso",
  tchau: "concluindo",
  fim: "concluindo",
};

export function fichaPose(nome) {
  const chave = FICHAS[nome] ? nome : APELIDOS[nome];
  return chave ? { ...FICHAS[chave], nome: chave } : null;
}

export function arquivoPose(nome) {
  return fichaPose(nome)?.arquivo ?? null;
}

export const POSES_VALIDAS = Object.keys(FICHAS);

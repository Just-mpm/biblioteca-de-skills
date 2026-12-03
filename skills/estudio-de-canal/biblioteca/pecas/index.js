/* Registro de peças: tudo o que pode ser usado solto na cena `livre`.

   Cada peça é um módulo com:
     contrato  → o que ela é e o que aceita (vai para o CATALOGO.md)
     montar(p) → devolve { html, css? }

   O `css` que a peça devolve vale só para a cena onde ela foi montada: o
   compilador recolhe depois de montar cada cena (`cssDePecas`) e o injeta no
   `<style>` daquela composição. Assim uma peça com desenho próprio escreve
   classes em vez de repetir style inline.

   Documentação viva: o catálogo é gerado no build, não escrito à mão.

   Este recorte traz 19 peças. A peça que falta você escreve: veja
   references/tecnica.md §7. */

import * as texto from "./texto.js";
import * as figura from "./figura.js";
import * as titulo from "./titulo.js";
import * as tag from "./tag.js";
import * as nota from "./nota.js";
import * as grupo from "./grupo.js";
import * as linha from "./linha.js";
import * as cartao from "./cartao.js";
import * as chip from "./chip.js";
import * as selo from "./selo.js";
import * as icone from "./icone.js";
import * as imagem from "./imagem.js";
import * as regua from "./regua.js";
import * as fundo from "./fundo.js";
import * as marcador from "./marcador.js";
import * as numero from "./numero.js";
import * as passos from "./passos.js";
import * as checklist from "./checklist.js";
import * as fim from "./fim.js";
import { caixaDeProsa } from "../prosa.js";
import { posicionada } from "./base.js";

export const PECAS = {
  figura: figura,
  texto: texto,
  titulo: titulo,
  tag: tag,
  nota: nota,
  grupo: grupo,
  linha: linha,
  cartao: cartao,
  chip: chip,
  selo: selo,
  icone: icone,
  imagem: imagem,
  regua: regua,
  fundo: fundo,
  marcador: marcador,
  numero: numero,
  passos: passos,
  checklist: checklist,
  fim: fim,
};

/* CSS das peças, por cena: cada `montar` acrescenta aqui e o compilador
   esvazia ao terminar a cena. */
let cssPendente = new Map();

export function cssDePecas() {
  const saida = [...cssPendente.values()].join("\n");
  cssPendente = new Map();
  return saida;
}

/* Contexto leve da cena/estação atual (formato 16:9|9:16 e largura útil)
   herdado automaticamente por peças e subpeças sem quebrar assinaturas. */
let contextoAtual = { formato: "16:9", larguraUtil: null };

/* acesso ao contexto da cena atual — para peça nova que precise saber o
   formato ou a largura útil sem receber isso por assinatura */
export function contextoDePecas() {
  return contextoAtual;
}

/* Toda peça passa por aqui: é o ponto único em que a caixa das frases é
   corrigida (primeira letra maiúscula) antes de medir e desenhar. Ver
   biblioteca/prosa.js para as isenções. */
export function montarPeca(tipo, props = {}) {
  const mod = PECAS[tipo];
  if (!mod) {
    throw new Error(
      `peça "${tipo}" não existe. Disponíveis: ${Object.keys(PECAS).join(", ")}`,
    );
  }
  const comContexto = {
    ...props,
    formato: props.formato ?? contextoAtual.formato,
    _larguraUtil: props._larguraUtil ?? contextoAtual.larguraUtil,
  };
  const saida = mod.montar(caixaDeProsa(tipo, comContexto));
  if (!saida || typeof saida.html !== "string") {
    throw new Error(`peça "${tipo}" não devolveu html`);
  }
  if (saida.css) cssPendente.set(tipo, saida.css);

  const zVal = Number(props.z);
  if (Number.isFinite(zVal) && zVal !== 0) {
    const pos = posicionada(props);
    const idAttr = props.id != null && String(props.id).trim()
      ? ` data-camada-id="${String(props.id).trim().replace(/"/g, "&quot;")}"`
      : "";
    const htmlComZ = pos
      ? `<div class="cv-camada-z" data-camada-z="${zVal}"${idAttr} style="position:absolute;inset:0;transform:translateZ(${zVal}px);transform-style:preserve-3d;pointer-events:none"><div style="pointer-events:auto">${saida.html}</div></div>`
      : `<div class="cv-camada-z" data-camada-z="${zVal}"${idAttr} style="transform:translateZ(${zVal}px);transform-style:preserve-3d">${saida.html}</div>`;
    return { ...saida, html: htmlComZ };
  }

  return saida;
}

export function htmlDePecas(pecas = [], ctx = null) {
  const anterior = contextoAtual;
  if (ctx) {
    contextoAtual = {
      formato: ctx.formato ?? anterior.formato,
      larguraUtil: ctx.larguraUtil !== undefined ? ctx.larguraUtil : anterior.larguraUtil,
    };
  }
  try {
    return pecas.map((p) => montarPeca(p.tipo, p).html).join("\n");
  } finally {
    contextoAtual = anterior;
  }
}

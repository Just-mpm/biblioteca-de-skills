# Personagem — a arte que é sua

O pacote **não traz poses**: o personagem é a cara do seu canal e ninguém pode desenhá-lo por você. O que vem pronto é o encaixe: a peça `figura` posiciona o PNG, o fichário (`biblioteca/personagem.js`) descreve o que cada pose mostra e o build avisa quando falta arte.

Enquanto o PNG não existir, `figura` desenha um **quadro tracejado** no lugar, no tamanho exato da pose, com o nome do arquivo dentro. O vídeo compila e o buraco aparece onde deveria — de propósito: sem isso o vídeo iria para o render com um retângulo vazio e o log diria "tudo certo".

## 1. Defina o personagem em uma folha

Antes de gerar pose por pose, gere **uma folha de referência**: o mesmo personagem em 4 a 6 expressões, fundo transparente, traço e cores fechados. É ela que você anexa em toda geração seguinte — sem isso cada pose vira uma pessoa diferente.

O que precisa estar escrito:

- idade aproximada e tipo físico;
- roupa (cores exatas, por token ou hexadecimal);
- cabelo e traço do rosto;
- estilo: contorno firme? cor chapada? sombra suave?

Salve como `assets/personagem/folha-de-personagem.png`. Ela não entra no vídeo: é referência de geração.

## 2. As seis poses base

| Pose | O que a imagem mostra | Serve para |
| --- | --- | --- |
| `apresentando` | de pé, braço estendido, palma aberta, sorriso | abertura, apresentar o tema |
| `explicando` | de pé, indicador erguido na altura do peito | definição, "preste atenção nisso" |
| `pensativo` | mão no queixo, olhar de lado | pergunta, dúvida, reflexão |
| `apontando` | braço estendido apontando para o lado | apontar para um painel ou dado |
| `surpreso` | braços abertos, olhos arredondados | reviravolta, "como assim?" |
| `concluindo` | mãos abertas na cintura, sorriso | fechamento, resumo, convite |

Essas seis já existem como ficha em `biblioteca/personagem.js` (`de: "sugestao"`). Você pode renomear, apagar ou acrescentar — o nome da chave é o nome do arquivo e o nome usado na montagem.

## 3. Gerar uma pose

1. **Prompt com a folha anexada.** Descreva a pose, não a pessoa: "o mesmo personagem da referência, de corpo inteiro, de pé, indicador erguido na altura do peito, expressão firme". Diga o que **não** entra: sem texto, sem cenário, sem sombra no chão.
2. **Fundo transparente.** Se o gerador só entrega fundo chapado, gere de novo — este pacote não remove fundo.
3. **Corpo inteiro, mesmo enquadramento.** A `figura` controla a altura; pose cortada na cintura e pose inteira renderizam presenças diferentes com o mesmo número.
4. **Salve** em `assets/personagem/<ação>.png`, kebab-case, sem acento (`maos-no-bolso.png`).
5. **Recorte a margem transparente** (é o que faz `altura: 800` significar a mesma coisa em toda pose):

   ```bash
   py -3 ferramentas/normalizar-poses.py --seco   # mostra o que mudaria
   py -3 ferramentas/normalizar-poses.py          # grava (guarda originais em _originais/)
   ```

   Na primeira execução os originais vão para `assets/personagem/_originais/`. Esse arquivo não entra no pacote depois de pronto.
6. **Reduza e quantize** se o PNG passar de ~900 px de lado: `py -3 ferramentas/imagem.py assets/personagem/pose.png --lado 1200`.

## 4. Registrar a ficha

Em `biblioteca/personagem.js`:

```js
export const FICHAS = {
  "maos-no-bolso": {
    arquivo: "maos-no-bolso",
    ve: "de pé, as duas mãos nos bolsos, ombros relaxados, olhar de lado — desconfiado",
    enquadramento: "inteiro",
    de: "meu-canal",
    serve: ["suspeita", "'tem coisa aí'", "espera"],
    escala: 1,
  },
};
```

- `ve` descreve o que a imagem **realmente** mostra (confira o PNG; não escreva o que você pediu).
- `escala` compensa pose que veio maior ou menor que as outras.
- `de` diz em que vídeo a pose nasceu — ajuda a não repetir e a saber o que veio de fora.
- O build regenera `biblioteca/CATALOGO.md` com todas as fichas.

**Escolha a pose pela ficha, não pelo nome.** "pensativo" pode não ser o que o personagem está fazendo; o campo `ve` sim.

## 5. Usar na cena

```js
{ tipo: "figura", pose: "explicando", lado: "right", altura: 820, at: 0.9 }
{ tipo: "figura", pose: "apontando", x: 1380, y: 120, altura: 640, at: 2.4 }
```

- `lado: "right" | "left"` encosta na lateral com a margem do formato; `x`/`y` posicionam no exato.
- `bottom` controla onde o pé encosta (negativo pode encostar na borda de propósito).
- `altura` é a altura do personagem **recortado** — por isso o recorte do passo 3 importa.

Uma pose por vídeo de 4–6 min costuma bastar. Trocar de pose no meio da fala parece marionete; trocar entre cenas, não.

## 6. Pronto quando

- [ ] folha de referência em `assets/personagem/folha-de-personagem.png`;
- [ ] seis poses (ou as suas) em PNG com fundo transparente e margem recortada;
- [ ] fichas registradas com `ve` conferido no arquivo;
- [ ] `node build/build.js montagem/exemplo.js` sem aviso de pose ausente;
- [ ] snapshot com o personagem na altura certa em 16:9 e 9:16.

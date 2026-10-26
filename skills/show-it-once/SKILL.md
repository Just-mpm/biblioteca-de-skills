---
name: show-it-once
description: Aprende qualquer tarefa repetitiva a partir de uma gravacao de tela narrada (video com voz) e transforma em uma skill reutilizavel e otimizada. Use quando o usuario enviar um video gravando a tela, disser "aprenda isso", "learn this", "show it once", "mostre uma vez", ou pedir para transformar um video de demonstracao em automacao ou skill.
---
# Show It Once

Transforma uma gravacao de tela narrada em uma skill completa, otimizada e segura. Em vez de apenas copiar cliques cegamente, esta skill sincroniza as mudancas visuais da tela com a explicacao em voz do usuario para entender o que foi feito e o porque, substituindo caminhos lentos por integracoes diretas (MCPs, APIs ou scripts) sempre que possivel.

## Quando Usar

- O usuario envia um arquivo de video (`.mp4`, `.mov`, `.mkv`, `.webm`) demonstrando uma tarefa no computador.
- O usuario diz frases como "aprenda isso", "learn this", "show it once", "transforme esse video em uma skill" ou "automatize o que eu fiz nesse video".
- O usuario quer ensinar um fluxo de trabalho para o agente assistindo apenas uma vez.

## Fluxo de Trabalho

### Passo 1: Extrair Mudancas de Tela e Transcricao Sincronizada

Execute o script auxiliar `scripts/process_video.py` passando o caminho do video enviado pelo usuario para extrair apenas os frames onde a tela muda e alinhar cada frame com o que foi dito naquele exato momento:

```bash
python3 scripts/process_video.py "<caminho_do_video>" --output-dir ./show_it_once_output
```

No Windows, use `py` no lugar de `python3`:

```powershell
py scripts/process_video.py "<caminho_do_video>" --output-dir ./show_it_once_output
```

Se o ambiente nao tiver o script disponivel no caminho relativo, localize-o na pasta da skill ou execute manualmente:

1. Extraia os frames de mudanca de cena com `ffmpeg` usando o filtro `select='gt(scene,0.10)',showinfo` para obter o timestamp exato de cada mudanca visual.
2. Extraia e transcreva o audio com timestamps usando `whisper` (ou `faster-whisper`).
3. Leia o relatorio `timeline.md` gerado e inspecione visualmente os frames extraidos em `./show_it_once_output/frames/` para compreender cada acao realizada na tela junto com a intencao falada pelo usuario.

### Passo 2: Apresentar o Entendimento e Fazer no Maximo 3 Perguntas

Nao gere a skill final imediatamente sem antes validar as variaveis da tarefa. Apresente ao usuario um resumo estruturado e direto:

1. Liste o passo a passo compreendido sob o titulo **"Aqui esta o que eu vi voce fazer:"** (Passo 1, Passo 2, Passo 3...), combinando a acao visual com o motivo explicado na voz.
2. Identifique gargalos no video onde cliques manuais no navegador podem ser substituidos por caminhos mais rapidos (ex: conexoes MCP ativas, chamadas diretas de API, CLI ou download direto de URL em vez de navegar por varias paginas).
3. Faca **no maximo 3 perguntas diretas** para fechar lacunas essenciais, priorizando:
   - O que muda toda vez que essa tarefa roda (parametros, datas, nomes de arquivos ou entradas)?
   - Qual caminho otimizado o usuario prefere caso haja uma API/conector disponivel para substituir cliques manuais?
   - Quais acoes exigem revisao ou aprovacao antes de finalizar?

Aguarde a resposta do usuario antes de prosseguir para o Passo 3.

### Passo 3: Otimizar e Gerar a Nova Skill

Com as respostas do usuario em maos, crie a nova skill dedicada para aquela tarefa especifica:

1. **Substitua cliques frageis por execucao direta**:
   - Se uma etapa envolve buscar dados ou interagir com um app ja conectado via MCP (Slack, Gmail, Notion, GitHub, Google Drive, Linear), use a ferramenta nativa em vez de abrir o navegador.
   - Se uma etapa envolve baixar um arquivo ou consultar dados publicos apos clicar em varias telas, use requisicao direta (`curl`, Python `requests` ou CLI oficial).
   - Mantenha automacao de navegador (Playwright / Computer Use) apenas para etapas que realmente exigem interface grafica.

2. **Inclua Travas de Seguranca Obrigatorias (Human-in-the-Loop)**:
   - Adicione uma regra explicita na skill gerada exigindo confirmacao do usuario antes de qualquer acao irreversivel ou sensivel: enviar e-mails ou mensagens, publicar conteudos, realizar pagamentos ou compras, alterar permissoes ou deletar arquivos e registros.

3. **Salve a estrutura completa**:
   - Crie o arquivo `SKILL.md` da nova tarefa (e scripts auxiliares em `scripts/`, se aplicavel) na pasta de skills do ambiente (ex: `.claude/skills/<nome-da-tarefa>/SKILL.md`) ou utilize a ferramenta de salvamento de skills disponivel.

### Passo 4: Execucao Supervisionada (Teste Ao Vivo e Auto-Correcao)

Logo apos criar a skill, proponha ou execute o primeiro teste supervisionado enquanto o usuario acompanha:

1. Execute o fluxo da nova skill passo a passo em modo visivel ou detalhado.
2. Caso qualquer seletor, comando, URL ou etapa falhe durante a execucao, diagnostique o erro imediatamente, corrija o `SKILL.md` ou o script correspondente e valide novamente ate que a execucao termine sem erros.
3. Respeite rigorosamente a trava de seguranca antes de disparar a acao final (como enviar, postar, pagar ou deletar).

### Passo 5: Configurar Execucao Agendada (Opcional - Always-On)

Pergunte ao usuario se ele deseja deixar a tarefa rodando automaticamente em segundo plano e configure uma das duas opcoes conforme a necessidade:

1. **Modo Local (Computador Acordado com Navegador)**:
   - Ideal quando a tarefa depende de sessao local do navegador ou arquivos locais.
   - Configure via `crontab` (Linux/macOS), `launchd` (macOS) ou Agendador de Tarefas (Windows) chamando o CLI do agente com a nova skill.
   - Avise que o computador precisa estar ligado e desbloqueado no horario agendado.

2. **Modo Nuvem (Laptop Fechado via Apps Conectados)**:
   - Ideal quando a tarefa usa apenas APIs, scripts e conectores MCP.
   - Configure via GitHub Actions (`schedule` cron) ou agendador em nuvem executando o fluxo de forma autonoma e enviando solicitacoes de aprovacao (via Slack, Telegram ou e-mail) antes de acoes sensiveis.

## Armadilhas Comuns e Como Evitar

- **Copiar cliques cegamente sem entender o motivo**: Sempre priorize o que o usuario disse no audio para entender a regra de negocio por tras do clique. Se o usuario clicou em 5 filtros apenas para achar o relatorio de hoje, automatize a busca direta pela data de hoje.
- **Extrair centenas de frames repetidos**: Nunca extraia todos os frames do video (como 30 fps), pois isso estoura a janela de contexto. Use sempre deteccao de mudanca de cena (`scene > 0.10`) limitada aos momentos em que a tela realmente muda.
- **Fazer perguntas demais**: Limite-se estritamente a no maximo 3 perguntas no Passo 2 para manter a experiencia rapida e fluida.
- **Executar acoes destrutivas no teste inicial**: Durante o Passo 4, pare sempre antes do envio, pagamento ou exclusao real e mostre um preview do que sera executado para o usuario aprovar.

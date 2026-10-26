# Biblioteca de Skills

Uma coleção de skills reutilizáveis para ensinar agentes de IA a executar tarefas com mais contexto e consistência.

## Skills disponíveis

| Skill | O que faz | Download |
| --- | --- | --- |
| [Show It Once](skills/show-it-once/SKILL.md) | Transforma uma gravação de tela narrada em uma skill reutilizável. | [Baixar ZIP da versão mais recente](https://github.com/Just-mpm/biblioteca-de-skills/releases/latest/download/show-it-once.zip) |

O link de download fica ativo quando uma Release publicada contém um arquivo chamado exatamente `show-it-once.zip`.

## Instalação

1. Baixe o ZIP da skill.
2. Extraia a pasta `show-it-once`.
3. Coloque essa pasta no diretório de skills reconhecido pelo seu agente de IA.

O local de instalação varia conforme o agente. Mantenha o `SKILL.md` e a pasta `scripts` juntos.

## Requisitos da Show It Once

- Python 3.
- FFmpeg instalado e disponível no PATH. No Windows, instale com `winget install Gyan.FFmpeg`.
- Para transcrever a narração: `faster-whisper` ou `openai-whisper` instalado. No Windows, use `py -m pip install faster-whisper`; em outros sistemas, use `python3 -m pip install faster-whisper`.
- A primeira transcrição pode baixar o modelo de voz e precisa de conexão com a internet. Se falhar, o relatório visual ainda será gerado com um aviso.

## Adicionar uma skill

Crie uma pasta em `skills/<nome-da-skill>/`, coloque nela o `SKILL.md` e os arquivos auxiliares necessários e adicione uma linha à tabela acima. Para gerar o ZIP da primeira skill no Windows, execute `./tools/build-release.ps1` no PowerShell; o arquivo será salvo em `dist/show-it-once.zip`.

## Publicar uma nova versão

1. Execute `./tools/build-release.ps1` no PowerShell.
2. Crie uma Release no GitHub com uma nova tag de versão, começando por `v1.0.0`.
3. Anexe `dist/show-it-once.zip` à Release.

O endereço para colocar na descrição do YouTube será:

```text
https://github.com/Just-mpm/biblioteca-de-skills/releases/latest/download/show-it-once.zip
```

## Licença

Ainda não definida. O repositório é público e o download é gratuito, mas não há uma licença explícita para modificar ou redistribuir o conteúdo.
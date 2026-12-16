# Lembrovidas

Aplicativo web próprio inspirado nos fluxos observados do Recordo Android (pacote `app.recordo.adhd`). Não usa a marca, os recursos gráficos, o código ou o backend do Recordo. Nenhum registro pessoal do celular foi importado.

## Referência e alcance

O APK foi copiado para a pasta de referência. Sua estrutura mostra recursos Flutter. As abas Início e Perfil foram inspecionadas por acessibilidade Android e o guia público aberto pelo próprio app foi lido e salvo em `../recordo-reference/guia.txt`. O decompilador JADX do REA não está configurado. Portanto, o levantamento não é uma leitura completa do código nem uma auditoria de todas as telas.

## Implementado

- Login com ChatGPT e banco D1 por usuário; o mesmo login acessa os registros no PC e no celular.
- Gravação com revisão otimista: conflitos entre dispositivos são bloqueados, com opção de exportar antes de recarregar.
- Captura por texto e ditado quando o navegador oferece SpeechRecognition, com revisão antes de salvar.
- Reconhecimento por regras de amanhã, depois de amanhã, datas dd/mm, horas e repetições diárias/semanais. Notas não recebem datas automaticamente.
- Tarefas e notas, detalhes, edição, conclusão, exclusão, busca, filtros, seleção em lote, data, horário, duração, lembrete e recorrência diária/semanal/mensal.
- Projetos com descrição, dez cores, progresso, filtro e foco no Início.
- Calendário de um, três ou sete dias, arraste no desktop, edição por toque no celular e destaque de sono.
- Modo foco com checklist, guia de início, timer, pausa e presets.
- Coach guiado com histórico, pesquisa, plano do dia, primeiro passo e memórias explícitas. Usa regras locais, não um modelo de IA.
- Personalidades, contexto, dificuldades, memórias editáveis, sono, tema claro/escuro.
- Rotinas prontas de mover pendências, planejar e começar; horários, dias, pausa, execução manual e histórico no Coach. Rodam com app aberto e recuperam a execução de hoje ao reabrir.
- Lembretes no navegador com app aberto, sujeitos à permissão e disponibilidade da API de notificações.
- Exportação/restauração JSON validada, importação de títulos de CSV Todoist e exportação de calendário ICS.

## Diferenças e dependências pendentes

- IA conversacional, captura inteligente de imagens, pesquisa semântica, planos personalizados e automações em linguagem natural precisam de um serviço de IA e credencial. Não há respostas de IA simuladas.
- Sincronização de Google Agenda, feed privado contínuo, Telegram e MCP precisam de implementações próprias e contas/conexões autorizadas.
- Push e execução de rotinas com navegador fechado precisam de agendador e serviço de push.
- Compartilhamento colaborativo de projetos ainda não implementado. O Site permanece privado para o proprietário.
- Widgets de Android e Apple Health/Health Connect não são recursos nativos de um site; requerem aplicativo ou ponte nativa.
- Preferências de contexto e dificuldades estão armazenadas; o coach guiado usa somente o tom selecionado e comandos simples, sem adaptação profunda.
- CSV importa títulos, não prazos nem projetos. ICS é exportação estática, não sincronização.

## Verificação

`node --test app/model.test.mjs` verifica captura, recorrência sem duplicação, fim de mês, movimentação de pendências e sono. `node node_modules/typescript/bin/tsc --noEmit` verifica tipos. Build através do helper Sites. Teste manual de captura, persistência após recarga, projetos e layout responsivo na prévia local.

## Desenvolvimento

`npm run dev`. Autenticação local de teste: `/signin-with-chatgpt?return_to=/`. O ambiente local usa identidade e banco separados da produção.

As migrações em `drizzle/` são aplicadas pelo Sites na publicação. Segredos nunca devem ser adicionados ao código ou ao navegador.

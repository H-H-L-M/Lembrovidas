# Lembrovidas

O Lembrovidas ajuda a organizar tarefas, ideias, projetos e momentos de foco em um espaço tranquilo. As informações são vinculadas à conta da pessoa e podem ser acessadas no computador e no celular.

## O que você pode fazer

- Registrar tarefas e anotações por texto ou ditado, quando o navegador oferecer reconhecimento de voz.
- Organizar tarefas com data, horário, duração, lembrete, repetição e etapas.
- Criar projetos com descrição, cor e acompanhamento de progresso.
- Planejar o dia em uma agenda de um, três ou sete dias e organizar tarefas por projeto.
- Usar o modo de foco com cronômetro, pausas e lista de etapas.
- Conversar com o orientador guiado, que ajuda a organizar ideias com regras locais e os registros da pessoa.
- Configurar preferências de contexto, dificuldades, memórias, sono e aparência clara ou escura.
- Criar rotinas para organizar pendências, planejar o dia e começar tarefas.
- Receber lembretes no navegador enquanto o aplicativo estiver aberto e as notificações estiverem permitidas.
- Exportar ou restaurar cópias dos dados no formato JSON, importar títulos de CSV do Todoist e exportar tarefas para calendário no formato ICS.

## Dados e sincronização

O acesso é feito com a conta ChatGPT. Os registros ficam associados à pessoa e são sincronizados pelo banco de dados do projeto. A prévia local usa uma identidade e um banco separados da versão publicada.

As notificações dependem da permissão e do suporte do navegador. As rotinas automáticas são executadas enquanto o aplicativo está aberto. A exportação ICS é uma cópia do calendário, sem sincronização contínua.

## Recursos que ainda não estão disponíveis

- O orientador guiado usa regras locais; ainda não há conversa com inteligência artificial, pesquisa semântica ou análise de imagens.
- Sincronização com Google Agenda, Telegram e outros serviços ainda depende de integrações e autorizações próprias.
- Notificações enviadas com o aplicativo fechado precisam de um serviço de envio e agendamento.
- Projetos colaborativos, widgets de celular e integração com Apple Health ou Health Connect ainda não estão implementados.

## Executar localmente

Requisitos: Node.js `22.13.0` ou posterior e as dependências do projeto instaladas.

```sh
npm run dev
```

O ambiente local usa identidade e banco separados da versão publicada. A rota de entrada para desenvolvimento é `/signin-with-chatgpt?return_to=/`.

Para gerar a versão de produção:

```sh
npm run build
```

## Organização do projeto

```text
.
├── app/         Telas, regras e rotas do aplicativo
├── components/  Componentes reutilizáveis da interface
├── db/          Conexão e estrutura do banco de dados
├── drizzle/     Migrações do banco de dados
├── public/      Ícones e arquivos públicos
└── worker/      Configuração do serviço de execução
```

## Tecnologias

Aplicativo web em React e TypeScript, com banco D1, migrações Drizzle e suporte de execução Cloudflare. O projeto usa os formatos JSON, CSV e ICS para cópias de dados, importação e exportação de calendário.

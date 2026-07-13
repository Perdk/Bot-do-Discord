// REST -> REQUISIÇÕES HTTP PARA A API
// Routes -> DEFINE AS ROTRAS DO API
const { REST, Routes } = require("discord.js");

// COLETA OS DADOS DA PASTA
const { clientId, guildId, token } = require("./token/config.json");
// IMPORTA FERRAMENTAS DO NODE
const fs = require("node:fs");
const path = require("node:path");

// ARRAY DE COMANDOS
const commands = [];

// ACESSA A PASTA DE COMANDOS - _dirname -> PASTA ATUAL
const foldersPath = path.join(__dirname, "../commands");
// LE ESSAS PASTAS
const commandFolders = fs.readdirSync(foldersPath);

// ACESSA CADA PASTA
for (const folder of commandFolders) {
  const commandsPath = path.join(foldersPath, folder);
  // LEITURA DE ARQUIVOS QUE SAO JS
  const commandFiles = fs
    .readdirSync(commandsPath)
    .filter((file) => file.endsWith(".js"));
  // // PREPARA TODOS OS COMANDOS PARA SEREM ENVIADOS AO DISCORD
  for (const file of commandFiles) {
    const filePath = path.join(commandsPath, file);
    const command = require(filePath);
    if ("data" in command && "execute" in command) {
      commands.push(command.data.toJSON());
    } else {
      console.log(
        `[AVISO] O COMANDO EM ${filePath} NÃO POSSUI A PROPRIEDADE OBRIGATÓRIA "data" OU "execute".`,
      );
    }
  }
}

// CRIA A CONEXÃO COM A API DO DISCORD E ADICIONA O TOKEN
const rest = new REST().setToken(token);

// ENVIA OS COMANDOS PARA O DISCORD
(async () => {
  try {
    console.log(`INICIANDO A ATUALIZAÇÃO DE ${commands.length} COMANDO(S)...`);

    // CADASTRA OU ATUALIZA OS COMANDOS DO SERVIDOR
    const data = await rest.put(
      Routes.applicationGuildCommands(clientId, guildId),
      { body: commands },
    );

    console.log(
      `ATUALIZAÇÃO CONCLUÍDA! ${data.length} COMANDO(S) FORAM CARREGADOS.`,
    );
  } catch (error) {
    // MOSTRA O ERRO
    console.error(error);
  }
})();

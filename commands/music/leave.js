const { SlashCommandBuilder } = require("discord.js");
const { getVoiceConnection } = require("@discordjs/voice");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("leave")
    .setDescription("Bot sai da call"),

  async execute(interaction) {
    // PEGA A CONEXÃO DO SERVIDOR
    const connection = getVoiceConnection(interaction.guild.id);

    // VERIFICA SE EXISTE CONEXÃO
    if (!connection) {
      return interaction.reply("Não estou em uma call.");
    }

    // DESTRÓI A CONEXÃO
    connection.destroy();

    // RESPOSTA
    await interaction.reply("Sai da call!");
  },
};

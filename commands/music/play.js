const { SlashCommandBuilder } = require("discord.js");
const play = require("play-dl");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("play")
    .setDescription("Toca uma música")
    .addStringOption((option) =>
      option
        .setName("musica")
        .setDescription("Nome da música")
        .setRequired(true),
    ),

  async execute(interaction) {
    const musica = interaction.options.getString("musica");

    const result = await play.search(musica, {
      limit: 1,
    });

    console.log(result);

    await interaction.reply(`Resultado encontrado: ${result[0].title}`);
  },
};

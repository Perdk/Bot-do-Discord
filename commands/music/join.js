const { SlashCommandBuilder } = require("discord.js");
const { joinVoiceChannel } = require("@discordjs/voice");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("join")
    .setDescription("Bot entra na call"),

  async execute(interaction) {
    console.log("COMANDO JOIN EXECUTADO");
    const channel = interaction.member.voice.channel;
    console.log(interaction.member.voice);
    console.log(interaction.member.voice.channel);
    if (!channel) {
      return interaction.reply("Você precisa estar em uma call!");
    }
    console.log(channel);
    joinVoiceChannel({
      channelId: channel.id,
      guildId: channel.guild.id,
      adapterCreator: channel.guild.voiceAdapterCreator,
    });

    await interaction.reply("Entrei na call!");
  },
};

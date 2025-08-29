const { SlashCommandBuilder, PermissionFlagsBits } = require("discord.js");
const config = require("../../config.json");

module.exports = {
  data: new SlashCommandBuilder()
    .setName("setup")
    .setDescription("Set the Join-to-Create VC system")
    .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),

  async execute(interaction, client) {
    await interaction.reply({
      content: `✅ The Join-to-Create VC is set to <#${config.joinToCreateChannelId}>`,
      ephemeral: true
    });
  }
};

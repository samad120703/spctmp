import { EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle } from "discord.js";

export function createPanel(client) {
  const embed = new EmbedBuilder()
    .setColor("#5865F2")
    .setTitle("🎛 Voice Channel Control Panel")
    .setDescription("Manage this voice channel with the buttons below.")
    .setThumbnail(client.user.displayAvatarURL({ extension: "gif", size: 256 }))
    .addFields(
      { name: "👑 Owner", value: "The person who created this VC" },
      { name: "⚡ Features", value: "Mute all, Rename VC, Lock/Unlock, etc." }
    )
    .setFooter({ text: "VC Bot", iconURL: client.user.displayAvatarURL() });

  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder().setCustomId("mute_all").setLabel("Mute All").setStyle(ButtonStyle.Danger),
    new ButtonBuilder().setCustomId("unmute_all").setLabel("Unmute All").setStyle(ButtonStyle.Success),
    new ButtonBuilder().setCustomId("lock").setLabel("Lock VC").setStyle(ButtonStyle.Secondary),
    new ButtonBuilder().setCustomId("unlock").setLabel("Unlock VC").setStyle(ButtonStyle.Secondary)
  );

  return { embeds: [embed], components: [row] };
}

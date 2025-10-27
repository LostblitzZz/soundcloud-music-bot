const { getVoiceConnection } = require('@discordjs/voice');

module.exports = {
	name: 'hop',
	description: 'Hentikan pemutaran musik dan keluar dari voice channel',
	execute(message, args) {
		const connection = getVoiceConnection(message.guild.id);
		if (connection) {
			connection.destroy();
			message.reply('🛑 Wes entek lagune!');
		} else {
			message.reply('⚠️ Bot e TURU!');
		}
	}
};

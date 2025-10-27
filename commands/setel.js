const scdl = require('soundcloud-downloader').default;
const {
  joinVoiceChannel,
  createAudioPlayer,
  createAudioResource,
  AudioPlayerStatus
} = require('@discordjs/voice');

module.exports = {
  name: 'setel',
  description: 'Putar lagu dari SoundCloud berdasarkan judul',
  async execute(message, args) {
    // Validasi input
    if (!args.length) return message.reply('❗ Tulis judul lagu dulu dong!');
    if (!message.member.voice.channel) return message.reply('❗ Join voice dulu!');

    const query = args.join(' ').replace(/[^\w\s]/gi, '');

    try {
      // Validasi SoundCloud Client ID
      const clientId = process.env.SOUNDCLOUD_CLIENT_ID;
      if (!clientId) {
        return message.reply('❌ Error (101)');
      }

      // Cari lagu
      const results = await scdl.search({ query, resourceType: 'tracks', limit: 1 });

      if (!results || !results.collection || results.collection.length === 0) {
        return message.reply('❌ Lagune raono cok!');
      }

      const track = results.collection[0];
      const trackUrl = track.permalink_url;

      // Download dan putar
      const stream = await scdl.download(trackUrl, clientId);
      const resource = createAudioResource(stream);
      const player = createAudioPlayer();

      const connection = joinVoiceChannel({
        channelId: message.member.voice.channel.id,
        guildId: message.guild.id,
        adapterCreator: message.guild.voiceAdapterCreator,
      });

      player.play(resource);
      connection.subscribe(player);

      // Hentikan jika selesai
      player.on(AudioPlayerStatus.Idle, () => {
        connection.destroy();
      });

      return message.reply('🎵 Muter: **${track.title}**');
    } catch (err) {
      console.error('🔥 Error!:', err);
      return message.reply('Error!.');
    }
  }
};
require('dotenv').config();
const { Client, GatewayIntentBits, Collection } = require('discord.js');
const fs = require('fs');
const path = require('path');

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent, GatewayIntentBits.GuildVoiceStates] });

client.commands = new Collection();
const commandFiles = fs.readdirSync('./commands').filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
	const command = require(`./commands/${file}`);
	client.commands.set(command.name, command);
}

client.on('ready', () => {
	console.log(`✅ Bot siap sebagai ${client.user.tag}`);
});

client.on('messageCreate', async message => {
	if (!message.content.startsWith('!') || message.author.bot) return;

	const args = message.content.slice(1).trim().split(/ +/);
	const commandName = args.shift().toLowerCase();

	if (!client.commands.has(commandName)) return;

	try {
		await client.commands.get(commandName).execute(message, args);
	} catch (error) {
		console.error(error);
		message.reply('Terjadi error saat menjalankan perintah!');
	}
});

client.login(process.env.DISCORD_TOKEN);

SoundCloud Music Bot

A Discord bot that plays songs from SoundCloud directly in voice channels.
Features include interactive commands, a queue system, and full playback control.
Built using Node.js, discord.js, and @discordjs/voice.

Features

Play songs from SoundCloud by name or URL

Search and stream music directly from SoundCloud

Queue system for multiple songs

Full playback control: play, pause, resume, skip, stop

Auto leave when playback finishes

Adjustable volume

Supports Discord Slash Commands

Technologies

Node.js

discord.js

@discordjs/voice

SoundCloud API

Installation

Clone the repository

git clone https://github.com/LostblitzZz/soundcloud-music-bot.git


Navigate to the project folder

cd soundcloud-music-bot


Install dependencies

npm install


Create a .env file in the project root

DISCORD_TOKEN=your_discord_bot_token
SOUNDCLOUD_CLIENT_ID=your_soundcloud_client_id
PREFIX=/


Run the bot

node index.js

Example Commands
Command	Description
/play [title/URL]	Plays a song from SoundCloud
/pause	Pauses the current playback
/resume	Resumes the paused playback
/skip	Skips to the next song
/queue	Displays the current song queue
/stop	Stops the music and leaves the voice chat
Contributing

Contributions are welcome!
To contribute:

Fork this repository

Create a new feature branch (git checkout -b feature-name)

Commit your changes (git commit -m "Add new feature")

🇮🇩 SoundCloud Music Bot

Bot Discord yang dapat memutar lagu dari SoundCloud langsung di voice chat.
Memiliki command interaktif, sistem antrian lagu, dan kontrol pemutaran lengkap.
Dibangun menggunakan Node.js, discord.js, dan @discordjs/voice.

Fitur

Memutar lagu dari SoundCloud dengan nama atau URL

Mencari dan memutar lagu langsung dari SoundCloud

Sistem antrian lagu (queue)

Kontrol pemutaran: play, pause, resume, skip, stop

Auto leave ketika pemutaran selesai

Pengaturan volume

Mendukung Slash Command terbaru dari Discord

Teknologi

Node.js

discord.js

@discordjs/voice

SoundCloud API

Cara Instalasi

Clone repositori

git clone https://github.com/LostblitzZz/soundcloud-music-bot.git


Masuk ke direktori proyek

cd soundcloud-music-bot


Install dependencies

npm install


Buat file .env di direktori utama

DISCORD_TOKEN=token_bot_discord_kamu
SOUNDCLOUD_CLIENT_ID=id_client_soundcloud_kamu
PREFIX=/


Jalankan bot

node index.js

- Contoh Command
Command	Deskripsi
/play [judul/URL]	Memutar lagu dari SoundCloud
/pause	Menjeda lagu yang sedang diputar
/resume	Melanjutkan lagu yang dijeda
/skip	Melewati lagu saat ini
/queue	Menampilkan daftar antrian lagu
/stop	Menghentikan musik dan keluar dari voice chat
Kontribusi

Kontribusi sangat terbuka untuk siapa pun.
Langkah-langkah:

Fork repositori ini

Buat branch baru (git checkout -b fitur-anda)

Commit perubahan (git commit -m "Menambahkan fitur baru")

Push ke branch (git push origin fitur-anda)

Buat Pull Request
Push to your branch (git push origin feature-name)

Create a Pull Request

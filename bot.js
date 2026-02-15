const mineflayer = require("mineflayer");
const http = require('http');

// --- KONFIGURACJA SERWERA HTTP (dla Render) ---
const PORT = process.env.PORT || 10000; // Render ustawia port w zmiennej środowiskowej PORT

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Minecraft Bot is running.\n');
});

server.listen(PORT, () => {
  console.log(`Serwer HTTP działa na porcie ${PORT} - to dla Render.`);
});
// --- KONIEC KONFIGURACJI SERWERA ---


// --- KOD BOTA MINECRAFT ---

// Funkcja generująca losową 6-cyfrową liczbę
function generateRandomId() {
  return Math.floor(100000 + Math.random() * 900000);
}

// Konfiguracja bota
function createBotConfig() {
  return {
    host: "inkmc.pl",
    port: 25565,
    username: "RNSER_ID" + generateRandomId(),
    version: "1.20.1",
    auth: 'offline',
    timeout: 30000,
    hideErrors: true
  };
}

const MESSAGE = "Masowa rekrutacja do RNSER | wymagania 12/13 lat | pvp 6/10 | dc i dobre mikro | msg";
const INTERVAL_SECONDS = 5;
let reconnectTimeout;

// Funkcja do tworzenia bota
function createBot() {
  if (reconnectTimeout) {
    clearTimeout(reconnectTimeout);
  }

  const config = createBotConfig();
  console.log(`[${new Date().toISOString()}] Łączenie jako ${config.username}...`);
  
  const bot = mineflayer.createBot(config);
  let chatInterval;
  
  bot.on("login", () => {
    console.log(`[${new Date().toISOString()}] ✅ Połączono jako ${config.username}`);
    
    chatInterval = setInterval(() => {
      bot.chat(MESSAGE);
    }, INTERVAL_SECONDS * 1000);
  });

  bot.on("kicked", (reason) => {
    console.log(`[${new Date().toISOString()}] ❌ Bot ${config.username} został wyrzucony: ${reason}`);
    clearInterval(chatInterval);
    reconnectTimeout = setTimeout(createBot, 10000);
  });

  bot.on("error", (err) => {
    console.log(`[${new Date().toISOString()}] ❌ Błąd bota ${config.username}: ${err.message}`);
    clearInterval(chatInterval);
    reconnectTimeout = setTimeout(createBot, 10000);
  });

  bot.on('end', () => {
    console.log(`[${new Date().toISOString()}] 🔌 Bot ${config.username} został rozłączony. Ponowne łączenie za 10 sekund...`);
    clearInterval(chatInterval);
    reconnectTimeout = setTimeout(createBot, 10000);
  });
}

// Uruchomienie bota
createBot();

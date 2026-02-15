const mineflayer = require("mineflayer");

// Funkcja generująca losową 6-cyfrową liczbę
function generateRandomId() {
  return Math.floor(100000 + Math.random() * 900000);
}

// Konfiguracja bota
function createBotConfig() {
  return {
    host: "inkmc.pl",
    port: 25565,
    username: "RNSER_ID" + generateRandomId(), // Losowa nazwa z 6 cyframi
    version: "1.20.1",
    auth: 'offline',
    timeout: 30000,
    hideErrors: true // Ukryj standardowe błędy, pokażemy tylko nasze
  };
}

const MESSAGE = "Masowa rekrutacja do RNSER | wymagania 12/13 lat | pvp 6/10 | dc i dobre mikro | msg";
const INTERVAL_SECONDS = 5; // Interwał co 5 sekund

// Funkcja do tworzenia bota
function createBot() {
  const config = createBotConfig();
  console.log(`Łączenie jako ${config.username}...`);
  
  const bot = mineflayer.createBot(config);
  let chatInterval;
  
  bot.on("login", () => {
    console.log(`✅ Połączono jako ${config.username}`);
    
    // Wysyłaj wiadomość co 5 sekund
    chatInterval = setInterval(() => {
      bot.chat(MESSAGE);
    }, INTERVAL_SECONDS * 1000);
  });

  bot.on("kicked", (reason) => {
    console.log(`❌ Bot ${config.username} został wyrzucony: ${reason}`);
    clearInterval(chatInterval); // Zatrzymaj interwał
    setTimeout(createBot, 5000); // Spróbuj połączyć się ponownie po 5 sekundach
  });

  bot.on("error", (err) => {
    console.log(`❌ Błąd bota ${config.username}: ${err.message}`);
    clearInterval(chatInterval); // Zatrzymaj interwał
    setTimeout(createBot, 5000); // Spróbuj połączyć się ponownie po 5 sekundach
  });

  bot.on('end', () => {
    console.log(`🔌 Bot ${config.username} został rozłączony. Ponowne łączenie...`);
    clearInterval(chatInterval); // Zatrzymaj interwał
    setTimeout(createBot, 5000); // Spróbuj połączyć się ponownie po 5 sekundach
  });
}

// Uruchomienie bota
createBot();

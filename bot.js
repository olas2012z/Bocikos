const mineflayer = require("mineflayer");

// Zaktualizowana konfiguracja dla serwera Inkmc.pl
const CONFIG = {
  host: "inkmc.pl", // Adres serwera
  port: 25565,      // Standardowy port Minecrafta
  username: "RNSER_RekrutacjaBot",
  version: "1.20.1", // Zaktualizowano do wersji 1.20.1
  auth: 'offline',  // Ustawienie dla trybu offline
  timeout: 60000,   // Zwiększony czas oczekiwania na połączenie (60 sekund)
  hideErrors: false // Pokaż pełne błędy do diagnostyki
};

const MESSAGE = "Masowa rekrutacja do RNSER | wymagania 12/13 lat | pvp 6/10 | dc i dobre mikro | msg";
const EVERY_MINUTES = 10; // co ile minut

// Funkcja do tworzenia bota
function createBot() {
  console.log("Próba połączenia z serwerem...");
  const bot = mineflayer.createBot(CONFIG);
  
  bot.on("login", () => {
    console.log("✅ Bot zalogowany na serwerze!");
    
    // Czekamy 5 sekund przed wysłaniem pierwszej wiadomości
    setTimeout(() => {
      bot.chat(MESSAGE);
      console.log("📣 Wysłano pierwsze ogłoszenie.");
    }, 5000);

    // Ustawiamy interwał co 10 minut
    setInterval(() => {
      bot.chat(MESSAGE);
      console.log("📣 Wysłano ogłoszenie.");
    }, EVERY_MINUTES * 60 * 1000);
  });

  bot.on("kicked", (reason, loggedIn) => {
    console.log("❌ Bot został wyrzucony:", reason);
    if (loggedIn) {
      console.log("Próba ponownego połączenia za 30 sekund...");
      setTimeout(createBot, 30000);
    }
  });

  bot.on("error", (err) => {
    console.log("⚠️ Błąd bota:", err.message);
    console.log("Sprawdź:");
    console.log("1. Czy serwer inkmc.pl jest online?");
    console.log("2. Czy używasz prawidłowego portu?");
    console.log("3. Czy Twoja sieć nie blokuje połączeń?");
    
    // W przypadku błędu, spróbuj ponownie połączyć po 30 sekundach
    setTimeout(createBot, 30000);
  });

  // Dodatkowe zdarzenie do obsługi rozłączenia
  bot.on('end', () => {
    console.log("🔌 Bot został rozłączony. Próba ponownego połączenia za 30 sekund...");
    setTimeout(createBot, 30000);
  });
}

// Uruchomienie bota
createBot();
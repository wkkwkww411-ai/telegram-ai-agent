require('dotenv').config();

const TelegramBot = require('node-telegram-bot-api');

const token = process.env.BOT_TOKEN;

if (!token) {
    console.log("❌ BOT_TOKEN missing!");
    process.exit(1);
}

const bot = new TelegramBot(token, {
    polling: {
        interval: 1000,
        autoStart: true
    }
});

console.log("✅ Bot is running...");

bot.on('message', (msg) => {
    bot.sendMessage(msg.chat.id, "🔥 Bot is working!");
});

require('dotenv').config();
const TelegramBot = require('node-telegram-bot-api');
const simi = require('node-simipro');
const fs = require('fs-extra');
const langText = require('./lang');
const allLang = require('./all_lang.json');
const { log } = require('./log');

const token = process.env.BOT_TOKEN;
if (!token) {
  console.error('Error: BOT_TOKEN not set in environment variables.');
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

const dbFile = './db.json';
let db = fs.existsSync(dbFile) ? fs.readJsonSync(dbFile) : {};

log('info', 'Bot starting...');

bot.getMe()
  .then((botInfo) => {
    log('info', `Bot started as @${botInfo.username}`);
  })
  .catch((err) => {
    log('error', `Failed to start bot: ${err.message}`);
    process.exit(1);
  });

function setLanguage(userId, lang) {
  db[userId] = lang;
  fs.writeJsonSync(dbFile, db, { spaces: 2 });
  log('info', `Set language for user ${userId} to ${lang}`);
}

function getLanguage(userId) {
  return db[userId] || 'en';
}

async function sendReply(chatId, replyToMsgId, text) {
  log('reply', `Replying in chat ${chatId} to message ${replyToMsgId}: ${text}`);
  return bot.sendMessage(chatId, text, { reply_to_message_id: replyToMsgId });
}

bot.on('polling_error', (error) => {
  log('error', `Polling error: ${error.message}`);
});

bot.on('webhook_error', (error) => {
  log('error', `Webhook error: ${error.message}`);
});

bot.on('error', (error) => {
  log('error', `Bot error: ${error.message}`);
});

bot.onText(/^\/(start|help)/, async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const lang = getLanguage(userId);
  log('command', `Command /start or /help received from user ${userId} in chat ${chatId}`);
  try {
    await sendReply(chatId, msg.message_id, langText.start[lang]);
  } catch (err) {
    log('error', `Error responding to /start or /help for user ${userId}: ${err.message}`);
  }
});

bot.onText(/^\/lang (.+)/, async (msg, match) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const lang = match[1].toLowerCase();
  log('command', `Command /lang ${lang} received from user ${userId} in chat ${chatId}`);
  try {
    if (allLang.hasOwnProperty(lang)) {
      setLanguage(userId, lang);
      await sendReply(chatId, msg.message_id, langText.langSet[lang] || langText.langSet['en']);
    } else {
      const userLang = getLanguage(userId);
      log('warn', `User ${userId} tried to set unsupported language: ${lang}`);
      await sendReply(chatId, msg.message_id, langText.langInvalid[userLang]);
    }
  } catch (err) {
    log('error', `Error processing /lang command for user ${userId}: ${err.message}`);
  }
});

bot.onText(/^\/langs/, async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  log('command', `Command /langs received from user ${userId} in chat ${chatId}`);
  let langList = '🌐 Supported Languages:\n\n';
  for (const code in allLang) {
    langList += `🔹 /lang ${code} — ${allLang[code]}\n`;
  }
  try {
    await sendReply(chatId, msg.message_id, langList);
  } catch (err) {
    log('error', `Error responding to /langs for user ${userId}: ${err.message}`);
  }
});

bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const userId = msg.from.id;
  const userMsg = msg.text;
  if (!userMsg || userMsg.startsWith('/')) return;
  log('message', `Message from user ${userId} in chat ${chatId}: ${userMsg}`);
  const lang = getLanguage(userId);
  try {
    await bot.sendChatAction(chatId, 'typing');
    const response = await simi.simitalk(userMsg, lang);
    const replyText = response.success && !response.isUnknownResponse
      ? response.message
      : langText.unknown[lang];
    await sendReply(chatId, msg.message_id, replyText);
  } catch (err) {
    log('error', `Error replying to message from user ${userId}: ${err.message}`);
    await sendReply(chatId, msg.message_id, langText.error[lang]);
  }
});

/**
 * Language text for the bot
 * Add your language here
 * Use the format: {key: value}
 * key is the message key
 * value is the message text in the specified language
 * Use the language code as the key for the language object
 */

const lang = {
  start: {
    en: `👋 Hello!
I am an AI chatbot. Just send me a message and I’ll reply intelligently.

🔄 To change language:
➡️ /lang en — English
➡️ /lang bn — Bengali
➡️ /langs — All Supported Languages`,
    bn: `👋 হ্যালো!
আমি একটি AI চ্যাটবট। আপনি যেকোনো কিছু লিখুন, আমি উত্তর দিবো।

🔄 ভাষা পরিবর্তন করতে:
➡️ /lang en — ইংরেজি
➡️ /lang bn — বাংলা
➡️ /langs — সকল ভাষা দেখুন`
  },

  langSet: {
    en: '✅ Language set to English.',
    bn: '✅ ভাষা সেট করা হয়েছে বাংলা।'
  },

  langInvalid: {
    en: '❌ Invalid language. Use /langs to see all supported codes.',
    bn: '❌ ভুল ভাষা। /langs ব্যবহার করে সব ভাষা দেখুন।'
  },

  unknown: {
    en: '🤖 I didn’t understand!',
    bn: '🤖 আমি বুঝতে পারিনি!'
  },

  error: {
    en: '⚠️ Bot encountered an error!',
    bn: '⚠️ বটের সমস্যা হয়েছে!'
  }
};

module.exports = lang;

// @smarttarix_bot: har qanday shaxsiy xabarga "Darsni ochish" tugmali javob beradi.
// Token faqat Vercel'dagi BOT_TOKEN o‘zgaruvchisida turadi, kodga yozilmaydi.
// Brauzerda /api/bot ochilsa, bot shu manzilga ulanadi (webhook).
const crypto = require('crypto');
const SAYT = 'https://smart-tarix.vercel.app';
const KANAL = 'https://t.me/Alpomish_tukhtayev1';
const MATN = `Assalomu alaykum! 👋

SmartTarix – 6–11-sinflar uchun tarix darslari: taqdimotlar, o‘yinlar va fikrlatadigan savollar.

Pastdagi tugmani bosing va sinfingizni tanlang 👇`;

module.exports = async (req, res) => {
  const token = (process.env.BOT_TOKEN || '').trim();
  if (!token) return res.status(503).send('BOT_TOKEN hali qo‘yilmagan');
  const secret = crypto.createHash('sha256').update('smarttarix:' + token).digest('hex');
  const tg = async (method, body) => {
    const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body)
    });
    return r.json();
  };
  try {
    if (req.method !== 'POST') {
      const r = await tg('setWebhook', { url: SAYT + '/api/bot', secret_token: secret, allowed_updates: ['message'] });
      return res.status(r.ok ? 200 : 502).send(r.ok ? 'Bot ulandi' : 'Bot ulanmadi: ' + r.description);
    }
    if (req.headers['x-telegram-bot-api-secret-token'] !== secret) return res.status(403).send('');
    const m = req.body && req.body.message;
    if (m && m.chat && m.chat.type === 'private') {
      const r = await tg('sendMessage', {
        chat_id: m.chat.id, text: MATN,
        reply_markup: { inline_keyboard: [
          [{ text: '📚 Darsni ochish', web_app: { url: SAYT } }],
          [{ text: '📢 Kanalimiz', url: KANAL }]
        ] }
      });
      if (!r.ok) console.error('sendMessage:', r.description);
    }
    return res.status(200).send('');
  } catch (e) {
    console.error('bot xatosi:', e.name);
    return res.status(req.method === 'POST' ? 200 : 502).send('Telegram bilan aloqa bo‘lmadi');
  }
};

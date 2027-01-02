// Matnni ovozga aylantiradi. Bepul model ishlatiladi, javob mp3.
const { ruxsat, gw } = require('./_u');
const MODEL = process.env.OVOZ_MODEL || 'fish-audio/s3-pro-free';
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (!ruxsat(req, res, 40)) return;
  const t = String(req.body?.t || '').slice(0, 500).trim();
  if (t.length < 2) return res.status(400).json({ xato: 'Matn bo‘sh' });
  try {
    const r = await gw(req, 'speech', MODEL, { text: t, outputFormat: 'mp3', ...(process.env.OVOZ_ID ? { voice: process.env.OVOZ_ID } : {}) });
    if (!r.ok) { console.error('ovoz', r.status, (await r.text()).slice(0, 300)); return res.status(502).json({ xato: 'Ovoz chiqmadi' }) }
    const a = Buffer.from((await r.json()).audio || '', 'base64');
    if (a.length < 500) return res.status(502).json({ xato: 'Ovoz chiqmadi' });
    res.setHeader('content-type', 'audio/mpeg'); res.setHeader('cache-control', 'no-store'); res.end(a);
  } catch (e) { console.error('ovoz', e.name); res.status(502).json({ xato: 'Ovoz chiqmadi' }) }
};

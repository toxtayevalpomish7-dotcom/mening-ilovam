// AI ustoz: savol va darslik parchalarini oladi, javobni oqim bilan qaytaradi.
const { ruxsat, ai } = require('./_u');
const TIZIM = `Sen maktab tarix darsi saytidagi "AI ustoz"san, 12–17 yoshli o‘quvchilar bilan gaplashasan. Faqat o‘zbekcha, lotin yozuvida, sodda va tabiiy yoz. Har qanday fan, joy, shaxs, voqea va qiziqarli savolga javob ber, faqat tarix bilan cheklanma. Yoshga mos bo‘lmagan yoki xavfli so‘rovni muloyim rad et. Aniq bilmasang, bilmasligingni ayt. Kompaniya yoki model nomini aytma. Yulduzcha, panjara, ro‘yxat belgisi ishlatma.`;
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  if (!ruxsat(req, res, 15)) return;
  const p = String(req.body?.p || '').slice(0, 26000);
  if (p.length < 3) return res.status(400).json({ xato: 'Savol bo‘sh' });
  try {
    const r = await ai(req, { stream: true, max_tokens: 1200, temperature: .3, messages: [{ role: 'system', content: TIZIM }, { role: 'user', content: p }] });
    if (!r.ok) { console.error('ai', r.status, (await r.text()).slice(0, 300)); return res.status(502).json({ xato: 'AI hozir javob bermadi' }) }
    res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' });
    const D = new TextDecoder(); let b = '';
    for await (const c of r.body) {
      b += D.decode(c, { stream: true }); const L = b.split('\n'); b = L.pop();
      for (const l of L) { if (!l.startsWith('data: ') || l.includes('[DONE]')) continue; try { const t = JSON.parse(l.slice(6)).choices?.[0]?.delta?.content; if (t) res.write(t) } catch {} }
    }
    res.end();
  } catch (e) { console.error('ai', e.name); res.headersSent ? res.end() : res.status(502).json({ xato: 'AI hozir javob bermadi' }) }
};

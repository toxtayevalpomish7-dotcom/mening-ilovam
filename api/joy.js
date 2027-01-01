// Yozilgan so‘zdan aniq joyni topadi: inglizcha nomi, koordinatasi va shunga yaqin joylar.
const { ruxsat, ai, json } = require('./_u');
module.exports = async (req, res) => {
  const q = String(req.query.q || '').trim().slice(0, 120), m = String(req.query.m || '').slice(0, 120);
  if (!q) return res.status(400).json({ xato: 'So‘z bo‘sh' });
  if (!ruxsat(req, res, 25)) return;
  try {
    const r = await ai(req, { max_tokens: 1500, temperature: 0, response_format: { type: 'json_object' }, messages: [{ role: 'user', content:
`O‘quvchi maktab tarix darsida "${q}" so‘zini qidiryapti. Dars mavzusi: "${m}".
Faqat JSON qaytar:
{"ok":true,"rasm":"Wikimedia Commons’da shu narsaning o‘zini topadigan 1-4 so‘zli inglizcha qidiruv","joy":"bugun borib ko‘rsa bo‘ladigan, shu so‘zga eng mos bitta aniq obida, maydon yoki shahar markazi, o‘zbekcha nomi","wiki":"o‘sha joyning ingliz Vikipediyasidagi aniq maqola nomi","lat":0,"lon":0,"boshqa":["shu dars mavzusiga oid yana 4 ta mashhur joyning o‘zbekcha nomi"]}
Agar "${q}" o‘zi joy bo‘lsa, "joy" aynan o‘sha bo‘lsin. Odam yoki voqea bo‘lsa, u bilan bevosita bog‘liq joyni tanla. lat va lon o‘sha joydagi odam yuradigan nuqtaniki bo‘lsin. Joy aniq bo‘lmasa lat va lon null. So‘z bolalarga mos bo‘lmasa {"ok":false}.` }] });
    if (!r.ok) { console.error('joy', r.status, (await r.text()).slice(0, 300)); return res.status(502).json({ xato: 'Hozir topib bo‘lmadi' }) }
    const o = json((await r.json()).choices?.[0]?.message?.content);
    res.setHeader('cache-control', 'public, s-maxage=2592000, max-age=86400');
    res.status(200).json(o);
  } catch (e) { console.error('joy', e.name, e.message); res.status(502).json({ xato: 'Hozir topib bo‘lmadi' }) }
};

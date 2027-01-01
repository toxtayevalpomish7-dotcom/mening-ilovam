// YouTube qidiruvi. YOUTUBE_API_KEY qo‘yilsa, YouTube’ning o‘z qidiruvi ishlaydi; bo‘lmasa, AI internetdan topadi.
// Har bir video YouTube’ning rasmiy oEmbed manzilida tekshiriladi: yo‘q yoki saytda ochilmaydigani chiqmaydi.
const { ruxsat, ai } = require('./_u');
const tek = async id => { try { const r = await fetch('https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=' + id, { signal: AbortSignal.timeout(6000) }); if (!r.ok) return null; const j = await r.json(); return { id, nom: j.title, kanal: j.author_name } } catch { return null } };
module.exports = async (req, res) => {
  const q = String(req.query.q || '').trim().slice(0, 120);
  if (!q) return res.status(400).json({ xato: 'So‘z bo‘sh' });
  if (!ruxsat(req, res, 12)) return;
  try {
    let ids = []; const key = (process.env.YOUTUBE_API_KEY || '').trim();
    if (key) {
      const r = await fetch('https://www.googleapis.com/youtube/v3/search?' + new URLSearchParams({ part: 'id', type: 'video', maxResults: '12', safeSearch: 'strict', videoEmbeddable: 'true', relevanceLanguage: 'uz', q, key }));
      const j = await r.json(); if (!r.ok) console.error('yt', r.status, j.error?.message); ids = (j.items || []).map(x => x.id.videoId);
    }
    if (!ids.length) {
      const r = await ai(req, { max_tokens: 2000, temperature: 0, tool_choice: 'required',
        tools: [{ type: 'vercel:parallel_search', config: { mode: 'fast', max_results: 15, source_policy: { include_domains: ['youtube.com'] }, excerpts: { max_chars_per_result: 200 } } }],
        messages: [{ role: 'user', content: `Maktab tarix darsi uchun YouTube videolarini top. Mavzu: "${q}". Bir marta qidir, avval o‘zbekcha, bo‘lmasa inglizcha yoki ruscha. Topilgan natijalardagi youtube.com/watch manzillarini o‘zgartirmasdan, har birini alohida qatorga yoz. Manzilni o‘ylab topma. Bolalarga mos bo‘lmagan narsani qidirma.` }] });
      if (!r.ok) { console.error('yt', r.status, (await r.text()).slice(0, 300)); return res.status(502).json({ xato: 'Video qidiruvi hozir ishlamadi' }) }
      const t = JSON.stringify(await r.json()); console.log('yt javob', t.slice(0, 600)); ids = [...t.matchAll(/(?:watch\?v=|youtu\.be\/|shorts\/)([\w-]{11})/g)].map(m => m[1]);
    }
    const V = (await Promise.all([...new Set(ids)].slice(0, 15).map(tek))).filter(Boolean).slice(0, 12);
    res.setHeader('cache-control', V.length ? 'public, s-maxage=1209600, max-age=86400' : 'no-store');
    res.status(200).json({ v: V });
  } catch (e) { console.error('yt', e.name, e.message); res.status(502).json({ xato: 'Video qidiruvi hozir ishlamadi' }) }
};

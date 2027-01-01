// Mavzuga qo‘shilgan materiallar. Hamma ko‘radi, lekin faqat ustoz kodi (USTOZ_KODI) bilan qo‘shiladi va o‘chiriladi.
const crypto = require('crypto');
const { put, list, del } = require('@vercel/blob');
const { handleUpload } = require('@vercel/blob/client');
const { ruxsat } = require('./_u');
const h = s => crypto.createHash('sha256').update(String(s)).digest();
const kodOk = k => { const K = (process.env.USTOZ_KODI || '').trim(); return !!K && crypto.timingSafeEqual(h(K), h(String(k || '').trim().toLowerCase())) };
const MAV = /^[pykmzdn]\d{1,2}(-\d{1,2})?$/, yol = m => 'm/' + m + '/';
const TUR = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'application/pdf', 'video/mp4', 'video/webm', 'audio/mpeg', 'audio/mp4', 'audio/wav', 'application/vnd.openxmlformats-officedocument.*', 'application/msword', 'application/vnd.ms-powerpoint', 'application/vnd.ms-excel'];
module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const m = String(req.query.m || ''); if (!MAV.test(m)) return res.status(400).json({ xato: 'Mavzu noto‘g‘ri' });
      const { blobs } = await list({ prefix: yol(m), limit: 100 });
      const L = (await Promise.all(blobs.map(b => fetch(b.url).then(r => r.ok ? r.json() : null).catch(() => null)))).filter(Boolean).sort((a, b) => a.t - b.t);
      res.setHeader('cache-control', req.query.v ? 'no-store' : 'public, s-maxage=60, stale-while-revalidate=600, max-age=0');
      return res.status(200).json({ L });
    }
    if (!ruxsat(req, res, 20)) return;
    const b = req.body || {};
    if (req.method === 'POST' && req.query.yukla) {
      const j = await handleUpload({ body: b, request: req, onBeforeGenerateToken: async (p, c) => {
        const x = JSON.parse(c || '{}'); if (!kodOk(x.kod)) throw new Error('kod'); if (!MAV.test(x.m) || !p.startsWith('f/' + x.m + '/')) throw new Error('yo‘l');
        return { allowedContentTypes: TUR, maximumSizeInBytes: 50 * 1024 * 1024, addRandomSuffix: true };
      } });
      return res.status(200).json(j);
    }
    if (!kodOk(b.kod)) return res.status(401).json({ xato: 'Ustoz kodi to‘g‘ri kelmadi' });
    if (!MAV.test(b.m || '')) return res.status(400).json({ xato: 'Mavzu noto‘g‘ri' });
    if (req.method === 'POST') {
      const url = String(b.url || '').trim().slice(0, 1000), nom = String(b.nom || '').trim().slice(0, 120), matn = String(b.matn || '').trim().slice(0, 4000);
      if (url && !/^https?:\/\//i.test(url)) return res.status(400).json({ xato: 'Havola https:// bilan boshlansin' });
      if (!url && !matn) return res.status(400).json({ xato: 'Havola, fayl yoki matn kerak' });
      const t = Date.now(), o = { id: t + '-' + crypto.randomBytes(4).toString('hex'), t, nom, url, matn, ct: String(b.ct || '').slice(0, 100), fayl: !!b.fayl };
      await put(yol(b.m) + o.id + '.json', JSON.stringify(o), { access: 'public', contentType: 'application/json', addRandomSuffix: false });
      return res.status(200).json(o);
    }
    if (req.method === 'DELETE') {
      if (!/^\d+-[0-9a-f]{8}$/.test(b.id || '')) return res.status(400).json({ xato: 'Material topilmadi' });
      const { blobs } = await list({ prefix: yol(b.m) + b.id + '.json', limit: 1 }); if (!blobs.length) return res.status(200).json({ ok: 1 });
      const o = await fetch(blobs[0].url).then(r => r.json()).catch(() => ({})); const U = [blobs[0].url];
      if (o.fayl && new URL(o.url).host === new URL(blobs[0].url).host) U.push(o.url);
      await del(U); return res.status(200).json({ ok: 1 });
    }
    res.status(405).end();
  } catch (e) { console.error('material', e.name, e.message); res.status(e.message === 'kod' ? 401 : 502).json({ xato: e.message === 'kod' ? 'Ustoz kodi to‘g‘ri kelmadi' : 'Ombor bilan aloqa bo‘lmadi' }) }
};

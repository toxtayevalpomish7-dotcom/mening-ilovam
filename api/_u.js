// Umumiy yordamchilar: so‘rov shu saytdan kelganini va tezligini tekshiradi, AI xizmatiga ulanadi.
const MODEL = process.env.AI_MODEL || 'zai/glm-5.3';
const H = new Map();
exports.ruxsat = (req, res, soni = 20) => {
  const host = req.headers.host, src = req.headers.origin || req.headers.referer || '';
  let ok = req.headers['sec-fetch-site'] === 'same-origin';
  try { ok = ok || new URL(src).host === host } catch {}
  if (!ok) { res.status(403).json({ xato: 'Faqat saytning o‘zidan' }); return false }
  const ip = String(req.headers['x-forwarded-for'] || '').split(',')[0], t = Date.now(), k = ip + req.url.split('?')[0];
  const a = (H.get(k) || []).filter(x => t - x < 60000); a.push(t); H.set(k, a); if (H.size > 5000) H.clear();
  if (a.length > soni) { res.status(429).json({ xato: 'Juda tez so‘rayapmiz. Bir daqiqadan keyin qaytamiz.' }); return false }
  return true;
};
exports.ai = (req, body) => fetch('https://ai-gateway.vercel.sh/v1/chat/completions', {
  method: 'POST', signal: AbortSignal.timeout(45000),
  headers: { authorization: 'Bearer ' + (process.env.AI_GATEWAY_API_KEY || req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN || ''), 'content-type': 'application/json' },
  body: JSON.stringify({ model: MODEL, reasoning: { enabled: false }, ...body })
});
exports.json = t => { const m = /\{[\s\S]*\}/.exec(t || ''); return m ? JSON.parse(m[0]) : {} };
// Ovoz xizmatlari: tur — 'speech' (matn → ovoz) yoki 'transcription' (ovoz → matn).
exports.gw = (req, tur, model, body) => fetch(`https://ai-gateway.vercel.sh/v4/ai/${tur}-model`, {
  method: 'POST', signal: AbortSignal.timeout(40000),
  headers: { authorization: 'Bearer ' + (process.env.AI_GATEWAY_API_KEY || req.headers['x-vercel-oidc-token'] || process.env.VERCEL_OIDC_TOKEN || ''), 'content-type': 'application/json', 'ai-gateway-protocol-version': '0.0.1', [`ai-${tur}-model-specification-version`]: '4', 'ai-model-id': model },
  body: JSON.stringify(body)
});

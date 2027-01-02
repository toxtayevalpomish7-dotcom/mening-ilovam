// Ovozni alohida oqimda tayyorlaydi, sahifa qotib qolmaydi. Ovoz: Gapiring (Gapi), MIT / CC BY 4.0.
import * as ort from "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.23.2/dist/ort.wasm.min.mjs";
import { Gapiring } from "./index.js";
ort.env.wasm.wasmPaths = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.23.2/dist/";
const M = {}; let N = [], band = false, hz = 0, AB = null;
const yukla = m => M[m] ??= Gapiring.load({ model: m, onProgress: (f, a, b) => postMessage({ y: 1, f, a, b }) }).catch(e => { delete M[m]; throw e });
async function yur() {
  if (band) return; band = true;
  while (N.length) {
    const q = N.shift();
    try { const g = await yukla(q.m); if (q.h !== hz) continue; if (!q.t) { postMessage({ tayyor: q.m }); continue }
      AB = new AbortController(); const t = performance.now();
      const a = await g.speak(q.t, q.m === "nano" ? { signal: AB.signal } : { voice: q.v, role: "assistant_formal", manner: "warm", signal: AB.signal });
      postMessage({ id: q.id, a, ms: performance.now() - t }, [a.buffer]);
    } catch (e) { postMessage({ id: q.id, xato: String(e?.message || e) }) }
  }
  band = false;
}
onmessage = e => { const d = e.data; if (d.toxta) { hz++; N = []; AB?.abort(); return } d.h = hz; N.push(d); yur() };

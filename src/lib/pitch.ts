/** YIN perde algılama. Sinyal zayıf ya da kararsızsa null döner. */
export function detectPitch(buf: Float32Array, sampleRate: number): number | null {
  let rms = 0;
  for (let i = 0; i < buf.length; i++) rms += buf[i] * buf[i];
  if (Math.sqrt(rms / buf.length) < 0.008) return null;

  const minHz = 38;
  const maxHz = 1200;
  const maxTau = Math.min(Math.floor(sampleRate / minHz), Math.floor(buf.length / 2) - 1);
  const minTau = Math.floor(sampleRate / maxHz);
  const w = buf.length - maxTau;
  const d = new Float32Array(maxTau + 1);
  let sum = 0;
  d[0] = 1;
  for (let tau = 1; tau <= maxTau; tau++) {
    let s = 0;
    for (let i = 0; i < w; i++) {
      const x = buf[i] - buf[i + tau];
      s += x * x;
    }
    sum += s;
    d[tau] = sum === 0 ? 1 : (s * tau) / sum;
  }

  for (let tau = minTau; tau < maxTau; tau++) {
    if (d[tau] < 0.15) {
      while (tau + 1 < maxTau && d[tau + 1] < d[tau]) tau++;
      const a = d[tau - 1];
      const b = d[tau];
      const c = d[tau + 1];
      const den = a + c - 2 * b;
      return sampleRate / (tau + (den === 0 ? 0 : (a - c) / (2 * den)));
    }
  }
  return null;
}

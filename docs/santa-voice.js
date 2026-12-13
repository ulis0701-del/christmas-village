import { matchVoiceLevel } from './voice-level.js?v=3';

// The 25 recorded greeting cues have a median of 94 Hz and 5.05 Mandarin
// syllables/sec between first and last sound. Keep natural variation inside
// each phrase. Only work on the approved mono reply, never microphone input.
const clamp = (x, min, max) => Math.min(max, Math.max(min, x));

function speechWindow(x, rate) {
  const frame = Math.round(rate / 100);
  let start = x.length, end = 0, tail = 0;
  const gaps = [];
  for (let i = 0; i < x.length; i += frame) {
    const limit = Math.min(i + frame, x.length);
    let power = 0;
    for (let j = i; j < limit; j++) power += x[j] * x[j];
    if (power > .002 ** 2 * frame) {
      if (tail && i - tail > .18 * rate) gaps.push([tail, i]);
      tail = limit;
    }
    if (power > .009 ** 2 * frame) {
      start = Math.min(start, i);
      end = limit;
    }
  }
  return { start, end, tail, gaps };
}

// Remove only the quiet middle of a long pause. Keep 67 ms on either
// side, fading the splice to avoid a click or clipping a soft consonant.
function shortenPauses(clip, gaps, rate) {
  if (!gaps.length) return clip;
  const out = clip.slice();
  const pad = Math.round(.067 * rate);
  const fade = Math.round(.006 * rate);
  let removed = 0;
  for (const [left, right] of gaps) {
    const cut = left + pad, resume = right - pad;
    for (let i = 0; i < fade; i++) {
      out[cut - removed + i] = clip[cut+i] * (1 - i/fade) + clip[resume+i] * (i/fade);
    }
    removed += resume - cut;
    out.set(clip.subarray(resume + fade), resume + fade - removed);
  }
  return out.subarray(0, clip.length - removed);
}

// A short autocorrelation at ~4 kHz is enough for a conservative register
// estimate. Reject unvoiced frames and use the median, not individual notes.
function registerRatio(x, rate) {
  const stride = Math.round(rate / 4000);
  const low = new Float32Array(Math.floor(x.length / stride));
  for (let i = 0; i < low.length; i++) {
    let sum = 0;
    for (let j = 0; j < stride; j++) sum += x[i * stride + j];
    low[i] = sum / stride;
  }
  const pitches = [];
  const hz = rate / stride;
  const min = Math.floor(hz / 220), max = Math.ceil(hz / 66);
  for (let i = 0; i + max + 128 <= low.length; i += 128) {
    let energy = 0;
    for (let j = i; j < i + 128; j++) energy += low[j] ** 2;
    if (energy < .015 ** 2 * 128) continue;
    let best = .64, lag = 0;
    for (let k = min; k <= max; k++) {
      let dot = 0, shifted = 0;
      for (let j = i; j < i + 128; j += 2) {
        dot += low[j] * low[j + k];
        shifted += low[j + k] ** 2;
      }
      const score = 2 * dot / (energy * .5 + shifted);
      if (score > best) { best = score; lag = k; }
    }
    if (lag > min && lag < max) pitches.push(hz / lag);
  }
  if (pitches.length < 7) return 1;
  pitches.sort((a, b) => a - b);
  const median = pitches[Math.floor(pitches.length / 2)];
  return clamp((95 / median) ** .64, .875, 1);
}

// Match the warmer balance of the recording. Keep the upper band audible for
// consonants. The small downward resample is constant throughout the phrase.
function warmVoice(x, rate, ratio) {
  const out = new Float32Array(Math.floor(x.length / ratio));
  const bass = 1 - Math.exp(-2 * Math.PI * 265 / rate);
  const presence = 1 - Math.exp(-2 * Math.PI * 1550 / rate);
  let body = 0, mid = 0;
  for (let i = 0; i < out.length; i++) {
    const pos = i * ratio;
    const j = Math.floor(pos);
    const value = x[j] + (pos - j) * ((x[j+1] ?? x[j]) - x[j]);
    body += bass * (value - body);
    mid += presence * (value - mid);
    out[i] = .39 * value + .61 * mid + .38 * body;
  }
  return out;
}

// Waveform-similarity overlap-add. Anchor each search to absolute time so
// errors don't accumulate. Keep the first attack and the final release intact.
function tempo(x, rate, length) {
  if (Math.abs(length - x.length) < rate * .018) return x;
  const hop = Math.round(.022 * rate);
  const radius = Math.round(.009 * rate);
  const step = Math.max(1, Math.round(rate / 6000));
  const y = new Float32Array(length);
  const fade = Float32Array.from({ length: hop }, (_, j) => .5 - .5 * Math.cos(Math.PI * j / hop));
  y.set(x.subarray(0, 2 * hop));
  for (let out = hop; out + hop < length; out += hop) {
    const size = Math.min(2 * hop, length - out);
    const center = Math.round(out * (x.length - size) / (length - size));
    const last = Math.min(x.length - size, center + radius);
    let best = -Infinity, at = center;
    for (let p = Math.max(0, center - radius); p <= last; p += step) {
      let dot = 0, power = 1e-8;
      for (let j = 0; j < hop; j += step) {
        const a = y[out+j], b = x[p+j];
        dot += a * b;
        power += a*a + b*b;
      }
      const score = 2 * dot / power - .025 * Math.abs(center - p) / radius;
      if (score > best) { best = score; at = p; }
    }
    if (out + size === length) at = x.length - size;
    for (let j = 0; j < hop; j++) y[out+j] += fade[j] * (x[at+j] - y[out+j]);
    y.set(x.subarray(at + hop, at + size), out + hop);
  }
  return y;
}

// A sentence with many fricatives can sound much closer to the mic than the
// preceding phrase. Match its broad spectral balance with one bounded gain for
// the whole phrase, never a time-varying gate on the child's consonants.
function hearthBalance(x,rate) {
  if (x.length<.34*rate) return;
  const body=x.slice();
  const k=Math.tan(Math.PI*1820/rate);
  const a0=1/(1+Math.SQRT2*k+k*k), b=k*k*a0;
  const a1=2*(k*k-1)*a0,a2=(1-Math.SQRT2*k+k*k)*a0;
  // The low-pass is applied in both directions to keep the two bands in phase.
  for(const step of [1,-1]){
    let a=0,z=0,d=0,e=0;
    for(let i=step===1?0:x.length-1; i>=0&&i<x.length; i+=step){
      const sample=body[i],filtered=b*(sample+2*a+z)-a1*d-a2*e;
      z=a;a=sample;e=d;d=filtered;body[i]=filtered;
    }
  }
  let high=0,low=0;
  for(let i=0;i<x.length;i++){
    low+=body[i]**2; high+=(x[i]-body[i])**2;
  }
  if(low<1e-5*x.length || high<low*.00016 || high>low*.45) return;
  const delta=clamp(( -22.1-10*Math.log10(high/low))*.77,-4.35,2.45);
  const gain=10**(delta/20);
  for(let i=0;i<x.length;i++) x[i]=body[i]+gain*(x[i]-body[i]);
}

export function finishSantaVoice(buffer, text, context, {matchHearth=false}={}) {
  const rate = buffer.sampleRate;
  const words = text?.match(/[\p{Script=Han}]/gu)?.length ?? 0;
  if (buffer.numberOfChannels !== 1 || rate < 16000 || rate > 96000 || buffer.length > 15 * rate) {
    return matchVoiceLevel(buffer);
  }
  const x = buffer.getChannelData(0);
  const { start, end, tail, gaps } = speechWindow(x, rate);
  const span = (end - start) / rate;
  if (span <= 0) return matchVoiceLevel(buffer);
  // Keep the same EQ for a short exclamation or a number, but don't infer
  // its duration from a character count. Always preserve the original attack.
  let samples;
  const minimumRate = words >= 7 ? 2.35 : 2.8;
  if (span < .55 || words < 4 || /[\p{Number}a-z]/iu.test(text) || words / span < minimumRate || words / span > 7.5) {
    samples = warmVoice(x, rate, 1);
  } else {
    const trimmed = x.subarray(0, tail + Math.round(.17 * rate));
    const clip = shortenPauses(trimmed, gaps, rate);
    const spoken = span - (trimmed.length - clip.length) / rate;
    const pauses = Math.min(2, text.match(/[，、,；]/gu)?.length ?? 0);
    // Leave room for the retained breaths when targeting 5.05 audible
    // syllables/sec. Never stretch an expressive sentence all the way to fit.
    const target = words / 5.12 + pauses * .055;
    // A whole line can come back syllable by syllable. Give that delivery
    // more time than an ordinary sentence, without dropping correction entirely.
    const slow = words >= 7 && words / spoken < 3.6;
    // A continuous floor avoids speeding up abruptly when a syllable crosses
    // the old slow/normal boundary. Keep space for expressive short answers.
    const seconds = matchHearth && words>=7 ?
      clamp(target,Math.max(spoken*.607,Math.min(spoken*.8,words/4.76+pauses*.032)),spoken*1.13) :
      slow ? Math.max(spoken * .63, words / 4.45) :
      clamp(target, spoken * .8, spoken * 1.13);
    const length = clip.length + Math.round((seconds - spoken) * rate);
    samples = tempo(warmVoice(clip, rate, registerRatio(clip, rate)), rate, length);
  }
  if (matchHearth) hearthBalance(samples,rate);
  // Some replies have a tiny residual noise burst at the final PCM frame.
  const fade = Math.min(samples.length, Math.round(rate * .014));
  for (let i = 0; i < fade; i++) samples[samples.length - i - 1] *= i / fade;
  const result = context.createBuffer(1, samples.length, rate);
  result.getChannelData(0).set(samples);
  return matchVoiceLevel(result, matchHearth ? .121 : undefined);
}

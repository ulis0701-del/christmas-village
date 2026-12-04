export const RECORD_RATE = 16_000;
export const MAX_RECORD_SECONDS = 10;
const frameSamples = RECORD_RATE / 100;

export function trimInitialSilence(samples, { minRms = .009, leadInSeconds = .15 } = {}) {
  const leadInSamples = Math.round(RECORD_RATE * leadInSeconds);
  const onsetEnergy = frameSamples * minRms ** 2;
  // Retain a short lead-in for soft sounds at the start of the question.
  for (let start = 0; start + frameSamples <= samples.length; start += frameSamples) {
    let energy = 0;
    for (let i = start; i < start + frameSamples; i++) energy += samples[i] * samples[i];
    if (energy > onsetEnergy) return samples.subarray(Math.max(0, start - leadInSamples));
  }
  return samples;
}

export function wavFromPcm(pcm, sampleRate) {
  const bytes = new Uint8Array(44 + pcm.byteLength);
  const view = new DataView(bytes.buffer);
  const tag = (offset, value) => bytes.set(new TextEncoder().encode(value), offset);
  tag(0, 'RIFF');
  view.setUint32(4, bytes.length - 8, true);
  tag(8, 'WAVE');
  tag(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  tag(36, 'data');
  view.setUint32(40, pcm.byteLength, true);
  bytes.set(pcm, 44);
  return bytes;
}

export function wavFromSpeech(samples) {
  // Preserve quiet syllables and a short tail. The silence used to detect
  // the endpoint need not be sent to the transcription model.
  let lastSound = samples.length - 1;
  while (lastSound >= 0 && Math.abs(samples[lastSound]) < .0005) lastSound--;
  const end = Math.min(samples.length, lastSound + 1 + .3 * RECORD_RATE);
  samples = samples.subarray(0, end);
  const pcm = new Uint8Array(samples.length * 2);
  const view = new DataView(pcm.buffer);
  for (let index = 0; index < samples.length; index++) {
    const value = Math.max(-1, Math.min(1, samples[index]));
    view.setInt16(index * 2, Math.min(32767, Math.round(value * 32768)), true);
  }
  return wavFromPcm(pcm, RECORD_RATE);
}

export function toBase64(bytes) {
  const strings = [];
  for (let start = 0; start < bytes.length; start += 8192) {
    strings.push(String.fromCharCode(...bytes.subarray(start, start + 8192)));
  }
  return btoa(strings.join(''));
}

export function fromBase64(value) {
  return Uint8Array.from(atob(value), (byte) => byte.charCodeAt(0));
}

export const RECORD_RATE = 16_000;
export const MAX_RECORD_SECONDS = 10;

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

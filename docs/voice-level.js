const ACTIVE_LEVEL = 0.012;
const TARGET_LEVEL = 0.115;
const PEAK_LIMIT = 0.77;

export function matchVoiceLevel(buffer) {
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, index) => buffer.getChannelData(index));
  const frameLength = Math.max(1, Math.round(buffer.sampleRate * 0.02));
  let speechEnergy = 0;
  let speechSamples = 0;
  let peak = 0;

  for (let start = 0; start < buffer.length; start += frameLength) {
    const end = Math.min(start + frameLength, buffer.length);
    const count = (end - start) * channels.length;
    let energy = 0;
    for (const channel of channels) {
      for (let i = start; i < end; i++) {
        const sample = channel[i];
        energy += sample * sample;
        peak = Math.max(peak, Math.abs(sample));
      }
    }
    if (energy > ACTIVE_LEVEL ** 2 * count) {
      speechEnergy += energy;
      speechSamples += count;
    }
  }

  if (!speechSamples) return buffer;
  const gain = Math.min(TARGET_LEVEL / Math.sqrt(speechEnergy / speechSamples), PEAK_LIMIT / peak, 2.5);
  for (const channel of channels) {
    for (let i = 0; i < channel.length; i++) channel[i] *= gain;
  }
  return buffer;
}

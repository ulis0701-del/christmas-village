const ACTIVE_LEVEL = 0.012;
const TARGET_LEVEL = 0.115;
const PEAK_KNEE = 0.55;
const PEAK_LIMIT = 0.77;
const PEAK_HEADROOM = PEAK_LIMIT - PEAK_KNEE;

export function matchVoiceLevel(buffer, targetLevel = TARGET_LEVEL) {
  const channels = Array.from({ length: buffer.numberOfChannels }, (_, index) => buffer.getChannelData(index));
  const frameLength = Math.max(1, Math.round(buffer.sampleRate * 0.02));
  let speechEnergy = 0;
  let speechSamples = 0;
  for (let start = 0; start < buffer.length; start += frameLength) {
    const end = Math.min(start + frameLength, buffer.length);
    const count = (end - start) * channels.length;
    let energy = 0;
    for (const channel of channels) {
      for (let i = start; i < end; i++) {
        const sample = channel[i];
        energy += sample * sample;
      }
    }
    if (energy > ACTIVE_LEVEL ** 2 * count) {
      speechEnergy += energy;
      speechSamples += count;
    }
  }

  if (!speechSamples) return buffer;
  const gain = Math.min(targetLevel / Math.sqrt(speechEnergy / speechSamples), 2.5);
  // Tame brief consonant peaks without making the full reply quieter.
  for (const channel of channels) {
    for (let i = 0; i < channel.length; i++) {
      const sample = channel[i] * gain;
      const excess = Math.abs(sample) - PEAK_KNEE;
      channel[i] = excess <= 0 ? sample :
        Math.sign(sample) * (PEAK_KNEE + excess / (1 + excess / PEAK_HEADROOM));
    }
  }
  return buffer;
}

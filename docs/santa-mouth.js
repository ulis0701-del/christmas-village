const POSES = 4;
const TRACK_RATE = 50;
const DISPLAY_INTERVAL = 31;
const clamp = (value) => Math.max(0, Math.min(1, value));

// An audio envelope drives the jaw. The relative band energy adds a round or spread shape.
export function analyzeSpeech(samples, sampleRate) {
  const step = Math.max(1, Math.round(sampleRate / TRACK_RATE));
  const length = Math.ceil(samples.length / step);
  const levels = new Float32Array(length);
  const rounded = new Float32Array(length);
  const spread = new Float32Array(length);
  const frames = new Float32Array(length * POSES);
  const lowCoefficient = 1 - Math.exp(-2 * Math.PI * 520 / sampleRate);
  const midCoefficient = 1 - Math.exp(-2 * Math.PI * 2_600 / sampleRate);
  let low = 0;
  let mids = 0;

  for (let frame = 0; frame < length; frame++) {
    const start = frame * step;
    const end = Math.min(samples.length, start + step);
    let energy = 0;
    let lowEnergy = 0;
    let midEnergy = 0;
    for (let i = start; i < end; i++) {
      const sample = samples[i];
      low += lowCoefficient * (sample - low);
      mids += midCoefficient * (sample - mids);
      energy += sample * sample;
      lowEnergy += low * low;
      midEnergy += (mids - low) ** 2;
    }
    const lowShare = Math.sqrt(lowEnergy / Math.max(energy, 1e-6));
    const midShare = Math.sqrt(midEnergy / Math.max(energy, 1e-6));
    levels[frame] = Math.sqrt(energy / (end - start));
    rounded[frame] = .67 * clamp((lowShare - .32) * 1.55);
    spread[frame] = .73 * clamp((midShare - .14) * 1.7) * (1 - rounded[frame]);
  }

  const voiced = levels.filter((level) => level > .0035).sort();
  const reference = voiced[Math.floor(.83 * voiced.length)] ?? 0;
  const floor = Math.max(.0035, reference * .04);
  const span = Math.max(.02, reference * .87) - floor;
  const previous = new Float32Array(POSES);
  const target = new Float32Array(POSES);
  let priorEnergy = 0;

  for (let frame = 0; frame < length; frame++) {
    const voice = .94 * Math.pow(clamp((levels[frame] - floor) / span), .59);
    target[0] = voice * (1 - rounded[frame] - spread[frame]);
    target[1] = voice * spread[frame];
    target[2] = voice * rounded[frame];
    target[3] = voice < .07 ? .14 * priorEnergy : 0;
    const blend = voice > priorEnergy ? .65 : .54;
    for (let pose = 0; pose < POSES; pose++) {
      const value = previous[pose] + (target[pose] - previous[pose]) * blend;
      previous[pose] = value < .002 ? 0 : value;
      frames[frame * POSES + pose] = previous[pose];
    }
    priorEnergy = voice;
  }
  return { frames, stepSeconds: step / sampleRate, duration: samples.length / sampleRate };
}

export function mouthAt(track, time, output = new Float32Array(POSES)) {
  if (time < 0 || time >= track.duration) {
    output.fill(0);
    return output;
  }
  const position = time / track.stepSeconds;
  const frame = Math.floor(position);
  const fraction = position - frame;
  for (let pose = 0; pose < POSES; pose++) {
    const first = track.frames[frame * POSES + pose] ?? 0;
    const next = track.frames[(frame + 1) * POSES + pose] ?? 0;
    output[pose] = first + (next - first) * fraction;
  }
  return output;
}

async function loadPaint(canvas) {
  const portrait = document.body.dataset.visitPortrait ?? 'santa-mouth-v1';
  const geometry = new URL(`./assets/${portrait}/frame.json`, import.meta.url);
  const response = await fetch(geometry);
  if (!response.ok) throw new Error('Mouth atlas geometry unavailable');
  const { stage, rect } = await response.json();
  const [stageWidth, stageHeight] = stage;
  const [x, y, width, height] = rect;
  if (![...stage, ...rect].every(Number.isFinite) || Math.min(width, height) <= 0 ||
      x < 0 || y < 0 || x + width > stageWidth || y + height > stageHeight) {
    throw new Error('Invalid mouth geometry');
  }
  const image = new Image();
  const loaded = new Promise((resolve, reject) => {
    image.onload = resolve;
    image.onerror = reject;
  });
  image.src = new URL('./poses.webp', geometry);
  await loaded;
  if (image.naturalWidth !== width * POSES || image.naturalHeight !== height) {
    throw new Error('Invalid mouth poses');
  }
  canvas.width = width;
  canvas.height = height;
  canvas.style.left = `${100 * x / stageWidth}%`;
  canvas.style.top = `${100 * y / stageHeight}%`;
  canvas.style.width = `${100 * width / stageWidth}%`;
  canvas.style.height = `${100 * height / stageHeight}%`;
  if (!canvas.hasAttribute('data-fit-beard')) return image;

  // The original visemes have a rectangular falloff that includes the old
  // lapels. Feather inside the moving beard once, before blending visemes.
  // The same prepared atlas feeds both the 2D fallback and the live WebGL face.
  const fitted = document.createElement('canvas');
  fitted.width = image.naturalWidth;
  fitted.height = image.naturalHeight;
  const ink = fitted.getContext('2d');
  if (!ink) return null;
  for (let i = 0; i < POSES; i++) {
    ink.save();
    ink.translate((i + .5) * width, .238 * height);
    ink.scale(.444 * width, .532 * height);
    const edge = ink.createRadialGradient(0, 0, .72, 0, 0, 1);
    edge.addColorStop(0, '#fff');
    edge.addColorStop(1, 'transparent');
    ink.fillStyle = edge;
    ink.fillRect(-1, -1, 2, 2);
    ink.restore();
  }
  ink.globalCompositeOperation = 'source-in';
  ink.drawImage(image, 0, 0);
  return fitted;
}

function playhead(context, now) {
  const clock = context.getOutputTimestamp?.();
  if (clock?.performanceTime > 0 && Math.abs(now - clock.performanceTime) < 250) {
    return clock.contextTime + (now - clock.performanceTime) / 1000;
  }
  return context.currentTime - (context.outputLatency ?? 0);
}

// Share only the visual strength of the current vowel with the pose renderer.
// No device audio, transcript or microphone buffer enters this animation path.
const strengthByCanvas = new WeakMap();
export function vowelEnergy(weights) {
  return clamp(weights[0] * 1.41 + weights[1] * .84 + weights[2] * 1.02);
}
export const currentVowel = canvas => strengthByCanvas.get(canvas) || 0;

export function createMouthAnimator(canvas, roomImage) {
  const ctx = canvas.getContext('2d');
  const weights = new Float32Array(POSES);
  let ready = null;
  let run = null;
  let frameId = 0;
  const prepare = () => {
    if (!ctx) return Promise.resolve(null);
    ready ??= loadPaint(canvas).catch(() => null);
    return ready;
  };

  function stop() {
    run = null;
    strengthByCanvas.delete(canvas);
    cancelAnimationFrame(frameId);
    frameId = 0;
    if (!canvas.hidden) ctx?.clearRect(0, 0, canvas.width, canvas.height);
    canvas.hidden = true;
  }

  function animate(sample) {
    stop();
    run = sample;
    void prepare().then((image) => {
      if (!image || run !== sample) return;
      let painted = -Infinity;
      function draw(now) {
        if (run !== sample) return;
        if (now - painted >= DISPLAY_INTERVAL) {
          painted = now;
          sample(now, weights);
          strengthByCanvas.set(canvas, vowelEnergy(weights));
          const total = weights.reduce((sum, weight) => sum + weight, 0);
          if (!canvas.hidden || total > .012) ctx.clearRect(0, 0, canvas.width, canvas.height);
          if (total <= .012 || roomImage.hidden || !roomImage.naturalWidth) {
            canvas.hidden = true;
          } else {
            canvas.hidden = false;
            // Successive source-over draws reproduce weights relative to the visible rest pose.
            let accumulated = Math.max(0, 1 - total);
            for (let i = 0; i < POSES; i++) {
              const weight = weights[i];
              accumulated += weight;
              if (weight < .002) continue;
              ctx.globalAlpha = weight / accumulated;
              ctx.drawImage(image, i * canvas.width, 0, canvas.width, canvas.height,
                0, 0, canvas.width, canvas.height);
            }
            ctx.globalAlpha = 1;
          }
        }
        frameId = requestAnimationFrame(draw);
      }
      frameId = requestAnimationFrame(draw);
    });
  }

  return {
    prepare, stop,
    playBuffer(buffer, context) {
      if (!ctx) return context.currentTime;
      const track = analyzeSpeech(buffer.getChannelData(0), buffer.sampleRate);
      const startsAt = context.currentTime + .022;
      animate((now, pose) => mouthAt(track, playhead(context, now) - startsAt, pose));
      return startsAt;
    },
  };
}

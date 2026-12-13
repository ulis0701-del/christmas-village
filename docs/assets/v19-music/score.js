// Both sections share one sample clock. A change of scene never restarts a bar.
// Order: harp / strings, then celesta / sleigh bells.
const SILENT = [0, 0];
const STORY = [.106, .028];
const ROOM = [.17, .10];
const PORCH = [.19, .09];
const WALK = [.22, .16];
const VILLAGE = [.265, .208];
const LOOP = 72;
// Join just before the first bell's attack, inside the matching tails.
const PAD = .49;
const KEY = 'village.winter-music';
const TRACK = new URL('./sleigh.mp3', import.meta.url);

export function mix(visit, road, phase = 'idle', chatting = false, consent = false) {
  if (chatting || consent || phase !== 'idle') return SILENT;
  if (visit === 'ended') return ROOM;
  if (visit !== 'exterior') return STORY;
  if (road === 'door') return PORCH;
  return road === 'walking' ? WALK : VILLAGE;
}

// The MP3 carries two mono stems. Place each just off centre, with one quiet
// reflection across the room. The mix also works on a single tablet speaker.
function orchestra(ctx, buffer) {
  if (buffer.numberOfChannels !== 2 || buffer.duration < LOOP + PAD) {
    throw new Error('Incomplete music file');
  }
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  source.loopStart = PAD;
  source.loopEnd = LOOP + PAD;
  const split = ctx.createChannelSplitter(2);
  const output = ctx.createChannelMerger(2);
  output.connect(ctx.destination);
  source.connect(split);
  function section(index) {
    const gain = ctx.createGain();
    gain.gain.value = 0;
    split.connect(gain, index);
    function route(channel, amount, lag = 0) {
      const send = ctx.createGain();
      send.gain.value = amount;
      if (lag) {
        const wall = ctx.createDelay(.06);
        wall.delayTime.value = lag;
        gain.connect(wall);
        wall.connect(send);
      } else {
        gain.connect(send);
      }
      send.connect(output, 0, channel);
    }
    route(index, .76);
    route(1 - index, .635);
    route(1 - index, .107, index ? .023 : .036);
    return gain.gain;
  }
  const levels = [section(0), section(1)];
  source.start(0, PAD);
  return { source, levels };
}

function install() {
  const button = document.querySelector('#music-toggle');
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!button || !Context) return;
  const scene = document.body;
  const panel = document.querySelector('#santa-voice-panel');
  const notice = document.querySelector('#voice-notice');
  let allowed = true;
  try { allowed = localStorage.getItem(KEY) !== 'off'; } catch {}
  let ctx, graph, bytes, loading, sleep;
  let started = false, away = false, disposed = false, failed = false;
  let target = SILENT;
  function paint() {
    const enabled = started && allowed;
    const state = failed ? 'retry' : !allowed ? 'off' : !started ? 'ready' : !graph ? 'loading' : 'on';
    button.dataset.music = state;
    button.setAttribute('aria-pressed', String(enabled));
    button.title = failed ? '重新播放背景音樂' : enabled ? '關閉背景音樂' : '播放背景音樂';
  }
  function fetchScore() {
    if (!bytes) {
      bytes = fetch(TRACK, { priority: 'low' }).then(r => {
        if (!r.ok) throw new Error('Music unavailable');
        return r.arrayBuffer();
      }).catch(error => { bytes = null; throw error; });
    }
    return bytes;
  }
  function updateGains(next, immediate = false) {
    if (!graph || (next === target && !immediate)) return;
    const now = ctx.currentTime;
    graph.levels.forEach((gain, i) => {
      const current = gain.value;
      const time = next === SILENT ? .014 :
        next === STORY ? .084 : target === SILENT ? .14 : next === WALK ? .12 : .38;
      gain.cancelScheduledValues(now);
      // A suspended context may still expose the previous render quantum.
      gain.setValueAtTime(immediate ? next[i] : target === SILENT ? 0 : current, now);
      if (!immediate) {
        gain.setTargetAtTime(next[i], now, time);
        gain.setValueAtTime(next[i], now + time * 7);
      }
    });
    target = next;
  }
  function desired() {
    if (!allowed || !started || document.hidden || away || disposed) return SILENT;
    return mix(scene.dataset.visitState, scene.dataset.roadState, panel?.dataset.phase,
      panel?.hasAttribute('data-chat-active'), notice?.open);
  }
  function unavailable() {
    if (disposed) return;
    failed = true;
    started = false;
    bytes = null;
    sync();
    paint();
  }
  // Resume during the browser's actual tap, before any fetch/decoding awaits.
  // There is at most one decode, even if several taps arrive while offline.
  function sync() {
    clearTimeout(sleep);
    if (disposed) return;
    if (allowed && !started && !failed && !away && !document.hidden &&
        scene.dataset.roadState === 'entry' && !navigator.connection?.saveData) {
      fetchScore().catch(() => {});
    }
    const next = desired();
    if (next === SILENT) {
      if (!ctx) return;
      const now = document.hidden || away;
      updateGains(SILENT, now);
      const pause = () => {
        if (desired() === SILENT && ctx.state === 'running') {
          ctx.suspend().then(() => {
            if (!disposed && desired() !== SILENT) sync();
          }).catch(() => {});
        }
      };
      if (now) pause();
      else sleep = setTimeout(pause, 110);
      return;
    }
    try {
      if (!ctx) {
        try { ctx = new Context({ sampleRate: 32000 }); }
        catch { ctx = new Context(); }
        ctx.onstatechange = () => {
          if (ctx.state === 'running' && desired() === SILENT) sync();
        };
      }
      if (ctx.state !== 'running') ctx.resume().catch(() => {});
      if (graph) {
        updateGains(next);
        return;
      }
      if (loading) return;
      loading = fetchScore().then(data => ctx.decodeAudioData(data)).then(buffer => {
        if (disposed) return;
        graph = orchestra(ctx, buffer);
        bytes = null;
        sync();
        paint();
      }).catch(unavailable).finally(() => { loading = null; });
    } catch { unavailable(); }
  }
  function begin() {
    started = true;
    failed = false;
    sync();
    paint();
  }
  button.addEventListener('click', () => {
    allowed = !(started && allowed);
    try { localStorage.setItem(KEY, allowed ? 'on' : 'off'); } catch {}
    if (allowed) begin();
    else { sync(); paint(); }
  });
  document.addEventListener('click', e => {
    if (!allowed || button.contains(e.target) || failed || disposed) return;
    if (!started) begin();
    else if (ctx?.state !== 'running') sync();
  }, { capture: true });
  const observer = new MutationObserver(sync);
  observer.observe(scene, { attributes: true, attributeFilter: ['data-visit-state','data-road-state'] });
  if (panel) observer.observe(panel, { attributes: true, attributeFilter: ['data-phase','data-chat-active'] });
  if (notice) observer.observe(notice, { attributes: true, attributeFilter: ['open'] });
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pageshow', () => { away = false; sync(); });
  window.addEventListener('pagehide', event => {
    away = true;
    sync();
    if (!event.persisted) {
      disposed = true;
      observer.disconnect();
      graph?.source.stop();
      ctx?.close().catch(() => {});
    }
  });
  button.hidden = false;
  paint();
  sync();
}

if (typeof document !== 'undefined') install();
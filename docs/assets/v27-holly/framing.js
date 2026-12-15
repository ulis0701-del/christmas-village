// Landscape subtitles get one stable line below the performance. Reserve
// that space after the door projection and release it before the portrait.
const scene = document.querySelector('#scene-frame');
const movie = document.querySelector('#visit');
const wide = matchMedia('(orientation: landscape)');

function layout() {
  if (!wide.matches || !scene.clientHeight) return;
  const h = scene.clientHeight;
  const style = getComputedStyle(scene);
  const bottom = parseFloat(style.getPropertyValue('--home-indicator')) || 0;
  const width = Math.min(scene.clientWidth, innerWidth - 24);
  const font = Math.min(20, Math.max(13, Math.min(width / 34, innerHeight * .036)));
  const lines = width < 32 * font ? 2 : 1;
  const band = Math.ceil(font * 1.46 * lines + 12);
  const free = Math.max(0, (scene.parentElement.clientHeight - h) / 2);
  const lift = Math.min(h * .25, Math.ceil(Math.max(0, band + bottom + 2 - free)));
  scene.style.setProperty('--film-scale', String(1 - lift / h));
  scene.style.setProperty('--caption-top', (h - lift) + 'px');
  scene.style.setProperty('--caption-band', band + 'px');
  scene.style.setProperty('--caption-size', font + 'px');
}

function sync() {
  const t = movie.currentTime;
  const active = wide.matches && t >= 2.4 && t < movie.duration - .84 && !movie.ended;
  if (active === scene.hasAttribute('data-caption-space')) return;
  if (active) layout();
  scene.toggleAttribute('data-caption-space', active);
}

new ResizeObserver(layout).observe(scene);
window.addEventListener('resize', layout);
wide.addEventListener('change', sync);
for (const name of ['loadedmetadata','durationchange','timeupdate','seeking','playing','emptied','ended']) {
  movie.addEventListener(name, sync);
}
sync();

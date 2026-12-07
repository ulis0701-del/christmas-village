// Size the open portrait menu from its actual position. Status text, font scaling
// and Safari's address bar all affect how much room remains beneath the controls.
const options = document.querySelector("#santa-options");
const panel = document.querySelector("#santa-voice-panel");
const menu = options.querySelector(".santa-menu");
const portrait = matchMedia("(orientation: portrait)");

function fitMenu() {
  if (!options.open || !portrait.matches) return;
  const viewport = window.visualViewport;
  const bottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
  const space = Math.max(0, Math.floor(bottom - menu.getBoundingClientRect().top - 8));
  menu.style.setProperty("--menu-space", space + "px");
}

options.addEventListener("toggle", fitMenu);
new ResizeObserver(fitMenu).observe(panel);
window.addEventListener("resize", fitMenu);
window.visualViewport?.addEventListener("resize", fitMenu);

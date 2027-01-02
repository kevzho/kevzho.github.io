// the intro on the home page: static "denoises" into a spinning earth, and
// enter (or a click) flies you into the site. it plays on every fresh visit
// or refresh, but not when you come back to home from another page.

const KEVIN = String.raw`
888                        d8b
888                        Y8P
888
888  888  .d88b.  888  888 888 88888b.
888 .88P d8P  Y8b 888  888 888 888 "88b
888888K  88888888 Y88  88P 888 888  888
888 "88b Y8b.      Y8bd8P  888 888  888
888  888  "Y8888    Y88P   888 888  888`.slice(1).split("\n");
const ZHOU = String.raw`
         888
         888
         888
88888888 88888b.   .d88b.  888  888
   d88P  888 "88b d88""88b 888  888
  d88P   888  888 888  888 888  888
 d88P    888  888 Y88..88P Y88b 888
88888888 888  888  "Y88P"   "Y88888`.slice(1).split("\n");

const intro = document.querySelector("#intro");
const [back, front] = intro.querySelectorAll("pre"); // grey layer, black layer
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const STEPS = 50;                // denoising steps shown in the progress line
const NOISE = "01<>/\\|=+*#%&$?;:~^";
const LAND = ".:;=+*xX#%@";      // light to heavy
const SEA = "  ..,,::~~";

let cols, rows, cellW, cellH, logo, nameTop, midX, midY, radius;
let start, last = 0, leftAt = 0;

const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => 1 - (1 - clamp(x)) ** 3;
const pick = (ramp, x) => ramp[Math.floor(clamp(x) * (ramp.length - 0.01))];
const hash = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };

// fit the grid of characters to the window
function layout() {
  back.textContent = "0".repeat(100);
  const box = document.createRange();
  box.selectNodeContents(back);
  cellW = box.getBoundingClientRect().width / 100;
  cellH = parseFloat(getComputedStyle(back).lineHeight);
  cols = Math.ceil(innerWidth / cellW);
  rows = Math.ceil(innerHeight / cellH);

  const pad = Math.max(...KEVIN.map((l) => l.length)) + 6;
  logo = cols > 100 ? KEVIN.map((l, i) => l.padEnd(pad) + ZHOU[i]) : [...KEVIN, "", ...ZHOU];
  nameTop = rows - logo.length - Math.ceil(70 / cellH);
  midX = innerWidth / 2;
  midY = ((nameTop + 3) / 2) * cellH;
  radius = Math.min(((nameTop - 7) / 2) * cellH, innerWidth * 0.38);
}

// draw one frame, t seconds in. zoom grows when you leave.
function draw(t, zoom = 1) {
  const grey = Array.from({ length: rows }, () => Array(cols).fill(" "));
  const black = Array.from({ length: rows }, () => Array(cols).fill(" "));
  const put = (layer, col, row, char) => { if (layer[row]?.[col] !== undefined) layer[row][col] = char; };

  const dark = document.documentElement.dataset.theme === "dark";
  const noise = 1 - clamp((t - 0.7) / 2.8);
  const r = radius * (0.75 + 0.25 * ease(t / 3.5)) * zoom;
  const spin = 2.9 + 0.22 * t - 2.4 * Math.exp(-t); // fast at first, then slow. 2.9 puts the americas in front
  const tick = Math.floor(t * 12);

  // how heavy a character should be for a given amount of sunlight
  const weight = (x, y, z) => {
    const sun = clamp(0.15 + 0.95 * (-0.6 * x + 0.5 * y + 0.62 * z));
    return dark ? sun : 1 - sun;
  };

  // stars, and a meteor every few seconds
  for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
    const h = hash(col, row);
    if (h < 0.014) put(grey, col, row, Math.sin(t * 2 + h * 9000) > 0.6 ? "+" : h < 0.002 ? "*" : ".");
  }
  const shot = Math.floor(t / 4), fall = (t % 4) * 45;
  for (let i = 0; i < 9 && fall < rows; i++)
    put(grey, Math.floor(hash(shot, 7) * cols + (fall - i) * 1.6), Math.floor(fall - i), i ? (i < 4 ? "\\" : ".") : "*");

  // the moon's orbit, tilted. returns screen x, y, and depth
  const orbit = (a) => {
    const x = Math.cos(a) * 1.42, z = Math.sin(a) * 1.42, y = z * 0.22;
    return [midX + (x * 0.97 + y * 0.24) * r, midY + (y * 0.97 - x * 0.24) * r, z];
  };
  for (let i = 0; i < 150; i++) {
    const [x, y] = orbit((i / 150) * Math.PI * 2);
    put(grey, Math.floor(x / cellW), Math.floor(y / cellH), ".");
  }

  // a ball of characters: calls paint(x, y, z) for every cell it covers
  const ball = (cx, cy, size, paint) => {
    const top = Math.max(0, Math.floor((cy - size) / cellH)), end = Math.min(rows - 1, Math.ceil((cy + size) / cellH));
    for (let row = top; row <= end; row++) for (let col = 0; col < cols; col++) {
      const x = ((col + 0.5) * cellW - cx) / size, y = (cy - (row + 0.5) * cellH) / size, d = x * x + y * y;
      if (d > 1) continue;
      const [layer, char] = paint(x, y, Math.sqrt(1 - d), col, row);
      put(grey, col, row, " ");
      put(black, col, row, " ");
      put(layer, col, row, char);
    }
  };

  const earth = () => ball(midX, midY, r, (x, y, z) => {
    // lean back 20 degrees to show the north, and tilt 23 like the real one
    const tx = x * 0.92 + y * 0.39, ty = y * 0.92 - x * 0.39;
    const ly = ty * 0.94 + z * 0.34, lz = z * 0.94 - ty * 0.34;
    const lat = Math.asin(Math.max(-1, Math.min(1, ly))) * 57.2958;
    const lon = ((Math.atan2(tx, lz) - spin) * 57.2958 + 360 * 99) % 360; // 0 is 180w
    const mapY = Math.min(119, Math.floor((90 - lat) / 1.5)), mapX = Math.floor(lon / 1.5) % 240;
    const land = (dx, dy) => WORLD[Math.min(119, Math.max(0, mapY + dy))][(mapX + dx + 240) % 240] === "#";
    const w = weight(x, y, z);

    if (land(0, 0)) {
      const coast = !land(1, 0) || !land(-1, 0) || !land(0, 1) || !land(0, -1);
      return [black, pick(LAND, 0.25 + 0.6 * w + (coast ? 0.2 : 0) + 0.16 * (hash(mapX, mapY) - 0.5))];
    }
    if (z < 0.14) return [grey, ":"]; // the edge of the planet
    const grid = Math.abs(((lat + 375) % 30) - 15) < 0.8 || Math.abs(((lon + 15) % 30) - 15) < 0.7 / Math.max(0.2, Math.cos(lat / 57.2958));
    const glint = hash(mapX, mapY + Math.floor(t * 2 + hash(mapY, mapX) * 9)) > 0.975;
    return [grey, glint ? "~" : grid ? (w > 0.6 ? "+" : "-") : pick(SEA, w)];
  });

  const [moonX, moonY, moonZ] = orbit(t * 0.5 + 3.6);
  const moon = () => ball(moonX, moonY, r * 0.17, (x, y, z, col, row) =>
    [black, pick(".:o*O%@", 0.15 + 0.75 * weight(x, y, z) + 0.3 * (hash(Math.round(x * 4), Math.round(y * 4)) - 0.5))]);
  if (moonZ < 0) { moon(); earth(); } else { earth(); moon(); }

  // static that thins out as the picture appears
  if (noise > 0) for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
    if (hash(col + tick * 0.37, row) > noise) continue;
    put(black, col, row, " ");
    put(grey, col, row, hash(row, col + tick) < 0.55 ? NOISE[Math.floor(hash(col, row + tick) * NOISE.length)] : " ");
  }
  if (zoom > 1) return show(grey, black);

  // the name, settling from left to right
  const nameW = Math.max(...logo.map((l) => l.length));
  logo.forEach((line, i) => {
    const indent = Math.floor((cols - (cols > 100 ? nameW : line.length && Math.max(...(i < 9 ? KEVIN : ZHOU).map((l) => l.length)))) / 2);
    [...line].forEach((char, j) => {
      const wait = 3 + j / nameW + hash(i, j) * 0.5 - t;
      if (wait > 0.5) return;
      put(grey, indent + j, nameTop + i, " ");
      put(black, indent + j, nameTop + i, char === " " || wait < 0 ? char : NOISE[Math.floor(hash(j, i + tick) * NOISE.length)]);
    });
  });

  // the terminal lines in the corner
  const step = Math.round((1 - noise) * STEPS), bar = Math.round(step / 2.5);
  const write = (layer, row, text) => { for (let i = 0; i < text.length; i++) { put(grey, 2 + i, row, " "); put(black, 2 + i, row, " "); put(layer, 2 + i, row, text[i]); } };
  write(black, 1, " kevin@kevinzhou.dev ~ % ./world ".slice(0, 2 + t * 50));
  if (t > 0.7) write(grey, 2, noise > 0 ? ` denoising [${"#".repeat(bar).padEnd(20, ".")}] step ${step}/${STEPS} ` : ` world ready in ${STEPS} steps. `);
  show(grey, black);
}

function show(grey, black) {
  back.textContent = grey.map((l) => l.join("")).join("\n");
  front.textContent = black.map((l) => l.join("")).join("\n");
}

function frame(now) {
  if (!intro.open) return;
  requestAnimationFrame(frame);
  if (now - last < 32) return; // about 30 frames a second
  last = now;
  start ??= now;
  draw((now - start) / 1000, leftAt ? Math.exp((now - leftAt) / 330) : 1);
}

function leave() {
  if (leftAt) return;
  leftAt = performance.now();
  intro.classList.add("leaving");
  setTimeout(() => intro.close(), calm ? 0 : 700);
}

const refreshed = performance.getEntriesByType("navigation")[0]?.type === "reload";
const inside = document.referrer.startsWith(location.origin + "/");
const ready = typeof WORLD !== "undefined"; // skip the intro if the map did not load
if (ready && (refreshed || !inside)) {
  if (matchMedia("(pointer: coarse)").matches) intro.querySelector("button").textContent = "[ tap to continue ]";
  const fit = () => { if (intro.open) { layout(); if (calm) draw(9); } };
  intro.showModal(); // the button inside gets focus, so enter presses it
  fit();
  intro.addEventListener("click", leave);
  intro.addEventListener("cancel", (e) => { e.preventDefault(); leave(); }); // esc
  addEventListener("resize", fit);
  document.fonts.ready.then(fit);
  if (!calm) requestAnimationFrame(frame);
}

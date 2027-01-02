// the intro on the home page: static "denoises" into the picture in scene.js,
// and enter (or a click) lets the wind carry it off. it plays on every fresh
// visit or refresh, but not when you come back to home from another page.

const intro = document.querySelector("#intro");
const [back, front] = intro.querySelectorAll("pre"); // grey layer, black layer
const quote = intro.querySelector("p"), button = intro.querySelector("button");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

const COLS = 300, ROWS = 139, SEA = 71, SHORE = 83;  // the size of the picture, and the rows where the sea starts and ends
const PERSON = 0.595;                                // how far across the person sits. narrow screens center on this
const SKY = " .:~+=*xo%kX#8@";                       // light to heavy
const GREY = new Set(".,:;-~=+*ox%");                // these characters are drawn in grey, the rest in black
const NOISE = "01<>/\\|=+*#%&$?;:~^";
const LEAN = { "\\": "|", "|": "/", "l": "/", "!": "/", "(": "/", "_": "-" }; // what grass does in a gust

// rocks and the person, which the wind does not move: left, top, right, bottom
const STILL = [[122, 62, 264, 101], [57, 106, 102, 118], [212, 115, 242, 125], [250, 104, 270, 113], [185, 123, 204, 133]];

let left, right, top_, bottom; // the part of the picture that fits in the window
let gap, clearing;             // where the clouds part for the quote, and the grass for the button
let start, last = 0, leftAt = 0;

const clamp = (x) => Math.min(1, Math.max(0, x));
const hash = (a, b) => { const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return n - Math.floor(n); };
const still = (col, row) => STILL.some(([l, t, r, b]) => col >= l && col <= r && row >= t && row <= b);

// size the characters so the picture covers the window, with 2 columns and a row
// to spare, because browsers round the size of small characters down
function layout() {
  const size = Math.max(innerWidth / ((COLS - 2) * 0.6), innerHeight / (ROWS - 1)), cell = size * 0.6;
  const x = Math.min(0, Math.max(innerWidth - (COLS - 2) * cell, innerWidth / 2 - PERSON * COLS * cell));
  const y = (innerHeight - (ROWS - 1) * size) * 0.65;
  left = Math.floor(-x / cell);
  top_ = Math.floor(-y / size);
  right = Math.min(COLS, Math.ceil((innerWidth - x) / cell) + 2);
  bottom = Math.min(ROWS, Math.ceil((innerHeight - y) / size) + 1);
  for (const pre of [back, front]) {
    pre.style.fontSize = size + "px";
    pre.style.translate = `${x + left * cell}px ${y + top_ * size}px`;
  }
  // the center and half the size of some words, counted in characters
  const around = (words) => {
    const b = words.getBoundingClientRect();
    return { x: ((b.left + b.right) / 2 - x) / cell, y: ((b.top + b.bottom) / 2 - y) / size, w: b.width / 2 / cell + 1, h: b.height / 2 / size };
  };
  gap = around(quote);
  clearing = around(button);
}

// how dark the sky is at a spot, blending between columns so clouds glide.
// past the edge, the sky continues as its own mirror image
function cloud(x, row) {
  const at = (c) => { c %= COLS * 2; return parseInt(CLOUDS[row][c < COLS ? c : COLS * 2 - 1 - c], 36); };
  const c = Math.floor(x), part = x - c;
  return (at(c) * (1 - part) + at(c + 1) * part) / 35;
}

// how far a spot is from some words: 1 is their edge
const distance = (words, col, row) => Math.hypot(((col - words.x) / words.w) ** 2, ((row - words.y) / words.h) ** 2) ** 0.5;

// how dark the sky is once the clouds have parted for the quote. heavy clouds
// push in past the edge of the gap and thin ones pull back, so it looks natural
function sky(col, row, t) {
  const dark = cloud(col + t * 1.5, row);
  let far = distance(gap, col, row);
  if (far > 1) far += (dark - 0.45) * Math.min(1.1, (far - 1) * 4);
  return dark - clamp((1.65 - far) / 0.65) * clamp((t - 2.2) / 1.6) + 0.05 * (hash(col, row) - 0.5);
}

// the character at one spot, t seconds in
function look(col, row, t) {
  let char = GROUND[row - ROWS + GROUND.length]?.[col] ?? (row < SEA ? "?" : " ");
  if (char === "?") return SKY[Math.round(clamp(sky(col, row, t)) * (SKY.length - 1))];
  if (distance(clearing, col, row) < (1 + 0.8 * hash(row, col)) * clamp((t - 2.2) / 1.6)) return " "; // the grass thins out
  if (still(col, row)) return char;
  if (row < SHORE) return char !== " " && hash(col, row + Math.floor(t * 1.5 + hash(row, col) * 9)) > 0.96 ? "~" : char; // glints on the sea

  // gusts roll through the field from left to right
  const gust = Math.sin(col * 0.045 + row * 0.03 - t * 1.7) + 0.5 * Math.sin(col * 0.11 - t * 2.9);
  if (gust < 0.55) return char;
  char = GROUND[row - ROWS + GROUND.length][Math.max(0, col - 1)] ?? " ";
  return LEAN[char] ?? char;
}

// draw one frame. gone goes from 0 to 1 when you leave
function draw(t, gone = 0) {
  const noise = 1 - clamp((t - 0.5) / 2.8), tick = Math.floor(t * 12);

  // leaves on the wind
  const leaves = new Map();
  for (let i = 0; i < 26; i++) {
    const x = (hash(i, 1) * COLS + t * (12 + 14 * hash(i, 2))) % COLS;
    const y = 74 + hash(i, 3) * 60 + 3 * Math.sin(t * 1.3 + i) + x * 0.02;
    leaves.set(Math.floor(y) * COLS + Math.floor(x), "',*~"[Math.floor(t * 3 + i) % 4]);
  }

  let grey = "", black = "";
  for (let row = top_; row < bottom; row++) {
    for (let col = left; col < right; col++) {
      let char;
      if (gone && hash(row, col) * 0.6 + ((col - left) / (right - left)) * 0.4 < gone) char = " ";
      else if (noise && hash(col + tick * 0.37, row) < noise) {
        char = hash(row, col + tick) < 0.55 ? NOISE[Math.floor(hash(col, row + tick) * NOISE.length)] : " ";
        grey += char; black += " ";
        continue;
      } else char = leaves.get(row * COLS + col) ?? look(gone ? Math.max(0, Math.floor(col - gone * 30 * hash(col, row))) : col, row, t);
      const soft = GREY.has(char);
      grey += soft ? char : " ";
      black += soft ? " " : char;
    }
    grey += "\n"; black += "\n";
  }
  back.textContent = grey;
  front.textContent = black;
}

function frame(now) {
  if (!intro.open) return;
  requestAnimationFrame(frame);
  if (now - last < 48) return; // about 20 frames a second
  last = now;
  start ??= now;
  draw((now - start) / 1000, leftAt ? clamp((now - leftAt) / 900) : 0);
}

function leave() {
  if (leftAt) return;
  leftAt = performance.now();
  intro.classList.add("leaving");
  setTimeout(() => intro.close(), calm ? 0 : 1000);
}

const refreshed = performance.getEntriesByType("navigation")[0]?.type === "reload";
const inside = document.referrer.startsWith(location.origin + "/");
const ready = typeof GROUND !== "undefined"; // skip the intro if the picture did not load
if (ready && (refreshed || !inside)) {
  if (matchMedia("(pointer: coarse)").matches) button.textContent = "[ tap to continue ]";
  const fit = () => { if (intro.open) { layout(); if (calm) draw(9); } };
  intro.showModal(); // the button inside gets focus, so enter presses it
  fit();
  intro.addEventListener("click", leave);
  intro.addEventListener("cancel", (e) => { e.preventDefault(); leave(); }); // esc
  addEventListener("resize", fit);
  document.fonts.ready.then(fit);
  if (!calm) requestAnimationFrame(frame);
}

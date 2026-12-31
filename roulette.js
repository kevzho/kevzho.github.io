// the window title rolls through these lines, starting at a random one.
// hover over it to pause.
const lines = [
  "my life is great. i am great.",
  "everything is happening for me.",
  "all of the things i am currently experiencing",
  "are only taking me to the next level of my life.",
  "i am growing. i am getting better.",
  "i choose to believe in sudden miracles",
  "and unexpected blessings.",
  "walk like you just got the best news of your life.",
  "talk like the world is listening.",
  "move like life is designed in your favor.",
  "energy is magnetic. and confidence bends reality.",
  "some will call it arrogance.",
  "others will say you're naive.",
  "but the people who believe",
  "good things happen to them?",
  "they're usually right.",
];

const title = document.querySelector(".title");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let next = Math.floor(Math.random() * lines.length);

function roll() {
  if (title.matches(":hover")) return;
  title.textContent = lines[next];
  next = (next + 1) % lines.length;
  if (!still) title.animate([{ translate: "0 100%", opacity: 0 }, { translate: "0 0", opacity: 1 }], 400);
}

roll();
if (!still) setInterval(roll, 3500);

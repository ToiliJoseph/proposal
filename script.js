const proposal = document.querySelector("#proposal");
const thankYou = document.querySelector("#thank-you");
const noButton = document.querySelector("#no-button");
const choices = document.querySelector("#choices");
const response = document.querySelector("#response");
const effects = document.querySelector("#effects-layer");
const bird = document.querySelector("#bird-courier");
const audio = document.querySelector("#background-music");
const musicButtons = document.querySelectorAll(".music-toggle");
const loveNotes = [
  "Somewhere, a new story begins.",
  "Kindness looks lovely on you.",
  "The best moments start with a hello.",
  "May this little note bring a smile.",
  "A gentle beginning can mean so much."
];
let noteIndex = 0;
let noAttempts = 0;
let noIsKeyboardFocused = false;
let touchDecline = false;

function addTextWaves() {
  const selectors = ".intro, .question, .eyebrow, .letter-card h2, .letter-card p";
  document.querySelectorAll(selectors).forEach((element) => {
    const text = element.textContent;
    element.setAttribute("aria-label", text);
    element.replaceChildren(...Array.from(text, (character, index) => {
      const span = document.createElement("span");
      span.className = "wave-char";
      span.setAttribute("aria-hidden", "true");
      span.style.setProperty("--i", String(index % 20));
      span.textContent = character;
      return span;
    }));
  });
}

addTextWaves();

function showLoveNote() {
  noteIndex = (noteIndex + 1) % loveNotes.length;
  document.querySelectorAll(".note-line").forEach((line) => {
    line.textContent = loveNotes[noteIndex];
    line.style.animation = "none";
    void line.offsetWidth;
    line.style.animation = "";
  });
}

window.setInterval(showLoveNote, 4600);

function showReaction() {
  const reactions = [
    { words: ["🥺", "😢", "💧", "😭"], line: "A tiny tearful parade... but no pressure." },
    { words: ["😵", "🥹", "💔", "😿"], line: "Ouch—my hopeful little heart!" },
    { words: ["😔", "🌧️", "💧", "🥺"], line: "A little rain cloud wandered by." },
    { words: ["😿", "💧", "🫧", "🥲"], line: "The drama is only pretend, promise." },
    { words: ["🥺", "🩹", "💗", "😮‍💨"], line: "Deep breath. Your answer is okay." },
    { words: ["🙈", "😞", "☁️", "💦"], line: "A shy little cloud floated through." },
    { words: ["😩", "🥲", "🫠", "💧"], line: "A very dramatic sigh, then a smile." }
  ];
  const reaction = reactions[noAttempts % reactions.length];
  response.textContent = reaction.line;
  for (let index = 0; index < 18; index += 1) {
    const item = document.createElement("span");
    item.className = "reaction";
    item.textContent = reaction.words[index % reaction.words.length];
    item.style.left = `${4 + Math.random() * 90}%`;
    const drift = Math.round(Math.random() * 150 - 75);
    item.style.setProperty("--drift", `${drift}px`);
    item.style.setProperty("--drift-back", `${-drift}px`);
    item.style.setProperty("--duration", `${5 + Math.random() * 1.8}s`);
    item.style.animationDelay = `${Math.random() * 500}ms`;
    effects.append(item);
    item.addEventListener("animationend", () => item.remove(), { once: true });
    window.setTimeout(() => item.remove(), 7600);
  }
  noAttempts += 1;
}

function moveNoButton(event) {
  if (event) event.preventDefault();
  const button = noButton.getBoundingClientRect();
  const padding = 16;
  const maxX = Math.max(padding, window.innerWidth - button.width - padding);
  const minY = Math.min(104, Math.max(padding, window.innerHeight - button.height - padding));
  const maxY = Math.max(minY, window.innerHeight - button.height - padding);
  let x = padding;
  let y = minY;
  let attempts = 0;
  do {
    x = Math.round(padding + Math.random() * Math.max(0, maxX - padding));
    y = Math.round(minY + Math.random() * Math.max(0, maxY - minY));
    attempts += 1;
  } while (event && event.clientX !== undefined && Math.hypot(x - event.clientX, y - event.clientY) < 150 && attempts < 12);
  if (noButton.parentElement !== proposal) proposal.append(noButton);
  noButton.style.position = "fixed";
  noButton.style.left = `${x}px`;
  noButton.style.top = `${y}px`;
  noButton.style.zIndex = "9";
  showReaction();
}

function resetNoButton() {
  choices.append(noButton);
  noButton.style.position = "";
  noButton.style.left = "";
  noButton.style.top = "";
  noButton.style.zIndex = "";
}

noButton.addEventListener("pointerenter", (event) => {
  if (event.pointerType === "mouse" && !noIsKeyboardFocused) moveNoButton(event);
});
noButton.addEventListener("pointerdown", (event) => {
  touchDecline = event.pointerType === "touch";
});
noButton.addEventListener("focus", () => { noIsKeyboardFocused = true; });
noButton.addEventListener("blur", () => { noIsKeyboardFocused = false; });
noButton.addEventListener("click", (event) => {
  if (touchDecline) {
    moveNoButton(event);
  } else if (event.detail === 0) {
    showReaction();
    response.textContent = "Thanks for being honest. There’s no pressure, and this page will stay right here.";
    noButton.textContent = "I understand";
    resetNoButton();
  } else {
    moveNoButton(event);
  }
  touchDecline = false;
});

function celebrate() {
  const icons = ["💖", "💕", "💗", "🦋", "✨", "🌷", "💞"];
  for (let index = 0; index < 42; index += 1) {
    const item = document.createElement("span");
    item.className = "confetti";
    item.textContent = icons[index % icons.length];
    item.style.left = `${Math.random() * 96}%`;
    const drift = Math.round(Math.random() * 80 - 40);
    item.style.setProperty("--x", `${drift}vw`);
    item.style.setProperty("--x-back", `${-drift * 0.6}vw`);
    item.style.setProperty("--duration", `${3.3 + Math.random() * 0.6}s`);
    item.style.animationDelay = `${Math.random() * 250}ms`;
    effects.append(item);
    item.addEventListener("animationend", () => item.remove(), { once: true });
    window.setTimeout(() => item.remove(), 4800);
  }
  bird.classList.remove("fly");
  void bird.offsetWidth;
  bird.classList.add("fly");
  window.setTimeout(() => {
    proposal.classList.remove("active");
    proposal.hidden = true;
    thankYou.hidden = false;
    thankYou.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
    createFlowers();
    createButterflies();
  }, 4200);
}

document.querySelector("#yes-button").addEventListener("click", celebrate);
document.querySelector("#back-button").addEventListener("click", () => {
  thankYou.hidden = true;
  thankYou.classList.remove("active");
  proposal.hidden = false;
  proposal.classList.add("active");
  noButton.textContent = "Not now";
  resetNoButton();
  response.textContent = "";
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function createFlowers() {
  const field = document.querySelector("#flower-field");
  if (field.childElementCount) return;
  const flowers = ["🌼", "🌸", "🌷", "🌻", "🌼", "🌸"];
  for (let i = 0; i < 42; i += 1) {
    const stem = document.createElement("span");
    stem.className = "meadow-flower";
    stem.dataset.flower = flowers[i % flowers.length];
    stem.style.left = `${(i / 42) * 100 + Math.random() * 2}%`;
    stem.style.setProperty("--height", `${48 + Math.random() * 145}px`);
    stem.style.setProperty("--size", `${17 + Math.random() * 15}px`);
    stem.style.setProperty("--sway", `${1.8 + Math.random() * 1.7}s`);
    stem.style.animationDelay = `${Math.random() * -4}s`;
    field.append(stem);
  }
}

function createButterflies() {
  const field = document.querySelector("#butterflies-layer");
  if (field.childElementCount) return;
  for (let index = 0; index < 18; index += 1) {
    const butterfly = document.createElement("span");
    butterfly.className = "butterfly";
    butterfly.textContent = "🦋";
    butterfly.style.setProperty("--left", `${Math.random() * 88 + 3}%`);
    butterfly.style.setProperty("--top", `${Math.random() * 54 + 14}%`);
    butterfly.style.setProperty("--size", `${1.2 + Math.random() * 1.2}rem`);
    butterfly.style.setProperty("--flight-time", `${7 + Math.random() * 9}s`);
    butterfly.style.setProperty("--flight-delay", `${Math.random() * -12}s`);
    field.append(butterfly);
  }
}

async function toggleMusic() {
  if (audio.paused) {
    try {
      if (!audio.src) audio.src = "assets/your-love.mp3";
      await audio.play();
      updateMusicButtons(true, "Pause music");
    } catch (error) {
      const missingAudio = error.name === "NotSupportedError" || audio.error;
      updateMusicButtons(false, missingAudio ? "Add audio file" : "Play music");
      if (response) {
        response.textContent = missingAudio
          ? "To add music, place an audio file you have permission to use at assets/your-love.mp3."
          : "Your browser couldn't start the audio. Please try again.";
      }
    }
  } else {
    audio.pause();
    updateMusicButtons(false, "Play music");
  }
}

function updateMusicButtons(isPlaying, label) {
  musicButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(isPlaying));
    const text = button.querySelector("#music-label") || button.querySelector("[data-music-label]");
    if (text) text.textContent = label;
  });
}

musicButtons.forEach((button) => button.addEventListener("click", toggleMusic));
audio.addEventListener("ended", () => updateMusicButtons(false, "Play music"));

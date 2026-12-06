// typewriter.js

const phrases = [
  "hi.",
  "welcome to synthware.cc.",
  "require script compendium maintainer.",
  "i'm so deviled rn",
  "holy devilation.",
  "should've blamed the lag.",
  "this website was created!",
  "Check out Rebellious Takeover!",
  "you should totally play Revolture's Trigger.",
  "Play SGR, like, yes.",
  "something bossfights is an awesome game.",
  "All things come to a end, eventually of course.",
  "Sell me this pen.",
  "I write LUAU but it feels like tearing my eyes out.",
  "Next RSC update in: 9999999999999999999 days!",
  "Thanks.",
  "I remember that.",
  "So easy.",
  "House music.",
  "Thou efforts are merely futile, foolish ones.",
  { text: "* heya.", style: "sans" }
];

// 15% of the time you just get one of these instead
const rarePhrases = [
  "// todo: write rare text",
  "38196",
  "print('hello world!')",
  "STUDIO SUCKS",
  "lets pelt David with stones",
  "is this working?",
  "soe, or goe?",
  "I AM VERY DETERMINED!",
  "incredible gassy god of somniagenesis...",
  "JakeDRavioli made the base of this page, go see his stuff.",
  "Made with AI (Actual Imagination)",
  "oh my fucking shitballs",
  "sell me this pen",
  "incognitro is hitting the griddy for ukraine",
  "CARAIO CRAUDEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE",
  "oh yes incog make those banishers",
  "oh yes pap work on sgr",
  "oh yes jake add those pillows",
  "MAKE WAY FOR BIG V.",
  "soeful goenem of destruction",
  "1 css plz?",
  "have you heard of the great gassy god?",
  "crash this",
  "you've been busy huh?",
  "rtkiotk9o329ykti30o2-0=3450p-;6y0-317yl0-13o0l5uk0oi9"
];

// changes every day by itself
const todayText = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
rarePhrases.push("today is " + todayText + ".");

const rareChance = 0.15;
const typeSpeed = 80;     // ms per letter typed
const deleteSpeed = 40;   // ms per letter deleted
const holdTime = 2200;    // how long a finished line stays on screen
const pauseTime = 400;    // gap before the next line starts

const typewriterEl = document.getElementById("typewriterText");

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

const quoteEl = typewriterEl ? typewriterEl.parentElement : null;

// a line is either plain text or { text, style: "sans" } for the comic sans one
function textOf(entry) {
  return typeof entry === "string" ? entry : entry.text;
}

function applyStyle(entry) {
  quoteEl.classList.toggle("sans", typeof entry !== "string" && entry.style === "sans");
}

let phraseIndex = Math.floor(Math.random() * phrases.length);
let charIndex = 0;
let isDeleting = false;

function typeLoop() {
  const entry = phrases[phraseIndex % phrases.length];
  const phrase = textOf(entry);
  applyStyle(entry);

  charIndex += isDeleting ? -1 : 1;
  typewriterEl.textContent = phrase.substring(0, charIndex);

  let delay = isDeleting ? deleteSpeed : typeSpeed;

  if (!isDeleting && charIndex === phrase.length) {
    delay = holdTime;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex++;
    delay = pauseTime;
  }

  setTimeout(typeLoop, delay);
}

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typewriterEl) {
  if (Math.random() < rareChance) {
    typewriterEl.textContent = pickRandom(rarePhrases);
  } else if (reducedMotion) {
    const entry = pickRandom(phrases);
    applyStyle(entry);
    typewriterEl.textContent = textOf(entry);
  } else {
    setTimeout(typeLoop, 600);
  }
}

const songs = [
  "/audios/Beowulf_Battle.mp3",
  "/audios/Bury_the Light.mp3",
  "/audios/Lock_&_Load.mp3",
  "/audios/Public_Enemy.mp3",
];

const last = localStorage.getItem("lastSong");
const choices = songs.filter(song => song !== last);
const pick = choices[Math.floor(Math.random() * choices.length)];
localStorage.setItem("lastSong", pick);

const music = new Audio(pick);
music.loop = true;
music.volume = 0.25;

music.play().catch(() => {
  const retry = () => music.play().catch(() => {});
  window.addEventListener("click", retry, { once: true });
  window.addEventListener("keydown", retry, { once: true });
});
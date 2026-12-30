const songs = [
  "audio/Beowulf Battle.mp3",
  "audio/Bury the Light.mp3",
  "audio/Lock & Load.mp3",
  "audio/Public Enemy.mp3",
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
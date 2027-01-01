const songs = [
  "/audios/BeowulfBattle.mp3",
  "/audios/BurytheLight.mp3",
  "/audios/LockLoad.mp3",
  "/audios/PublicEnemy.mp3",
  "/audios/Remi.mp3",
  "/audios/ShootTheWorks.mp3",
  "/audios/YoureMine.mp3",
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

music.addEventListener("playing", () => {
  if (pick.endsWith("/YoureMine.mp3")) {
    document.title = "ALTERED UltraRael - synthware.cc";
  }
});
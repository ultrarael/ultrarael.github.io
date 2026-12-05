// copy.js - click anything with a data-copy="..." to copy that text

// backup for browsers that block the normal clipboard
function fallbackCopy(text) {
  const box = document.createElement("textarea");
  box.value = text;
  box.style.position = "fixed";
  box.style.opacity = "0";
  document.body.appendChild(box);
  box.select();
  document.execCommand("copy");
  box.remove();
}

document.querySelectorAll("[data-copy]").forEach((button) => {
  const hint = button.querySelector(".tile-hint");
  const originalHint = hint.innerHTML;
  let resetTimer;

  button.addEventListener("click", async () => {
    const text = button.dataset.copy;

    try {
      await navigator.clipboard.writeText(text);
    } catch (error) {
      fallbackCopy(text);
    }

    // show "copied!" for a moment, then go back
    hint.innerHTML = '<i class="fa-solid fa-check"></i> copied!';
    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      hint.innerHTML = originalHint;
    }, 1500);
  });
});

// secrets.js - the hidden avatar click on the main page
// (the other two secrets are plain links in index.html)

const secretAvatar = document.querySelector(".avatar-wrap");
const avatarSecretUrl = "/bowser/";

secretAvatar.addEventListener("click", () => {
  location.href = avatarSecretUrl;
});

secretAvatar.addEventListener("keydown", (event) => {
  if (event.key === "Enter") location.href = avatarSecretUrl;
});

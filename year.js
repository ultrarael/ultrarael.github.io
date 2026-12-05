// year.js - keeps the footer year up to date
// shows "2026" this year, then "2026-2027" next year, and so on

const startYear = 2026;
const currentYear = new Date().getFullYear();
const yearText = currentYear > startYear ? startYear + "-" + currentYear : String(startYear);

document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = yearText;
});

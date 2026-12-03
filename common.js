// R1 · Burger menu
// The burger button opens and closes the menu on the phone.
// Clicking a link in the menu closes it.
const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav");

burger.addEventListener("click", () => {
  nav.classList.toggle("open");
});

const links = document.querySelectorAll(".nav a");
links.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

// R2 · Dark / light theme
// The button adds or removes the "dark" class on <body>.
// The choice is saved in localStorage, so it stays on every page and after reload.
const themeButton = document.querySelector(".theme-btn");

function setTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    themeButton.textContent = "Light";
  } else {
    document.body.classList.remove("dark");
    themeButton.textContent = "Dark";
  }
  localStorage.setItem("theme", theme);
}

// When the page opens, use the saved theme (or light if nothing is saved)
setTheme(localStorage.getItem("theme") || "light");

themeButton.addEventListener("click", () => {
  if (document.body.classList.contains("dark")) {
    setTheme("light");
  } else {
    setTheme("dark");
  }
});

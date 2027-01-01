document.documentElement.classList.add("js");

// Phone menu
const menuButton = document.querySelector(".menu-button");
const menu = document.getElementById("menu");

function setMenu(open) {
  menu.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("is-open")) {
    setMenu(false);
    menuButton.focus();
  }
});

// Highlight the section being read
const links = [...menu.querySelectorAll("a")];
const sections = links.map((link) => document.querySelector(link.getAttribute("href")));

function markSection() {
  let current = -1;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top < window.innerHeight * 0.35) current = i;
  });
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (atEnd) current = sections.length - 1;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);
markSection();

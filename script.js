// Experience: show or hide every role at once
const roles = [...document.querySelectorAll(".feeder")];
const toggleAll = document.getElementById("toggle-all");

function updateToggle() {
  const allOpen = roles.every((role) => role.open);
  toggleAll.textContent = allOpen ? "Hide all details" : "Show all details";
}

toggleAll.hidden = false;
toggleAll.addEventListener("click", () => {
  const open = !roles.every((role) => role.open);
  roles.forEach((role) => { role.open = open; });
  updateToggle();
});
roles.forEach((role) => role.addEventListener("toggle", updateToggle));

// Printing the page includes every role
window.addEventListener("beforeprint", () => roles.forEach((role) => { role.open = true; }));

// Contact: copy the email address
const copyButton = document.getElementById("copy-email");
const statusText = document.getElementById("status");

if (navigator.clipboard) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    let message = "Email copied";
    try {
      await navigator.clipboard.writeText("sannalex627@gmail.com");
    } catch {
      message = "Couldn't copy. Select the address instead.";
    }
    copyButton.textContent = message;
    statusText.textContent = message;
    setTimeout(() => {
      copyButton.textContent = "Copy email";
      statusText.textContent = "";
    }, 2500);
  });
}

// Top bar: mark the section being read
const links = [...document.querySelectorAll(".bar nav a")];
const sections = links.map((link) => document.querySelector(link.getAttribute("href")));

function markSection() {
  const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  let current = -1;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top < window.innerHeight * 0.4) current = i;
  });
  if (atEnd) current = sections.length - 1;
  links.forEach((link, i) => {
    if (i === current) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

window.addEventListener("scroll", markSection, { passive: true });
window.addEventListener("resize", markSection);
markSection();

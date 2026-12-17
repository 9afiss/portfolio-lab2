// ==========================================================
// script.js: all the interactive parts of Nafis's Lab 2 website
// ==========================================================

// Some people turn on "reduce motion" on their device.
// We check it once and skip animations for them.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


// ---------- 1. Menu button on phones ----------
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

function setMenu(isOpen) {
  navLinks.classList.toggle("open", isOpen);
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.textContent = isOpen ? "Close" : "Menu";
}

menuButton.addEventListener("click", function () {
  const isOpen = navLinks.classList.contains("open");
  setMenu(!isOpen);
});

// Close the menu after a link is tapped
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    setMenu(false);
  });
});


// ---------- 2. Changing words under the name ----------
const roles = [
  "Accounting student",
  "Fast-bowling all-rounder",
  "Speaker of four languages",
  "Future CPA"
];
const roleElement = document.getElementById("rotating-role");
let roleIndex = 0;

if (!reduceMotion) {
  setInterval(function () {
    roleIndex = (roleIndex + 1) % roles.length;   // go to the next role, then back to the first
    roleElement.classList.add("fade");            // fade the old words out
    setTimeout(function () {
      roleElement.textContent = roles[roleIndex];
      roleElement.classList.remove("fade");       // fade the new words in
    }, 300);
  }, 2600);
}


// ---------- 3. Scoreboard numbers count up ----------
const counters = document.querySelectorAll("[data-count]");

counters.forEach(function (counter) {
  if (reduceMotion) return;                       // keep the final number as it is

  const target = Number(counter.dataset.count);
  const suffix = counter.dataset.suffix || "";    // for example the "+" in "4+"
  let current = 0;
  counter.textContent = "0";

  const timer = setInterval(function () {
    current = current + 1;
    if (current >= target) {
      counter.textContent = target + suffix;
      clearInterval(timer);
    } else {
      counter.textContent = current;
    }
  }, 140);
});


// ---------- 4. Say hello in my languages ----------
const greetings = {
  en: { text: "Hi, I'm Nafis.", dir: "ltr" },
  bn: { text: "হ্যালো, আমি নাফিস।", dir: "ltr" },
  hi: { text: "नमस्ते, मैं नफ़ीस हूँ।", dir: "ltr" },
  ur: { text: "سلام، میں نفیس ہوں۔", dir: "rtl" }   // Urdu is written right to left
};

const greetingText = document.getElementById("greeting-text");
const langButtons = document.querySelectorAll(".lang-button");

langButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const lang = button.dataset.lang;
    greetingText.textContent = greetings[lang].text;
    greetingText.setAttribute("lang", lang);
    greetingText.setAttribute("dir", greetings[lang].dir);

    // Only the clicked button looks selected
    langButtons.forEach(function (otherButton) {
      otherButton.setAttribute("aria-pressed", "false");
    });
    button.setAttribute("aria-pressed", "true");
  });
});


// ---------- 5. Underline the menu link for the section on screen ----------
const sections = document.querySelectorAll("main section[id]");

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      navLinks.querySelectorAll("a").forEach(function (link) {
        const isCurrent = link.getAttribute("href") === "#" + entry.target.id;
        link.classList.toggle("active", isCurrent);
      });
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });

sections.forEach(function (section) {
  observer.observe(section);
});


// ---------- 6. Contact form ----------
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

form.addEventListener("submit", function (event) {
  event.preventDefault();                         // stop the page from reloading

  const name = document.getElementById("contact-name").value.trim();
  const email = document.getElementById("contact-email").value.trim();
  const message = document.getElementById("contact-message").value.trim();

  // Check that every box is filled in
  if (name === "" || email === "" || message === "") {
    formStatus.textContent = "Fill in your name, email and message.";
    return;
  }

  // A simple check that the email looks like name@example.com
  if (!email.includes("@") || !email.includes(".")) {
    formStatus.textContent = "Enter an email address like name@example.com.";
    return;
  }

  // Build an email and open it in the visitor's email app
  const subject = "Message from " + name;
  const body = message + "\n\nFrom: " + name + " (" + email + ")";
  window.location.href = "mailto:chynafisabdullah@gmail.com"
    + "?subject=" + encodeURIComponent(subject)
    + "&body=" + encodeURIComponent(body);

  formStatus.textContent = "Your email app is opening with your message.";
});


// ---------- 7. Copy email address ----------
const copyButton = document.getElementById("copy-email");
const copyStatus = document.getElementById("copy-status");

copyButton.addEventListener("click", function () {
  navigator.clipboard.writeText("chynafisabdullah@gmail.com")
    .then(function () {
      copyStatus.textContent = "Email address copied.";
    })
    .catch(function () {
      copyStatus.textContent = "Couldn't copy. Select the address above and copy it.";
    });
});


// ---------- 8. Back to top button ----------
const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function () {
  backToTop.classList.toggle("show", window.scrollY > 600);
});

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
});


// ---------- 9. Current year in the footer ----------
document.getElementById("year").textContent = new Date().getFullYear();

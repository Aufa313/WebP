// 1. Inisialisasi AOS
AOS.init({
  duration: 1000,
  once: false,
  mirror: true,
});

// 2. Gabungan Efek Mengetik
const typingElement = document.getElementById("typing-effect");
const words = [
  "Fintech Enthusiast",
  "Cybersecurity",
  "AI Developer",
  "Informatics Student",
  "Tech Enthusiast",
];
let wordIdx = 0,
  charIdx = 0,
  isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIdx];
  typingElement.textContent = isDeleting
    ? currentWord.substring(0, charIdx--)
    : currentWord.substring(0, charIdx++);

  let speed = isDeleting ? 50 : 150;

  if (!isDeleting && charIdx > currentWord.length) {
    isDeleting = true;
    speed = 2000;
  } else if (isDeleting && charIdx < 0) {
    isDeleting = false;
    wordIdx = (wordIdx + 1) % words.length;
    charIdx = 0;
    speed = 500;
  }
  setTimeout(typeEffect, speed);
}

// 3. Dark Mode Logic
const darkModeToggle = document.getElementById("dark-mode-toggle");
const themeIcon = document.getElementById("theme-icon");

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeIcon.classList.replace("fa-moon", "fa-sun");
}

darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  themeIcon.classList.replace(
    isDark ? "fa-moon" : "fa-sun",
    isDark ? "fa-sun" : "fa-moon",
  );
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// 4. Navbar Scroll & Progress Bar
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  const progressBar = document.getElementById("scroll-progress");

  // Efek Navbar
  navbar.classList.toggle("scrolled", window.scrollY > 50);

  // Progress Bar
  const winScroll =
    document.body.scrollTop || document.documentElement.scrollTop;
  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  const scrolled = (winScroll / height) * 100;
  progressBar.style.width = scrolled + "%";
});

document.addEventListener("DOMContentLoaded", typeEffect);

// Form Saran
const saranForm = document.getElementById("saran-form");

if (saranForm) {
  saranForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const nama = document.getElementById("namaSaran").value;

    //
    alert(`Halo ${nama}, terima kasih atas sarannya!`);

    saranForm.reset();
  });
}

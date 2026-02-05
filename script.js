// ✅ Valentine "Yes" message
function sayYes() {
  const answer = document.getElementById("answer");
  answer.innerHTML = "YAY 💕 I can’t wait to celebrate with you. Happy Valentine’s Day My Beautiful Wife ❤️❤️❤️❤️";
  answer.style.marginTop = "80px";
}

// ✅ "No" button runs away (Yes-only vibe 😏)
const noBtn = document.getElementById("noBtn");
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

function moveNoButton() {
  const padding = 20;
  const maxX = window.innerWidth - noBtn.offsetWidth - padding;
  const maxY = window.innerHeight - noBtn.offsetHeight - padding;

  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);

  noBtn.style.position = "fixed";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

// ✅ Floating hearts animation
const heartsContainer = document.getElementById("hearts-container");
const heartEmojis = ["💗", "💖", "💘", "💕", "💞", "💓"];

function spawnHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];

  const left = Math.random() * 100;
  const duration = 5 + Math.random() * 4; // 5–9s
  const size = 14 + Math.random() * 18;   // 14–32px
  const drift = (Math.random() * 120 - 60).toFixed(0) + "px";

  heart.style.left = left + "vw";
  heart.style.fontSize = size + "px";
  heart.style.animationDuration = duration + "s";
  heart.style.setProperty("--drift", drift);

  heartsContainer.appendChild(heart);

  setTimeout(() => heart.remove(), duration * 1000);
}

setInterval(spawnHeart, 250);


// ✅ Countdown to Valentine's Day (Feb 14, 2026)
const countdownEl = document.getElementById("countdown");
const valentineDate = new Date("2026-02-14T00:00:00");

function updateCountdown() {
  const now = new Date();
  const diff = valentineDate - now;

  if (diff <= 0) {
    countdownEl.textContent = "It’s Valentine’s Day! 💘";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diff / (1000 * 60)) % 60);
  const secs = Math.floor((diff / 1000) % 60);

  countdownEl.textContent = `${days}d ${hours}h ${mins}m ${secs}s`;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ✅ Photo zoom modal
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const closeModal = document.getElementById("closeModal");

document.querySelectorAll(".photo").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "flex";
    modal.setAttribute("aria-hidden", "false");
    modalImg.src = img.src;
  });
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
  modal.setAttribute("aria-hidden", "true");
});

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    modal.setAttribute("aria-hidden", "true");
  }
});

/* Customize these values when you add more photos or change the message. */
const COUNTDOWN_SECONDS = 5;
const typewriterText =
  "On this beautiful day, I hope your heart feels how loved, cherished, and special you are. May every dream you hold come closer, every smile stay longer, and every new year of your life bring more magic than the last.";

const loader = document.getElementById("loader");
const countdown = document.getElementById("countdown");
const page = document.getElementById("page");
const postcard = document.getElementById("postcard");
const postcardStage = document.getElementById("postcardStage");
const typewriter = document.getElementById("typewriter");
const musicPlayer = document.getElementById("musicPlayer");
const birthdaySong = document.getElementById("birthdaySong");
const playBtn = document.getElementById("playBtn");
const pauseBtn = document.getElementById("pauseBtn");
const volumeControl = document.getElementById("volumeControl");
const character = document.getElementById("character");
const answerMessage = document.getElementById("answerMessage");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const celebrationLayer = document.getElementById("celebrationLayer");

/* Volume set from slider; will auto-play after countdown. */
birthdaySong.volume = Number(volumeControl.value);

/* Star particles for the black countdown screen. */
const starCanvas = document.getElementById("starCanvas");
const starCtx = starCanvas.getContext("2d");
let stars = [];

function resizeCanvas(canvas) {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  return ratio;
}

function createStars() {
  const count = Math.min(120, Math.floor(window.innerWidth / 9));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * starCanvas.width,
    y: Math.random() * starCanvas.height,
    radius: Math.random() * 2 + 0.4,
    speed: Math.random() * 0.35 + 0.08,
    alpha: Math.random() * 0.75 + 0.25
  }));
}

function drawStars() {
  starCtx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  stars.forEach((star) => {
    star.y -= star.speed;
    if (star.y < -10) {
      star.y = starCanvas.height + 10;
      star.x = Math.random() * starCanvas.width;
    }
    starCtx.beginPath();
    starCtx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    starCtx.fillStyle = `rgba(255,255,255,${star.alpha})`;
    starCtx.shadowColor = "#ff9fce";
    starCtx.shadowBlur = 12;
    starCtx.fill();
  });
  requestAnimationFrame(drawStars);
}

resizeCanvas(starCanvas);
createStars();
drawStars();

/* Fireworks canvas used after the final YES celebration. */
const fireworksCanvas = document.getElementById("fireworksCanvas");
const fireworksCtx = fireworksCanvas.getContext("2d");
let fireworks = [];
let fireworksRunning = false;

function launchFirework() {
  const colors = ["#ffd166", "#ff5d8f", "#7ee7ff", "#7ef2c4", "#ffffff"];
  const x = Math.random() * fireworksCanvas.width;
  const y = Math.random() * fireworksCanvas.height * 0.52 + fireworksCanvas.height * 0.08;
  for (let i = 0; i < 44; i += 1) {
    const angle = (Math.PI * 2 * i) / 44;
    const velocity = Math.random() * 4 + 2;
    fireworks.push({
      x,
      y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity,
      life: 70,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}
function drawFireworks() {
  fireworksCtx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
  fireworks = fireworks.filter((particle) => particle.life > 0);
  fireworks.forEach((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.vy += 0.035;
    particle.life -= 1;
    fireworksCtx.globalAlpha = particle.life / 70;
    fireworksCtx.fillStyle = particle.color;
    fireworksCtx.beginPath();
    fireworksCtx.arc(particle.x, particle.y, 4, 0, Math.PI * 2);
    fireworksCtx.fill();
  });
  fireworksCtx.globalAlpha = 1;

  if (fireworksRunning) {
    requestAnimationFrame(drawFireworks);
  }
}

function startFireworks() {
  if (fireworksRunning) return;
  fireworksRunning = true;
  drawFireworks();
  const interval = setInterval(launchFirework, 420);
  setTimeout(() => {
    clearInterval(interval);
    fireworksRunning = false;
  }, 9000);
}

function fitCanvases() {
  resizeCanvas(starCanvas);
  resizeCanvas(fireworksCanvas);
  createStars();
}

window.addEventListener("resize", fitCanvases);
fitCanvases();

/* Countdown runs for exactly 10 seconds before the postcard appears. */
let remaining = COUNTDOWN_SECONDS;
countdown.textContent = remaining;

const countdownTimer = setInterval(() => {
  remaining -= 1;
  countdown.textContent = remaining;
  if (remaining <= 0) {
    clearInterval(countdownTimer);
    beginPostcardSequence();
  }
}, 1000);

function beginPostcardSequence() {
  loader.classList.add("is-gone");
  page.classList.remove("is-hidden");
  /* Hide the postcard stage entirely — no flip animation. */
  postcardStage.style.display = "none";
  startBirthdayExperience();
}

function startBirthdayExperience() {
  document.body.style.overflow = "";
  musicPlayer.classList.remove("is-hidden");
  /* Auto-start music immediately when the page begins. */
  birthdaySong.muted = false;
  birthdaySong.play().catch(() => {
    /* Browser blocked autoplay — user can press Play manually. */
    playBtn.classList.add("needs-click");
  });
  document.getElementById("message").scrollIntoView({ behavior: "smooth" });
  typeMessage();
}

/* Small synthesized chime so the opening sound works without an extra file. */
function playOpeningSound() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  const ctx = new AudioCtx();
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((note, index) => {
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = note;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime + index * 0.11);
    gain.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + index * 0.11 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + index * 0.11 + 0.6);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    oscillator.start(ctx.currentTime + index * 0.11);
    oscillator.stop(ctx.currentTime + index * 0.11 + 0.65);
  });
}
/* Typewriter message animation. */
function typeMessage() {
  let index = 0;
  const timer = setInterval(() => {
    typewriter.textContent = typewriterText.slice(0, index);
    index += 1;
    if (index > typewriterText.length) clearInterval(timer);
  }, 38);
}

/* Sparkles around the opening card. */
function createSparkles(parent, amount) {
  for (let i = 0; i < amount; i += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "spark burst-item";
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.bottom = `${Math.random() * 52}%`;
    sparkle.style.animationDuration = `${Math.random() * 1.7 + 1.6}s`;
    parent.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 3400);
  }
}
/* Carousel: add more .photo-card elements in HTML and this logic will include them. */
const cards = [...document.querySelectorAll(".photo-card")];
let activeIndex = 0;

function updateCarousel() {
  cards.forEach((card, index) => {
    card.classList.remove("active", "prev", "next");
    if (index === activeIndex) card.classList.add("active");
    else if (index === (activeIndex + 1) % cards.length) card.classList.add("next");
    else card.classList.add("prev");
  });
}

document.querySelector(".carousel-btn.next").addEventListener("click", () => {
  activeIndex = (activeIndex + 1) % cards.length;
  updateCarousel();
});

document.querySelector(".carousel-btn.prev").addEventListener("click", () => {
  activeIndex = (activeIndex - 1 + cards.length) % cards.length;
  updateCarousel();
});

setInterval(() => {
  activeIndex = (activeIndex + 1) % cards.length;
  updateCarousel();
}, 4600);

/* Scroll reveal for timeline cards. */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.22 }
);

document.querySelectorAll(".reveal").forEach((card) => revealObserver.observe(card));

/* Music controls. */
playBtn.addEventListener("click", () => {
  birthdaySong.muted = false;
  birthdaySong.play();
});
pauseBtn.addEventListener("click", () => birthdaySong.pause());

volumeControl.addEventListener("input", (event) => {
  birthdaySong.volume = Number(event.target.value);
  birthdaySong.muted = birthdaySong.volume === 0;
});

/* Cute response interaction. */
yesBtn.addEventListener("click", () => {
  character.classList.remove("sad");
  character.classList.add("dancing");
  answerMessage.textContent = "Thank You ❤️ You Made My Day Special!";
  releaseCelebration();
  startFireworks();
  showFinalWish();
});
noBtn.addEventListener("click", () => {
  character.classList.remove("dancing");
  character.classList.add("sad");
  answerMessage.textContent = "Oh No 😢 Let Me Try Again!";
  setTimeout(() => {
    character.classList.remove("sad");
    character.classList.add("dancing");
    answerMessage.textContent = "How about now? I added extra sparkle for you!";
    releaseCelebration(18);
    setTimeout(() => character.classList.remove("dancing"), 1800);
  }, 3000);
});

function releaseCelebration(amount = 55) {
  const icons = ["❤️", "🎈", "✨", "🎊", "💖"];
  for (let i = 0; i < amount; i += 1) {
    const item = document.createElement("span");
    item.className = "burst-item";
    item.textContent = icons[Math.floor(Math.random() * icons.length)];
    item.style.left = `${Math.random() * 100}%`;
    item.style.animationDelay = `${Math.random() * 0.8}s`;
    item.style.animationDuration = `${Math.random() * 2.3 + 3.2}s`;
    celebrationLayer.appendChild(item);
    setTimeout(() => item.remove(), 6500);
  }
}

function showFinalWish() {
  const wish = document.createElement("div");
  wish.className = "floating-wish";
  wish.textContent = "Wishing You Endless Happiness, Love, and Success ❤️";
  celebrationLayer.appendChild(wish);
  setTimeout(() => wish.remove(), 5600);
}

/* ── Video Box: big play button hides overlay and starts the video ── */
const birthdayVideo = document.getElementById("birthdayVideo");
const videoOverlay  = document.getElementById("videoOverlay");
const bigPlayBtn    = document.getElementById("bigPlayBtn");

if (bigPlayBtn && birthdayVideo && videoOverlay) {
  bigPlayBtn.addEventListener("click", () => {
    videoOverlay.classList.add("hidden");
    birthdayVideo.play().catch(() => {/* autoplay blocked, user initiated so it should work */});
  });

  /* If user pauses and then clicks play on native controls, keep overlay hidden */
  birthdayVideo.addEventListener("play", () => {
    videoOverlay.classList.add("hidden");
  });

  /* Show overlay again only if the video ends, so user can replay */
  birthdayVideo.addEventListener("ended", () => {
    videoOverlay.classList.remove("hidden");
  });
}
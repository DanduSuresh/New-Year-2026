document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("start-btn");
  const nameInput = document.getElementById("name-input");
  const inputSection = document.getElementById("input-section");
  const welcomeSection = document.getElementById("welcome-section");
  const displayName = document.getElementById("display-name");

  // Countdown elements
  const daysEl = document.getElementById("days");
  const hoursEl = document.getElementById("hours");
  const minutesEl = document.getElementById("minutes");
  const secondsEl = document.getElementById("seconds");

  const targetDate = new Date("January 1, 2026 00:00:00").getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
      // Already 2026!
      daysEl.innerText = "00";
      hoursEl.innerText = "00";
      minutesEl.innerText = "00";
      secondsEl.innerText = "00";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.innerText = String(days).padStart(2, "0");
    hoursEl.innerText = String(hours).padStart(2, "0");
    minutesEl.innerText = String(minutes).padStart(2, "0");
    secondsEl.innerText = String(seconds).padStart(2, "0");
  }

  // Update every second
  setInterval(updateCountdown, 1000);
  updateCountdown(); // Initial call

  // Surprise Fireworks Logic
  const canvas = document.getElementById("surprise-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  class Particle {
    constructor(x, y, color) {
      this.x = x;
      this.y = y;
      this.color = color;
      this.velocity = {
        x: (Math.random() - 0.5) * 8,
        y: (Math.random() - 0.5) * 8,
      };
      this.alpha = 1;
      this.friction = 0.95;
    }

    draw() {
      ctx.globalAlpha = this.alpha;
      ctx.beginPath();
      ctx.arc(this.x, this.y, 2, 0, Math.PI * 2, false);
      ctx.fillStyle = this.color;
      ctx.fill();
    }

    update() {
      this.velocity.x *= this.friction;
      this.velocity.y *= this.friction;
      this.x += this.velocity.x;
      this.y += this.velocity.y;
      this.alpha -= 0.01;
    }
  }

  function createFirework(x, y) {
    const colors = ["#ffd700", "#ffffff", "#ff00ff", "#00ffff", "#ff4500"];
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 40; i++) {
      particles.push(new Particle(x, y, color));
    }
  }

  function animateSurprise() {
    if (particles.length === 0 && welcomeSection.classList.contains("hidden"))
      return;

    requestAnimationFrame(animateSurprise);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {
      if (particle.alpha <= 0) {
        particles.splice(index, 1);
      } else {
        particle.update();
        particle.draw();
      }
    });

    if (Math.random() < 0.05 && !welcomeSection.classList.contains("hidden")) {
      createFirework(
        Math.random() * canvas.width,
        Math.random() * canvas.height
      );
    }
  }

  function startCelebration() {
    const name = nameInput.value.trim();
    if (name === "") {
      alert("Please enter your name to start the celebration!");
      return;
    }

    displayName.innerText = name;

    // Switch sections
    inputSection.classList.add("hidden");
    setTimeout(() => {
      inputSection.style.display = "none";
      welcomeSection.style.display = "block";
      setTimeout(() => {
        welcomeSection.classList.remove("hidden");
        welcomeSection.classList.add("fade-in");
        // Trigger initial fireworks
        for (let i = 0; i < 5; i++) {
          setTimeout(
            () =>
              createFirework(
                Math.random() * canvas.width,
                Math.random() * canvas.height
              ),
            i * 300
          );
        }
        animateSurprise();
      }, 50);
    }, 500);
  }

  startBtn.addEventListener("click", startCelebration);

  nameInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      startCelebration();
    }
  });

  // Simple star background generation
  const starsContainer = document.querySelector(".stars-container");
  for (let i = 0; i < 100; i++) {
    const star = document.createElement("div");
    star.style.position = "absolute";
    star.style.width = Math.random() * 2 + "px";
    star.style.height = star.style.width;
    star.style.background = "white";
    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";
    star.style.opacity = Math.random();
    star.style.borderRadius = "50%";
    starsContainer.appendChild(star);
  }
});

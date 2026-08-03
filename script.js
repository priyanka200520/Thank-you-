const makeStars = (containerSelector, amount, className) => {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  for (let i = 0; i < amount; i++) {
    const star = document.createElement("span");
    star.className = className;

    const size = Math.random() * 2.6 + 0.7;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    star.style.animationDuration = `${2 + Math.random() * 4}s`;

    container.appendChild(star);
  }
};

makeStars(".stars", 120, "star");
makeStars(".space-stars", 220, "space-star");

const bubbleContainer = document.querySelector(".bubbles");

if (bubbleContainer) {
  for (let i = 0; i < 38; i++) {
    const bubble = document.createElement("span");
    bubble.className = "bubble";

    const size = Math.random() * 20 + 6;
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${Math.random() * 100}%`;
    bubble.style.animationDuration = `${8 + Math.random() * 10}s`;
    bubble.style.animationDelay = `${Math.random() * 10}s`;

    bubbleContainer.appendChild(bubble);
  }
}

const particleContainer = document.querySelector(".particles");

if (particleContainer) {
  for (let i = 0; i < 90; i++) {
    const particle = document.createElement("span");
    particle.className = "particle";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;
    particle.style.animationDelay = `${Math.random() * 7}s`;

    particleContainer.appendChild(particle);
  }
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.28 }
);

document.querySelectorAll(".reveal").forEach((item) => {
  revealObserver.observe(item);
});

const shootingStarsContainer = document.querySelector(".shooting-stars");

function createShootingStar() {
  if (!shootingStarsContainer) return;

  const star = document.createElement("span");
  star.className = "shooting-star";
  star.style.left = `${55 + Math.random() * 50}%`;
  star.style.top = `${Math.random() * 45}%`;
  star.style.animationDuration = `${1.1 + Math.random() * 0.8}s`;

  shootingStarsContainer.appendChild(star);

  setTimeout(() => star.remove(), 2200);
}

setInterval(createShootingStar, 1700);

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY;
  const moon = document.querySelector(".moon-wrap");
  const ocean = document.querySelector(".ocean");
  const heroCopy = document.querySelector(".hero-copy");

  if (moon) {
    moon.style.transform = `translateX(-50%) translateY(${scrollY * 0.12}px)`;
  }

  if (ocean) {
    ocean.style.transform = `translateY(${-Math.min(scrollY * 0.22, 180)}px)`;
  }

  if (heroCopy) {
    heroCopy.style.opacity = `${Math.max(0, 1 - scrollY / 620)}`;
    heroCopy.style.transform = `translateY(${scrollY * 0.08}px)`;
  }
});
const ocean = document.querySelector(".ocean");

if (ocean) {
  for (let i = 0; i < 30; i++) {
    const sparkle = document.createElement("span");

    sparkle.className = "water-sparkle";

    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${10 + Math.random() * 75}%`;

    sparkle.style.animationDelay = `${Math.random() * 4}s`;
    sparkle.style.animationDuration = `${2 + Math.random() * 3}s`;

    ocean.appendChild(sparkle);
  }
}

const openLetter = document.getElementById("openLetter");
const letter = document.getElementById("letter");
const letterCard = document.querySelector(".letter-card");
const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

openLetter.addEventListener("click", () => {
  letter.scrollIntoView({ behavior: "smooth" });
  window.setTimeout(() => letterCard.classList.add("visible"), 250);
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      letterCard.classList.add("visible");
      observer.disconnect();
    }
  });
}, { threshold: 0.2 });
observer.observe(letterCard);

surpriseButton.addEventListener("click", () => {
  surpriseMessage.hidden = false;
  surpriseButton.textContent = "Surprise opened ❤️";
  surpriseButton.disabled = true;
  burstHearts(14);
});

function makeHeart() {
  const field = document.querySelector(".sparkle-field");
  const heart = document.createElement("span");
  heart.className = "floating-heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "✧";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 19}px`;
  heart.style.animationDuration = `${7 + Math.random() * 7}s`;
  field.appendChild(heart);
  heart.addEventListener("animationend", () => heart.remove());
}
function burstHearts(count) {
  for (let i = 0; i < count; i++) {
    window.setTimeout(makeHeart, i * 90);
  }
}
window.setInterval(makeHeart, 650);

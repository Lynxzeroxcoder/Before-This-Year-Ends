const letter = document.querySelector(".letter");
const openLetter = document.getElementById("openLetter");
const surpriseBtn = document.getElementById("surpriseBtn");
const finalMessage = document.getElementById("finalMessage");

openLetter.addEventListener("click", () => {
  document.getElementById("letter").scrollIntoView({behavior:"smooth"});
  letter.classList.add("show");
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold:0.18});
revealObserver.observe(letter);

function addHeart(){
  const layer = document.getElementById("particles");
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = Math.random() > .35 ? "♡" : "✧";
  heart.style.left = `${Math.random()*100}%`;
  heart.style.fontSize = `${12+Math.random()*22}px`;
  heart.style.animationDuration = `${8+Math.random()*7}s`;
  layer.appendChild(heart);
  heart.addEventListener("animationend",()=>heart.remove());
}
const heartTimer = window.setInterval(addHeart, 520);

surpriseBtn.addEventListener("click",()=>{
  finalMessage.hidden = false;
  surpriseBtn.textContent = "A wish for you ♡";
  for(let i=0;i<22;i++) window.setTimeout(addHeart,i*65);
});

const card = document.getElementById("card");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const msg = document.getElementById("loveMsg");

// Initial position of No button
noBtn.style.left = "230px";
noBtn.style.top = "140px";

// Move No button on hover
noBtn.addEventListener("mouseover", () => {
  const maxX = card.clientWidth - noBtn.offsetWidth - 10;
  const maxY = card.clientHeight - noBtn.offsetHeight - 10;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

// Yes button click => show message + fireworks + hearts
yesBtn.addEventListener("click", () => {
  msg.style.display = "block";
  noBtn.remove(); // Remove No button

  for (let i = 0; i < 35; i++) {
    createFirework();
    createHeart();
  }
});

function createFirework() {
  const fw = document.createElement("div");
  fw.className = "firework";
  fw.textContent = "🎆";
  fw.style.left = Math.random() * window.innerWidth + "px";
  fw.style.top = Math.random() * window.innerHeight + "px";
  document.body.appendChild(fw);
  setTimeout(() => fw.remove(), 1500);
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "❤️";
  heart.style.left = Math.random() * window.innerWidth + "px";
  heart.style.top = window.innerHeight - 40 + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 2000);
}

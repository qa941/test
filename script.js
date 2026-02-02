/***********************
 * FLOWER BACKGROUND
 ***********************/
const canvas = document.querySelector('#canvas');
const ctx = canvas.getContext('2d');

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener('resize', resize);

const pointer = { x: 0, y: 0, clicked: false };

canvas.addEventListener('mousedown', e => {
  pointer.x = e.clientX / canvas.width;
  pointer.y = e.clientY / canvas.height;
  pointer.clicked = true;
});
canvas.addEventListener('mouseup', () => pointer.clicked = false);

class Flower {
  constructor(x, y) {
    this.x = x * canvas.width;
    this.y = y * canvas.height;
    this.height = 0;
    this.maxHeight = 100 + Math.random() * 80;
    this.color = `hsl(${Math.random()*360}, 80%, 70%)`;
  }

  grow() {
    if (this.height < this.maxHeight) this.height += 2;
  }

  drawStem() {
    ctx.strokeStyle = '#4caf50';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x, this.y - this.height);
    ctx.stroke();
  }

  drawPetals() {
    const cx = this.x;
    const cy = this.y - this.height;
    const petals = 5;

    for (let i = 0; i < petals; i++) {
      const angle = (Math.PI * 2 / petals) * i;
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.ellipse(
        cx + Math.cos(angle) * 10,
        cy + Math.sin(angle) * 10,
        8, 14,
        angle,
        0, Math.PI * 2
      );
      ctx.fill();
    }
  }

  draw() {
    this.grow();
    this.drawStem();
    if (this.height >= this.maxHeight) this.drawPetals();
  }
}

const flowers = [];

function animate() {
  requestAnimationFrame(animate);

  if (pointer.clicked) {
    flowers.push(new Flower(pointer.x, pointer.y));
    pointer.clicked = false;
  }

  flowers.forEach(f => f.draw());
}
animate();


/***********************
 * ENVELOPE OPEN
 ***********************/
const envelope = document.getElementById("envelope");
const envelopeOpen = document.getElementById("envelope-open");
const letter = document.getElementById("letter");

let opened = false;

envelope.addEventListener("click", () => {
  if (opened) return;
  opened = true;

  envelope.style.transform = "scale(0.8)";
  envelope.style.opacity = "0";

  setTimeout(() => {
    envelope.classList.add("hidden");
    envelopeOpen.classList.remove("hidden");

    // small bounce effect
    envelopeOpen.style.transform = "scale(1.1)";
    setTimeout(() => envelopeOpen.style.transform = "scale(1)", 200);

    // Show letter
    setTimeout(() => letter.classList.remove("hidden"), 500);

    // Start heart animation
    spawnHearts();
  }, 500);
});


/***********************
 * HEART ANIMATION
 ***********************/
function spawnHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "💗";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight - 20 + "px";
    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2000);
  }, 400);
}


/***********************
 * "NO" BUTTON RUNS AWAY
 ***********************/
const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseenter", () => {
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 200 - 100;

  noBtn.style.transform = `translate(${x}px, ${y}px)`;
});


/***********************
 * YES BUTTON → FIREWORKS & POPUP
 ***********************/
const yesBtn = document.getElementById("yesBtn");
const fireworksCanvas = document.getElementById("fireworks");
const popup = document.getElementById("thank-popup");

yesBtn.addEventListener("click", () => {
  popup.classList.remove("hidden");
  fireworksCanvas.classList.remove("hidden");
  startFireworks();
});


/***********************
 * SIMPLE FIREWORKS
 ***********************/
const fctx = fireworksCanvas.getContext("2d");

function resizeFireworks() {
  fireworksCanvas.width = window.innerWidth;
  fireworksCanvas.height = window.innerHeight;
}
resizeFireworks();
window.addEventListener('resize', resizeFireworks);

let particles = [];

function startFireworks() {
  setInterval(() => {
    createFirework(Math.random() * fireworksCanvas.width, Math.random() * fireworksCanvas.height * 0.5);
  }, 500);

  animateFireworks();
}

function createFirework(x, y) {
  for (let i = 0; i < 40; i++) {
    particles.push({
      x, y,
      angle: Math.random() * Math.PI * 2,
      speed: 2 + Math.random() * 3,
      life: 60,
      color: `hsl(${Math.random()*360}, 100%, 70%)`
    });
  }
}

function animateFireworks() {
  requestAnimationFrame(animateFireworks);

  fctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);

  particles.forEach((p, i) => {
    p.x += Math.cos(p.angle) * p.speed;
    p.y += Math.sin(p.angle) * p.speed;
    p.life--;

    fctx.fillStyle = p.color;
    fctx.beginPath();
    fctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    fctx.fill();

    if (p.life <= 0) particles.splice(i, 1);
  });
}

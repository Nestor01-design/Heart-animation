const canvas = document.getElementById("heart");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);

// Heart equation
function heart(t) {
  const x = 16 * Math.pow(Math.sin(t), 3);

  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);

  return {
    x: x * 18,
    y: -y * 18
  };
}

class Particle {
  constructor() {
    this.reset();
  }

  reset() {
    this.t = Math.random() * Math.PI * 2;

    const p = heart(this.t);

    this.x = canvas.width / 2 + p.x;
    this.y = canvas.height / 2 + p.y;

    this.life = 150;

    this.vx = (Math.random() - 0.5) * 2;
    this.vy = (Math.random() - 0.5) * 2;

    this.size = Math.random() * 2 + 1;

    this.color = `rgba(
      255,
      ${80 + Math.random() * 70},
      ${60 + Math.random() * 60},
      1
    )`;
  }

  update() {
    this.life--;

    this.x += this.vx;
    this.y += this.vy;

    this.vx *= 0.99;
    this.vy *= 0.99;

    if (this.life <= 0) {
      this.reset();
    }
  }

  draw() {
    ctx.beginPath();

    const glow = this.life / 150;

    ctx.fillStyle = this.color;

    ctx.shadowBlur = 20 * glow;
    ctx.shadowColor = this.color;

    ctx.arc(
      this.x,
      this.y,
      this.size * glow,
      0,
      Math.PI * 2
    );

    ctx.fill();
  }
}

for (let i = 0; i < 2500; i++) {
  particles.push(new Particle());
}

function animate() {
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  particles.forEach((p) => {
    p.update();
    p.draw();
  });

  requestAnimationFrame(animate);
}

animate();
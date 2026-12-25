import { onMounted, onBeforeUnmount } from "vue";

const COLORS = ["#c1c1c1"];
const MOUSE_RADIUS = 100;
const MOUSE_PUSH = 30;

function startParticles() {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = { x: -9999, y: -9999 };
  let w, h, dots, frame;

  function setup() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = 110;
    dots = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random() * 1,
      speed: 0.09 + Math.random() * 0.18,
      color: COLORS[i % COLORS.length],
      ox: 0,
      oy: 0,
    }));
  }

  function draw() {
    cancelAnimationFrame(frame);
    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = 0.15;

    for (const p of dots) {
      p.y -= p.speed;
      if (p.y < -5) {
        p.y = h + 5;
        p.x = Math.random() * w;
      }

      let tx = 0;
      let ty = 0;
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 0 && dist < MOUSE_RADIUS) {
        const force = (1 - dist / MOUSE_RADIUS) * MOUSE_PUSH;
        tx = (dx / dist) * force;
        ty = (dy / dist) * force;
      }
      p.ox += (tx - p.ox) * 0.08;
      p.oy += (ty - p.oy) * 0.08;

      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x + p.ox, p.y + p.oy, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!still) frame = requestAnimationFrame(draw);
  }

  function onResize() {
    setup();
    draw();
  }

  function onMouseMove(e) {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  }

  function onMouseLeave() {
    mouse.x = -9999;
    mouse.y = -9999;
  }

  window.addEventListener("resize", onResize);
  if (!still) {
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
  }
  setup();
  draw();

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("mousemove", onMouseMove);
    document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    canvas.remove();
  };
}

export function useParticles() {
  let stop;
  onMounted(() => {
    stop = startParticles();
  });
  onBeforeUnmount(() => stop?.());
}

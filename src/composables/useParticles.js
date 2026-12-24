import { onMounted, onBeforeUnmount } from "vue";

const COLORS = ["#00a67e", "#ff4c2b"];

function startParticles() {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;top:0;left:0;width:100vw;height:100vh;z-index:9999;pointer-events:none";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, dots, frame;

  function setup() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * ratio;
    canvas.height = h * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.min(35, Math.round((w * h) / 50000));
    dots = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 1 + Math.random(),
      speed: 0.08 + Math.random() * 0.17,
      color: COLORS[i % COLORS.length],
    }));
  }

  function draw() {
    cancelAnimationFrame(frame);
    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = 0.35;

    for (const p of dots) {
      p.y -= p.speed;
      if (p.y < -5) {
        p.y = h + 5;
        p.x = Math.random() * w;
      }
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!still) frame = requestAnimationFrame(draw);
  }

  function onResize() {
    setup();
    draw();
  }

  window.addEventListener("resize", onResize);
  setup();
  draw();

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", onResize);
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

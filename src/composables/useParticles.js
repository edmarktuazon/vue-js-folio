import { onMounted, onBeforeUnmount } from "vue";

const COLOR = "#c1c1c1";
const OPACITY = 0.15;
const PARTICLE_COUNT = 110;
const MOUSE_RADIUS = 100;
const MOUSE_PUSH = 30;
const EASING = 0.08;
const OFFSCREEN = -9999;

const createDot = (width, height) => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: 1 + Math.random(),
  speed: 0.09 + Math.random() * 0.18,
  ox: 0,
  oy: 0,
});

const startParticles = () => {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const mouse = { x: OFFSCREEN, y: OFFSCREEN };

  let width = 0;
  let height = 0;
  let dots = [];
  let frame = null;

  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none";
  document.body.appendChild(canvas);

  const setup = () => {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    dots = Array.from({ length: PARTICLE_COUNT }, () =>
      createDot(width, height)
    );
  };

  const getPush = ({ x, y }) => {
    const dx = x - mouse.x;
    const dy = y - mouse.y;
    const distance = Math.hypot(dx, dy);

    if (distance === 0 || distance >= MOUSE_RADIUS) return { x: 0, y: 0 };

    const force = (1 - distance / MOUSE_RADIUS) * MOUSE_PUSH;
    return { x: (dx / distance) * force, y: (dy / distance) * force };
  };

  const updateDot = (dot) => {
    dot.y -= dot.speed;

    if (dot.y < -5) {
      dot.y = height + 5;
      dot.x = Math.random() * width;
    }

    const push = getPush(dot);
    dot.ox += (push.x - dot.ox) * EASING;
    dot.oy += (push.y - dot.oy) * EASING;
  };

  const drawDot = ({ x, y, ox, oy, r }) => {
    ctx.beginPath();
    ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2);
    ctx.fill();
  };

  const draw = () => {
    cancelAnimationFrame(frame);
    ctx.clearRect(0, 0, width, height);
    ctx.globalAlpha = OPACITY;
    ctx.fillStyle = COLOR;

    dots.forEach((dot) => {
      updateDot(dot);
      drawDot(dot);
    });

    if (!reducedMotion) frame = requestAnimationFrame(draw);
  };

  const onResize = () => {
    setup();
    draw();
  };

  const onMouseMove = ({ clientX, clientY }) => {
    mouse.x = clientX;
    mouse.y = clientY;
  };

  const onMouseLeave = () => {
    mouse.x = OFFSCREEN;
    mouse.y = OFFSCREEN;
  };

  window.addEventListener("resize", onResize);

  if (!reducedMotion) {
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
  }

  onResize();

  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("mousemove", onMouseMove);
    document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    canvas.remove();
  };
};

export const useParticles = () => {
  let stop;

  onMounted(() => {
    stop = startParticles();
  });

  onBeforeUnmount(() => stop?.());
};

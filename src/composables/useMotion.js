import { useMotion } from "@vueuse/motion";
import { ref } from "vue";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 32, scale: 0.97, filter: "blur(6px)" },
  visibleOnce: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      type: "keyframes",
      duration: 700,
      delay,
      ease: [0.22, 1, 0.36, 1],
    },
  },
});

export const vFadeUp = {
  mounted(el, { value }) {
    if (value === false || prefersReducedMotion()) return;

    const delay = typeof value === "number" ? value : 0;
    useMotion(el, fadeUp(delay));
  },
};

export const useMotionScrollAnim = () => {
  const targetElHeroContent = ref();
  const targetElContact = ref();

  if (!prefersReducedMotion()) {
    useMotion(targetElHeroContent, fadeUp());
    useMotion(targetElContact, fadeUp(100));
  }

  return { targetElHeroContent, targetElContact };
};

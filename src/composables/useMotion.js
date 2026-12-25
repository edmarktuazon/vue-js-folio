import { useMotion } from "@vueuse/motion";
import { ref } from "vue";

const fadeUp = {
  initial: { opacity: 0, y: 40 },
  visibleOnce: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 500 },
  },
};

export const vFadeUp = {
  mounted(el, { value }) {
    if (value === false) return;
    useMotion(el, fadeUp);
  },
};

export const useMotionScrollAnim = () => {
  const targetElHeroContent = ref();
  const targetElContact = ref();
  const targetElRecommendationContent = ref();

  useMotion(targetElHeroContent, fadeUp);
  useMotion(targetElContact, fadeUp);
  useMotion(targetElRecommendationContent, fadeUp);

  return {
    targetElHeroContent,
    targetElContact,
    targetElRecommendationContent,
  };
};

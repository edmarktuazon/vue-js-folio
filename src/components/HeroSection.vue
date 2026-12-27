<script setup>
import FacebookIcon from "../components/icons/IconFacebook.vue";
import GitHubIcon from "../components/icons/IconGitHub.vue";
import InstagramIcon from "../components/icons/IconInstagram.vue";
import LinkedInIcon from "../components/icons/IconLinkedIn.vue";
import EdmarkImg from "../assets/images/edmark.jpg";
import CV from "../assets/docs/Edmark_Tuazon_CV.pdf";
import SectionNumber from "@/components/SectionNumber.vue";
import { reactive, toRefs, computed } from "vue";
import { useMotionScrollAnim } from "@/composables/useMotion.js";
import { vFadeUp } from "@/composables/useMotion.js";

import TailwindCSSIcon from "@/components/icons/IconTailwindCSS.vue";
import { markRaw } from "vue";

const tailwindIcon = markRaw(TailwindCSSIcon);

const techIcons = {
  JavaScript: ["fab", "js"],
  "Vue.js": ["fab", "vuejs"],
  "Node.js": ["fab", "node-js"],
  "Express.js": ["fas", "server"],
  PHP: ["fab", "php"],
  "Firebase/Supabase/MySQL": ["fas", "database"],
  HTML: ["fab", "html5"],
  CSS: ["fab", "css3-alt"],
  "Acoustic (formerly IBM Silverpop)": ["fas", "envelope"],
  "Jira (Atlassian)": ["fab", "jira"],
  WordPress: ["fab", "wordpress"],
  Wix: ["fab", "wix"],
  "GoDaddy/Hostinger/Namecheap": ["fas", "globe"],
};

const { targetElHeroContent } = useMotionScrollAnim();

const links = reactive({
  facebook: "https://www.facebook.com/me.edmarktuazon",
  instagram: "https://www.instagram.com/_edmarktuazon/",
  linkedin: "https://www.linkedin.com/in/edmarktuazon/",
  github: "https://github.com/edmarktuazon",
});

const socials = computed(() => [
  { name: "Instagram", href: instagram.value, icon: InstagramIcon },
  { name: "Facebook", href: facebook.value, icon: FacebookIcon },
  { name: "LinkedIn", href: linkedin.value, icon: LinkedInIcon },
  { name: "GitHub", href: github.value, icon: GitHubIcon },
]);

const { facebook, instagram, linkedin, github } = toRefs(links);

// what i work with 3 categories
const workCategories = [
  {
    title: "Web Development",
    blurb:
      "Focused on front-end development, while handling back-end tasks for client projects that require full-stack functionality, leveraging AI tools like Claude to improve productivity and development efficiency.",
    tech: [
      "Tailwind CSS",
      "JavaScript",
      "Vue.js",
      "Node.js",
      "Express.js",
      "PHP",
      "Firebase/Supabase/MySQL",
    ],
  },
  {
    title: "Email Campaign Development",
    blurb:
      "Customizing and maintaining legacy HTML email templates, executing email campaigns through marketing automation tool, and conduct testing for B2B and B2C marketing campaigns.",
    tech: [
      "HTML",
      "CSS",
      "Acoustic (formerly IBM Silverpop)",
      "Jira (Atlassian)",
    ],
  },
  {
    title: "CMS & Deployment",
    blurb:
      "Customizing and maintaining WordPress and Wix sites, including page components, images, and UI improvements, conduct website performance audits, and troubleshoot front-end issues to maintain site functionality and performance. Also conduct domain setup and deployment for seamless website launch.",
    tech: ["WordPress", "Wix", "GoDaddy/Hostinger/Namecheap"],
  },
];

// availability status
const availability = "full-time";

const availabilityOptions = {
  "full-time": {
    message: "I'm available for full-time role",
    label: "Open to full-time role",
    color: "#00a67e",
  },
  "part-time": {
    message: "I'm available for part-time role",
    label: "Open to part-time role",
    color: "#00a67e",
  },
  freelance: {
    message: "I'm available for freelance role",
    label: "Open to freelance role",
    color: "#00a67e",
  },
};

const status = computed(() => availabilityOptions[availability]);

const stats = computed(() => [
  { value: "4+ yrs", label: "Web development" },
  { value: "3+ yrs", label: "Email campaign development" },
  { value: "Multiple", label: "Client projects" },
  { value: "Cavite, PH", label: status.value.label },
]);
</script>

<template>
  <section
    id="home"
    class="bg-neutral-800 py-12 lg:py-24 min-h-screen grid place-items-center relative"
  >
    <div
      class="pt-24 lg:py-24 px-4 md:px-8 lg:px-14 2xl:px-0 w-full z-50 lg:w-full xl:max-w-[80%] 2xl:max-w-[65%]"
    >
      <div
        class="grid grid-cols-1 md:grid-cols-[1.25fr_1fr] gap-20 md:gap-12 items-start"
      >
        <!-- intro text -->
        <div class="flex flex-col flex-1" ref="targetElHeroContent">
          <p class="text-base text-vermilion-orange font-poppins font-light">
            Hey there, I'm
          </p>
          <div class="w-full min-w-0 [container-type:inline-size]">
            <h1
              class="mt-2 font-extrabold font-bodoni uppercase whitespace-nowrap leading-[1.05] text-[length:min(10.5cqi,4rem)] text-neutral-100"
            >
              Edmark Tuazon
            </h1>
          </div>
          <h2
            class="text-base sm:text-lg font-poppins uppercase tracking-wide text-neutral-100"
          >
            Web &amp; Email Campaign Developer
          </h2>
          <p
            class="mt-4 text-[1.0625rem] leading-relaxed font-light text-neutral-200 font-poppins"
          >
            I build custom static and dynamic websites with a focus on
            usability, performance, and responsive design. I also bring 3+ years
            of commercial experience customizing, maintaining, and testing HTML
            email campaigns using marketing automation platform.
          </p>

          <a
            :href="CV"
            target="_blank"
            class="bg-vermilion-orange text-center font-poppins uppercase border border-transparent hover:border-vermilion-orange hover:bg-transparent hover:text-vermilion-orange w-[10.5rem] rounded-lg mt-6 text-neutral-800 font-bold transition-all duration-200 py-2.5 cursor-pointer"
          >
            Peek at my CV
          </a>
        </div>

        <!-- dev image -->
        <div class="flex flex-col items-center gap-4">
          <div class="relative w-full md:max-w-[21.25rem]">
            <img
              :src="EdmarkImg"
              alt="Edmark Tuazon"
              class="w-full aspect-square object-cover rounded-xl"
            />

            <!-- availability bubble -->
            <div
              class="absolute -top-6 -right-2 lg:-right-5 z-10"
              role="status"
            >
              <div
                class="status-bubble font-poppins relative flex items-center gap-2 bg-neutral-100 text-neutral-800 text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-lg"
              >
                <span class="relative flex h-2.5 w-2.5 shrink-0">
                  <span
                    class="motion-safe:animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    :style="{ backgroundColor: status.color }"
                  ></span>
                  <span
                    class="relative inline-flex h-2.5 w-2.5 rounded-full"
                    :style="{ backgroundColor: status.color }"
                  ></span>
                </span>
                {{ status.message }}

                <!-- bubble tail -->
                <span
                  class="absolute -bottom-1.5 left-6 h-3 w-3 rotate-45 bg-neutral-100"
                ></span>
              </div>
            </div>
          </div>

          <!-- social icons -->
          <p class="text-neutral-400 text-sm font-poppins font-light">
            Find me online
          </p>
          <div class="flex items-center justify-center gap-3">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="social.name"
              :title="social.name"
              class="grid place-items-center h-9 w-9 rounded-xl bg-neutral-900 border border-neutral-600 text-neutral-300 transition duration-200 hover:-translate-y-0.5 hover:border-vermilion-orange hover:text-white focus-visible:outline focus-visible:outline-2"
            >
              <component :is="social.icon" class="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <!-- what i work with -->
      <div class="mt-24">
        <div
          class="flex justify-start items-center mb-8 gap-3 relative after:hidden after:w-full after:h-[0.0625rem] after:bg-neutral-600 after:mt-2 md:after:block"
        >
          <h2
            class="text-neutral-100 tracking-wider uppercase font-extrabold font-bodoni text-2xl leading-snug whitespace-wrap md:whitespace-nowrap"
          >
            <SectionNumber number="01" /> / Here's what I work with
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div
            v-for="category in workCategories"
            :key="category.title"
            v-fade-up
            class="bg-neutral-900 border border-[#2a2b31] rounded-xl p-6 flex flex-col"
          >
            <h3 class="text-[1.1875rem] font-semibold text-neutral-400">
              {{ category.title }}
            </h3>
            <p
              class="mt-2 mb-4 text-[0.9375rem] leading-[1.65] font-poppins font-light text-neutral-200"
            >
              {{ category.blurb }}
            </p>
            <ul class="font-poppins font-light mt-auto flex flex-wrap gap-2">
              <li
                v-for="item in category.tech"
                :key="item"
                class="text-[0.8125rem] text-neutral-400 bg-neutral-600 rounded-full px-3 py-1.5 flex items-center gap-1"
              >
                <component
                  :is="tailwindIcon"
                  v-if="item === 'Tailwind CSS'"
                  class="w-3.5 h-3.5"
                  aria-hidden="true"
                />
                <font-awesome-icon
                  v-else
                  :icon="techIcons[item] || ['fas', 'code']"
                  class="w-3.5 h-3.5"
                />
                {{ item }}
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- stats row -->
      <div
        class="sr-only mt-8 pt-7 border-t border-[#26272c] grid grid-cols-1 sm:grid-cols-3 gap-5"
      >
        <div v-for="stat in stats" :key="stat.label">
          <p
            class="text-[1.75rem] font-extrabold text-neutral-400 font-poppins"
          >
            {{ stat.value }}
          </p>
          <p class="text-sm text-neutral-200">{{ stat.label }}</p>
        </div>
      </div>
    </div>

    <a
      href="#portfolios"
      class="sr-only absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center justify-center text-neutral-500 hover:text-neutral-300 transition-colors animate-bounce"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="w-7 h-7"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </a>
  </section>
</template>

<style scoped>
@keyframes bubble-pop {
  0% {
    opacity: 0;
    transform: translateY(0.625rem) scale(0.9);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes bubble-float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-0.375rem);
  }
}

.status-bubble {
  animation: bubble-pop 0.5s ease-out 0.8s both,
    bubble-float 3s ease-in-out 1.1s infinite;
}

@media (prefers-reduced-motion: reduce) {
  .status-bubble {
    animation: none;
  }
}
</style>

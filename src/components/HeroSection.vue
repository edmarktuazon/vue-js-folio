<script setup>
import FacebookIcon from "../components/icons/IconFacebook.vue";
import GitHubIcon from "../components/icons/IconGitHub.vue";
import InstagramIcon from "../components/icons/IconInstagram.vue";
import LinkedInIcon from "../components/icons/IconLinkedIn.vue";
import EdmarkImg from "../assets/images/edmark.jpg";
import CV from "../assets/docs/Edmark_Tuazon_CV.pdf";
import { reactive, toRefs, computed } from "vue";
import { useMotionScrollAnim } from "@/composables/useMotion.js";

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
    tech: ["WordPress", "Wix", "GoDaddy", "Namecheap", "Hostinger"],
  },
];

// availability status
const availability = "full-time";

const availabilityOptions = {
  "full-time": {
    message: "I'm available for full-time role",
    label: "Open to full-time role",
    color: "#0dcaf0",
  },
  "part-time": {
    message: "I'm available for part-time role",
    label: "Open to part-time role",
    color: "#0dcaf0",
  },
  freelance: {
    message: "I'm available for freelance role",
    label: "Open to freelance role",
    color: "#0dcaf0",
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
      ref="targetElHeroContent"
    >
      <div
        class="grid grid-cols-1 md:grid-cols-[1.25fr_1fr] gap-12 items-start"
      >
        <!-- intro text -->
        <div class="flex flex-col flex-1">
          <p class="text-base text-neutral-200">Hey there, I'm</p>
          <h1
            class="mt-2 font-bold text-[2.6875rem] leading-[1.05] sm:text-6xl lg:text-7xl text-neutral-400"
          >
            Edmark Tuazon
          </h1>
          <p class="mt-3 text-2xl font-semibold text-accent-blue">
            Web &amp; Email Campaign Developer
          </p>
          <p class="mt-6 text-[1.0625rem] leading-[1.7] text-neutral-200">
            I build custom static and dynamic websites with a focus on
            usability, performance, and responsive design. I also bring 3+ years
            of commercial experience developing, maintaining, and testing HTML
            email campaigns using marketing automation platform.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#portfolios"
              class="bg-neutral-400 hover:bg-neutral-300 text-neutral-900 font-bold focus:outline-none focus:ring-2 focus:ring-neutral-400/50 transition px-6 py-2.5 rounded-xl active:scale-95 cursor-pointer"
            >
              Browse my projects
            </a>
            <a
              :href="CV"
              target="_blank"
              download
              class="border border-[#4b5563] text-neutral-400 font-bold text-base px-6 py-2.5 rounded-[0.625rem] hover:border-[#9ca3af] transition-colors active:scale-95"
            >
              Peek at my CV
            </a>
          </div>
        </div>

        <!-- dev image -->
        <div class="flex flex-col items-center gap-4">
          <div class="relative w-full max-w-[21.25rem]">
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
                class="status-bubble relative flex items-center gap-2.5 bg-[#e5e7eb] text-[#131417] text-sm font-semibold px-4 py-2.5 rounded-2xl shadow-lg"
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
                  class="absolute -bottom-1.5 left-6 h-3 w-3 rotate-45 bg-[#e5e7eb]"
                ></span>
              </div>
            </div>
          </div>
          <p class="text-[#9ca3af]">Find me online:</p>
          <div class="flex items-center justify-center gap-3">
            <a
              v-for="social in socials"
              :key="social.name"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="social.name"
              :title="social.name"
              class="grid place-items-center h-9 w-9 rounded-xl bg-[#1b1c21] border border-[#2a2b31] text-[#d1d5db] transition duration-200 hover:-translate-y-0.5 hover:border-[#4b5563] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#34d399]"
            >
              <component :is="social.icon" class="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      <!-- what i work with -->
      <div class="mt-24">
        <div
          class="flex justify-start items-center mb-6 gap-3 relative after:hidden after:w-full after:h-[0.0625rem] after:bg-neutral-600 after:mt-2 md:after:block"
        >
          <h3
            class="text-neutral-200 font-bold text-2xl whitespace-wrap md:whitespace-nowrap"
          >
            Here's what I work with
          </h3>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article
            v-for="category in workCategories"
            :key="category.title"
            class="bg-neutral-900 border border-[#2a2b31] rounded-xl p-6 flex flex-col"
          >
            <h3 class="text-[1.1875rem] font-semibold text-neutral-400">
              {{ category.title }}
            </h3>
            <p
              class="mt-2.5 mb-4 text-[0.9375rem] leading-[1.65] text-neutral-200"
            >
              {{ category.blurb }}
            </p>
            <ul class="mt-auto flex flex-wrap gap-2">
              <li
                v-for="item in category.tech"
                :key="item"
                class="text-[0.8125rem] text-neutral-400 bg-neutral-600 rounded-full px-3 py-1.5"
              >
                {{ item }}
              </li>
            </ul>
          </article>
        </div>
      </div>

      <!-- stats row -->
      <div
        class="sr-only mt-8 pt-7 border-t border-[#26272c] grid grid-cols-1 sm:grid-cols-3 gap-5"
      >
        <div v-for="stat in stats" :key="stat.label">
          <p class="text-[1.75rem] font-extrabold text-neutral-400">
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

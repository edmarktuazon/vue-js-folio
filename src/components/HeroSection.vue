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

const skills = reactive([
  { name: "Tailwind CSS", icon: markRaw(TailwindCSSIcon) },
  { name: "Vue.js", icon: "fa-brands fa-vuejs" },
  { name: "JavaScript", icon: "fa-brands fa-js" },
  { name: "Node.js, Express.js", icon: "fa-brands fa-node-js" },
  { name: "PHP", icon: "fa-brands fa-php" },
  { name: "Firebase/Supabase/MySQL", icon: "fa-solid fa-database" },
  { name: "GoDaddy", icon: "fa-solid fa-globe" },
  { name: "Hostinger", icon: "fa-solid fa-server" },
  { name: "Namecheap", icon: "fa-solid fa-cloud" },
]);
const columns = [skills.slice(0, 3), skills.slice(3, 6), skills.slice(6, 9)];

const introText = `
Front-end development is my primary area of expertise, and I use Tailwind CSS for efficient UI development, along with JavaScript and Vue.js for interactivity and dynamic functionality.
 I also work with back-end technologies when project requirements call for full-stack functionality. 
Here are the back-end technologies I work with. These include Node.js, Express.js, Firebase, Supabase, PHP, and MySQL, with AI tools such as Claude helping accelerate development. 
I also handle domain setup and website deployment using GoDaddy, Namecheap, and Hostinger.
<br />
<br />
I also have experience in email campaign development involving legacy HTML email templates and email marketing platforms such as Acoustic Marketing Cloud for automation and testing.`;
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
      <div class="w-full md:w-[55%] lg:w-[62.5%]">
        <h4 class="pb-2 text-neutral-200 leading-none">Hey there, I'm</h4>
        <h1
          class="font-bold text-neutral-400 text-[2.6875rem] leading-none sm:text-6xl md:text-[2.875rem] lg:text-7xl"
        >
          Edmark Tuazon.
          <span class="pt-2 text-neutral-200 font-normal block text-base"
            >Experience as a website developer specializing in creating custom
            static and dynamic websites, with a focus on usability, performance,
            responsive design, and interactive user experiences.
          </span>
        </h1>
        <div class="flex items-center gap-x-4 my-4 w-full">
          <span class="font-semibold text-2xl text-neutral-200"
            >Technologies I work with across projects:</span
          >
          <div
            class="flex-1 h-[0.0625rem] bg-neutral-600 hidden sm:block"
          ></div>
        </div>
      </div>
      <div class="flex flex-col md:flex-row gap-12">
        <div class="flex-1">
          <div class="col-span-1 xl:col-span-5">
            <p
              class="text-neutral-200 leading-7 mb-8 text-base"
              v-html="introText"
            ></p>

            <!-- CV Download Button -->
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
              class="w-full aspect-square object-cover rounded-2xl"
            />

            <!-- availability bubble -->
            <div class="absolute -top-5 -right-12 z-10" role="status">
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
            What I work with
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

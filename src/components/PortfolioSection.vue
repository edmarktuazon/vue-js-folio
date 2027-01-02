<script setup>
import bmgImg from "@/assets/images/bmg-login.png";
import steelAsiaImg from "@/assets/images/steelasia.png";
import bayfieldImg from "@/assets/images/bayfield.png";
import smbImg from "@/assets/images/smb.png";
import akoBakwitImg from "@/assets/images/akobakwit.png";
import spcImg from "@/assets/images/spc.png";
import mmImg from "@/assets/images/mm.png";
import orImg from "@/assets/images/OR-site.png";
import TailwindCSSIcon from "@/components/icons/IconTailwindCSS.vue";
import SectionNumber from "@/components/SectionNumber.vue";
import { vFadeUp } from "@/composables/useMotion.js";

// reusable tech items
const tailwind = { name: "Tailwind CSS", icon: TailwindCSSIcon };
const vue = { name: "Vue.js", icon: ["fab", "vuejs"] };
const js = { name: "JavaScript", icon: ["fab", "js"] };
const php = { name: "PHP", icon: ["fab", "php"] };
const mysql = { name: "MySQL", icon: ["fas", "database"] };
const supabase = { name: "Supabase", icon: ["fas", "database"] };
const firebase = { name: "Firebase", icon: ["fas", "database"] };
const goDaddy = { name: "GoDaddy", icon: ["fas", "globe"] };

// helpers
const externalLink = (url, text) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer" class="text-neutral-200 underline"><em>${text}</em></a>`;

const stack = (frontend, backend = [], hosting = []) =>
  [
    { category: "Frontend", items: frontend },
    { category: "Backend", items: backend },
    { category: "Hosting & Domain", items: hosting },
  ].filter(({ items }) => items.length);

const projects = [
  {
    title: "Ako Bakwit",
    year: "July 2026",
    type: "Freelance Project",
    image: akoBakwitImg,
    link: "https://akobakwit.com/",
    description: `A freelance web project for ${externalLink(
      "https://akobakwit.com/",
      "Ako Bakwit"
    )}, an NGO advocating for the rights and welfare of internally displaced persons (IDPs) in the Philippines. Built with Vue.js and Supabase, the site includes a custom admin dashboard for managing content and blog posts. I developed the frontend, integrated Supabase for the backend, and built the admin interface to create, edit, and publish articles through a centralized CMS.`,
    techStack: stack([tailwind, vue], [supabase], [goDaddy]),
  },
  {
    title: "Bring Me Game",
    year: "December 2025",
    type: "Freelance Project",
    image: bmgImg,
    link: "https://bringmegame.com/",
    srOnly: true,
    description: `A freelance web project for ${externalLink(
      "https://bringmegame.com/",
      "Bring Me Game"
    )}, a simple gaming platform that highlights one of the Philippines' most popular games. Players can enter their Instagram username to join and have a chance to win exciting prizes. The admin contacts the selected winners based on the fastest submissions. The platform includes an admin panel for entering game prompts, viewing winners and participants, and managing photos submitted by users.`,
    techStack: stack([tailwind, vue], [firebase]),
  },
  {
    title: "Satrap Power Corporation",
    year: "October 2025",
    type: "Freelance Corporate Project",
    image: spcImg,
    srOnly: true,
    description:
      "A freelance corporate web project for Satrap Power Corporation, built using the latest Vue.js to deliver a modern, responsive, and maintainable web application.",
    techStack: stack([tailwind, vue]),
  },
  {
    title: "Major Milestones",
    year: "March 2025",
    type: "Freelance Project",
    image: mmImg,
    link: "https://majormilestonesupports.com.au/",
    description: `A freelance web project for ${externalLink(
      "https://majormilestonesupports.com.au/",
      "Major Milestones"
    )} featuring an admin CMS-powered web application designed to connect users with the support services they need. The platform allows easy browsing of available programs, seamless interaction with the team, and efficient submission of requests, all with an intuitive and accessible interface.`,
    techStack: stack([tailwind, js], [php, mysql], [goDaddy]),
  },
  {
    title: "Steel Asia",
    year: "January 2023",
    type: "Corporate Project",
    image: steelAsiaImg,
    description:
      "A corporate web project for SteelAsia Manufacturing Corporation, highlighting the company’s operations, sustainability initiatives, and nationwide presence. The website provides users with an informative platform to explore products, learn about services, and stay updated on company news and initiatives.",
    techStack: stack([tailwind, js], [php]),
  },
  {
    title: "Bayfield Equipment Corp.",
    year: "October 2022",
    type: "Corporate Project",
    image: bayfieldImg,
    description:
      "A corporate web project for Bayfield Equipment Corporation (BEC), the national dealer of Wirtgen Group products in the Philippines. The website allows users to explore BEC’s product lineup, learn about brand partnerships, and access information on services and nationwide locations, providing an informative platform for clients and partners.",
    techStack: stack([tailwind, js], [php]),
  },
  {
    title: "Olivia Rodrigo Site",
    year: "August 2022",
    type: "Personal Project",
    image: orImg,
    link: "https://olivia-rodrigo-site-cloned.vercel.app/",
    srOnly: true,
    description: `A practice personal web application project replicating the official ${externalLink(
      "https://olivia-rodrigo-site-cloned.vercel.app/",
      "Olivia Rodrigo"
    )} Store website. Built to improve frontend skills, especially in Vue.js.`,
    techStack: stack([tailwind, vue]),
  },
  {
    title: "She Means Business",
    year: "July 2022",
    type: "Corporate Project",
    image: smbImg,
    description:
      "A corporate web project for She Means Business, an Australian marketing agency. The website allows users to explore services, learn about the team, view case studies, and understand the agency’s results-driven approach through clear and engaging content.",
    techStack: stack([tailwind, js], [php]),
  },
].map((project) => ({
  ...project,
  isLocked: project.type.includes("Corporate"),
}));

const featuredIndex = projects.findIndex(({ srOnly }) => !srOnly);
</script>

<template>
  <section
    id="portfolios"
    class="bg-neutral-800 py-12 lg:py-24 min-h-screen grid place-items-center"
  >
    <div
      class="px-4 md:px-8 lg:px-14 2xl:px-0 w-full z-50 xl:max-w-[80%] 2xl:max-w-[65%]"
    >
      <div
        class="flex justify-start items-center mb-12 gap-3 relative after:hidden after:w-full after:h-[0.0625rem] after:bg-neutral-600 after:mt-2 md:after:block"
      >
        <h2
          class="text-neutral-100 font-bodoni tracking-wider uppercase font-extrabold text-3xl leading-tight md:leading-snug md:text-4xl whitespace-normal lg:whitespace-nowrap"
        >
          <SectionNumber number="02" /> / Featured projects I've built
        </h2>
      </div>

      <!-- project cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
        <div
          v-for="(project, index) in projects"
          :key="project.title"
          v-fade-up="!project.srOnly"
          :class="{
            'sr-only': project.srOnly,
            'md:col-span-2': index === featuredIndex,
          }"
        >
          <div
            class="group h-full bg-neutral-900 rounded-xl overflow-hidden"
            :class="
              index === featuredIndex
                ? 'grid grid-cols-1 md:grid-cols-2'
                : 'flex flex-col'
            "
          >
            <!-- project image -->
            <div class="w-full order-first relative">
              <component
                :is="project.isLocked ? 'div' : 'a'"
                v-bind="
                  project.isLocked
                    ? {}
                    : {
                        href: project.link,
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        tabindex: -1,
                        'aria-hidden': true,
                      }
                "
                class="block overflow-hidden relative"
                :class="[
                  index === featuredIndex
                    ? 'aspect-[16/10] md:aspect-auto md:h-full md:min-h-[320px]'
                    : 'aspect-[16/10]',
                  { 'opacity-70 cursor-not-allowed': project.isLocked },
                ]"
              >
                <img
                  :src="project.image"
                  :alt="project.title"
                  class="w-full h-full object-cover object-top transition-transform duration-300"
                  :class="{ 'group-hover:scale-105': !project.isLocked }"
                />
                <div
                  v-if="!project.isLocked"
                  class="absolute inset-0 bg-black/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  aria-hidden="true"
                ></div>
              </component>

              <span
                v-if="project.isLocked"
                class="absolute left-3 bottom-3 z-10 inline-flex items-center gap-1.5 text-sm font-medium font-poppins text-neutral-300 bg-neutral-800/90 px-3 py-1.5 rounded-full"
              >
                <font-awesome-icon
                  :icon="['fas', 'lock']"
                  class="w-3 h-3"
                  aria-hidden="true"
                />
                Confidential — NDA Project
              </span>
              <a
                v-else-if="project.link"
                :href="project.link"
                target="_blank"
                rel="noopener noreferrer"
                class="absolute left-3 bottom-3 z-10 inline-flex items-center gap-1.5 text-sm font-medium font-poppins text-neutral-300 bg-neutral-800/90 px-3 py-1.5 rounded-full"
              >
                View live site
                <font-awesome-icon
                  :icon="['fas', 'arrow-up-right-from-square']"
                  class="w-3 h-3"
                  aria-hidden="true"
                />
              </a>
            </div>

            <!-- project details -->
            <div class="p-6 md:p-8 flex-1 flex flex-col">
              <span
                class="text-vermilion-orange uppercase text-xs font-light font-poppins tracking-wider"
              >
                {{ project.type }} - {{ project.year }}
              </span>
              <h3 class="mt-2 text-2xl font-bold text-neutral-400 font-poppins">
                {{ project.title }}
              </h3>
              <p
                class="text-neutral-200 font-poppins font-light mt-2"
                v-html="project.description"
              ></p>

              <!-- tech stack -->
              <div class="mt-8 flex flex-wrap gap-4">
                <div
                  v-for="group in project.techStack"
                  :key="group.category"
                  class="flex flex-col items-start gap-2"
                >
                  <h4
                    class="text-xs font-poppins font-light uppercase tracking-widest text-neutral-300"
                  >
                    {{ group.category }}
                  </h4>
                  <div
                    v-for="tech in group.items"
                    :key="tech.name"
                    class="text-sm font-poppins font-light bg-neutral-600 text-neutral-400 px-3 py-1 rounded flex items-center gap-1"
                  >
                    <font-awesome-icon
                      v-if="Array.isArray(tech.icon)"
                      :icon="tech.icon"
                      class="w-4 h-4"
                      aria-hidden="true"
                    />
                    <component
                      :is="tech.icon"
                      v-else
                      class="w-4 h-4 text-accent-blue"
                      aria-hidden="true"
                    />
                    {{ tech.name }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

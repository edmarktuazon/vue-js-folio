<script setup>
import evokeLogo from "@/assets/images/company-logo/evoke.svg";
import teamholixLogo from "@/assets/images/company-logo/teamholix.jpg";
import linkHelpersLogo from "@/assets/images/company-logo/linkhelpers.jfif";
import SectionNumber from "@/components/SectionNumber.vue";
import { vFadeUp } from "@/composables/useMotion.js";

const workExperiences = [
  {
    period: "October 2023 - December 2026",
    role: "HTML Email Campaign Developer",
    company:
      "WHG Customer Services Philippines Inc. / evoke plc - Full-Time Hybrid",
    logo: evokeLogo,
    summary:
      "Part of the Marketing Technology team, supporting the development and execution of targeted B2B and B2C marketing campaigns across global gaming and entertainment brands, working closely with CRM and QA teams to get every campaign tested and ready before launch.",
    duties: [
      "Customize and implement legacy HTML/CSS email templates for each brand. Deploy CRM-approved templates to Acoustic (formerly IBM Watson Campaign Automation, Silverpop) for template ID creation and internal testing.",
      "Customize and implement site-wide HTML/CSS pop-up message templates for each brand's website. Configure CRM-approved templates in the in-house Online Message Group (OMG) system to generate unique template IDs.",
      "Create and implement SMS and push notification content for each brand through the in-house UCC Admin system, configuring sender name, language, message body, and ID generation.",
    ],
  },
  {
    period: "January 2026 - July 2026",
    role: "WordPress & Wix Developer (Support)",
    company: "Link Helpers SEO & Web Design Phoenix - Freelance Remote",
    logo: linkHelpersLogo,
    summary:
      "Supporting the Web and SEO teams and the Owner & Chief Strategist by maintaining, troubleshooting, and optimizing existing websites.",
    duties: [
      "Perform website maintenance for WordPress and Wix websites, including component, image, and layout updates. Conduct website performance audits using Google PageSpeed Insights and troubleshoot front-end issues to maintain site functionality and performance.",
    ],
  },
  {
    period: "February 2022 - March 2025",
    role: "Frontend Web Developer",
    company: "Teamholix Communication Design Inc. - Contract Remote",
    logo: teamholixLogo,
    summary:
      "Worked closely with the Owner and Web Designer team to develop responsive web interfaces by translating UI/UX designs into functional websites, followed by deployment, testing, debugging, and performance optimization.",
    duties: [
      "Converted Adobe XD UI/UX designs into fully functional web interfaces using HTML5, CSS3, Tailwind CSS/Bootstrap 5, and vanilla JavaScript, with PHP includes for modular website structuring.",
      "Deployed and maintained websites via FTP, performing UI testing, debugging, and optimization to ensure layout consistency, performance, responsiveness, and overall quality.",
    ],
  },
];
</script>

<template>
  <section
    id="work"
    class="bg-neutral-800 py-12 lg:py-24 min-h-screen grid place-items-center"
  >
    <div
      class="px-4 md:px-8 mx-auto relative lg:px-14 2xl:px-0 w-full z-50 xl:max-w-[80%] 2xl:max-w-[65%]"
    >
      <div
        class="flex justify-start items-center mb-12 gap-3 relative after:hidden after:w-full after:h-[0.0625rem] after:bg-neutral-600 after:mt-2 md:after:block"
      >
        <h2
          class="text-neutral-100 font-bodoni tracking-wider uppercase font-extrabold text-3xl leading-tight md:leading-snug md:text-4xl whitespace-normal lg:whitespace-nowrap"
        >
          <SectionNumber number="03" /> / Work experience
        </h2>
      </div>

      <!-- work description -->
      <article
        v-for="(work, index) in workExperiences"
        :key="work.company"
        class="flex flex-col sm:flex-row items-start gap-5 w-full"
      >
        <img
          :src="work.logo"
          :alt="`${work.company} logo`"
          class="shrink-0 h-20 w-[5.25rem] object-contain"
        />

        <div class="flex-1">
          <span
            class="text-vermilion-orange uppercase text-xs font-light font-poppins tracking-wider"
          >
            {{ work.period }}
          </span>
          <h3
            class="mt-2 text-xl font-bold font-poppins text-neutral-400 leading-tight"
          >
            {{ work.role }}
          </h3>
          <p class="mt-2 text-neutral-400 font-medium font-poppins">
            {{ work.company }}
          </p>

          <div
            v-fade-up
            class="mt-3 text-neutral-200 font-poppins font-light leading-relaxed"
          >
            <p>{{ work.summary }}</p>
            <ul class="mt-4 list-disc pl-5 space-y-4">
              <li v-for="duty in work.duties" :key="duty">{{ duty }}</li>
            </ul>
          </div>

          <hr
            v-if="index !== workExperiences.length - 1"
            class="my-10 border-neutral-900"
          />
        </div>
      </article>
    </div>
  </section>
</template>

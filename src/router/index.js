import { createRouter, createWebHistory } from "vue-router";

const SITE_URL = "https://deved.onrender.com";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      meta: {
        title: "Edmark Tuazon | Web & Email Developer",
        metaTags: [
          {
            name: "description",
            content:
              "Edmark Tuazon is a web and email developer in the Philippines, building custom websites with Vue.js and Tailwind CSS and HTML email campaigns with Acoustic.",
          },
          {
            name: "keywords",
            content:
              "Edmark Tuazon, Web Developer, HTML Email Developer, Email Campaign Developer, Vue.js Developer, Tailwind CSS, JavaScript Developer, Frontend Developer, Full-stack Developer, Node.js, Express.js, PHP, WordPress, Acoustic, Silverpop, Web Developer Philippines",
          },
          { name: "author", content: "Edmark Tuazon" },
          { name: "robots", content: "index, follow" },

          { property: "og:type", content: "website" },
          { property: "og:url", content: `${SITE_URL}/` },
          {
            property: "og:title",
            content: "Edmark Tuazon | Web & Email Developer",
          },
          {
            property: "og:description",
            content:
              "Web and email developer skilled in Vue.js, Tailwind CSS, Node.js, PHP, and MySQL, with 3+ years of HTML email campaign development.",
          },
          {
            property: "og:image",
            content: `${SITE_URL}/developedbyed.png`,
          },
          {
            property: "og:image:alt",
            content: "Edmark Tuazon, Web & Email Developer",
          },
          { property: "og:locale", content: "en_PH" },
          { property: "og:site_name", content: "Edmark Tuazon Portfolio" },

          { name: "twitter:card", content: "summary_large_image" },
          {
            name: "twitter:title",
            content: "Edmark Tuazon | Web & Email Developer",
          },
          {
            name: "twitter:description",
            content:
              "Vue.js • Tailwind CSS • Node.js • HTML Email • Acoustic | Custom websites and email campaigns.",
          },
          {
            name: "twitter:image",
            content: `${SITE_URL}/developedbyed.png`,
          },

          {
            tag: "link",
            rel: "canonical",
            href: `${SITE_URL}/`,
          },
        ],
      },
    },
    {
      path: "/privacy-policy",
      name: "privacy",
      component: () => import("../views/PrivacyPolicyView.vue"),
      meta: {
        title: "Edmark Tuazon | Privacy Policy",
        metaTags: [
          {
            name: "description",
            content:
              "Privacy Policy of Edmark Tuazon's personal portfolio website. Learn how your data is handled and protected.",
          },
          {
            name: "keywords",
            content:
              "privacy policy, Edmark Tuazon, data protection, personal website privacy",
          },
          { name: "author", content: "Edmark Tuazon" },
          { name: "robots", content: "index, follow" },

          { property: "og:type", content: "website" },
          { property: "og:url", content: `${SITE_URL}/privacy-policy` },
          { property: "og:title", content: "Privacy Policy | Edmark Tuazon" },
          {
            property: "og:description",
            content:
              "Privacy Policy of Edmark Tuazon's personal portfolio website.",
          },
          { property: "og:locale", content: "en_PH" },
          { property: "og:site_name", content: "Edmark Tuazon Portfolio" },

          // Twitter
          { name: "twitter:card", content: "summary" },
          { name: "twitter:title", content: "Privacy Policy | Edmark Tuazon" },

          {
            tag: "link",
            rel: "canonical",
            href: `${SITE_URL}/privacy-policy`,
          },
        ],
      },
    },
    {
      path: "/:pathMatch(.*)*",
      name: "not-found",
      component: () => import("../views/404View.vue"),
      meta: {
        title: "Edmark Tuazon | Page Not Found",
        metaTags: [
          {
            name: "description",
            content:
              "The page you're looking for doesn't exist or has been moved.",
          },
          { name: "robots", content: "noindex, nofollow" },
        ],
      },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition;
    if (to.hash) return { el: to.hash, behavior: "smooth" };
    return { top: 0, behavior: "smooth" };
  },
});

const MANAGED_META = /^(description|keywords|author|robots|og:|twitter:)/;

const isManagedMeta = (el) => {
  const key = el.getAttribute("name") || el.getAttribute("property") || "";
  return MANAGED_META.test(key);
};

router.afterEach((to) => {
  document.title = to.meta.title || "Edmark Tuazon";

  document.querySelectorAll("meta[name], meta[property]").forEach((tag) => {
    if (isManagedMeta(tag)) tag.remove();
  });
  document
    .querySelectorAll('link[rel="canonical"]')
    .forEach((tag) => tag.remove());

  const metaTags = to.meta.metaTags || [];
  metaTags.forEach((tagConfig) => {
    const tag = document.createElement(tagConfig.tag || "meta");

    Object.keys(tagConfig).forEach((key) => {
      if (key !== "tag" && key !== "content") {
        tag.setAttribute(key, tagConfig[key]);
      }
    });

    if (tagConfig.content) {
      tag.setAttribute("content", tagConfig.content);
    }

    document.head.appendChild(tag);
  });
});

export default router;

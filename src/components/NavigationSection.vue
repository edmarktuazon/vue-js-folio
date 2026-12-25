<script setup>
// import CV from "../assets/docs/edmarktuazon-cv.pdf";
import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();

const isMenuOpen = ref(false);

const navLinks = [
  { label: "Portfolios", href: "#portfolios" },
  { label: "Experience", href: "#work" },
  { label: "Testimonials", href: "#recommendations" },
  { label: "Project Inquiry", href: "#contact" },
];

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const scrollToSection = (hash) => {
  const el = document.querySelector(hash);
  if (el) {
    el.scrollIntoView({ behavior: "smooth" });
  }
};

const goToSection = (hash) => {
  isMenuOpen.value = false;

  if (route.path === "/") {
    scrollToSection(hash);
  } else {
    router.push({ path: "/", hash }).then(() => {
      setTimeout(() => scrollToSection(hash), 100);
    });
  }
};

const handleClick = (href) => {
  goToSection(href);
};
</script>

<template>
  <header class="fixed top-0 w-full z-[999] bg-neutral-800">
    <nav class="px-4 md:px-24">
      <div class="flex justify-between items-center py-6">
        <!-- Logo -->
        <router-link to="/" class="z-50">
          <span
            class="text-neutral-400 font-bold text-sm lg:text-base font-poppins"
            >DevelopedByEd</span
          >
        </router-link>

        <!-- Desktop Nav -->
        <ul class="font-poppins hidden lg:flex gap-8 items-center">
          <li v-for="link in navLinks" :key="link.href">
            <a
              :href="link.href"
              @click.prevent="handleClick(link.href)"
              class="text-neutral-400 leading-relaxed hover:text-vermilion-orange transition-all cursor-pointer"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>

        <!-- Burger -->
        <div class="lg:hidden cursor-pointer z-50" @click="toggleMenu">
          <span class="block bg-neutral-200 h-[2px] w-5 rounded mb-1"></span>
          <span class="block bg-neutral-200 h-[2px] w-5 rounded mb-1"></span>
          <span class="block bg-neutral-200 h-[2px] w-5 rounded"></span>
        </div>
      </div>

      <!-- Mobile Menu -->
      <transition name="fade">
        <ul
          v-if="isMenuOpen"
          class="text-xl font-poppins lg:hidden fixed inset-0 bg-neutral-900 flex flex-col items-center justify-center gap-12"
        >
          <li v-for="link in navLinks" :key="link.href">
            <a
              :href="link.href"
              @click.prevent="handleClick(link.href)"
              class="text-neutral-400 leading-relaxed uppercase font-bold hover:text-vermilion-orange cursor-pointer"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>
      </transition>
    </nav>
  </header>
</template>

<style scoped>
html {
  scroll-behavior: smooth;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

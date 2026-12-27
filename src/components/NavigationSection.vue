<script setup>
import { nextTick, ref } from "vue";
import { useRoute, useRouter } from "vue-router";

const router = useRouter();
const route = useRoute();

const isMenuOpen = ref(false);

const navLinks = [
  { label: "Portfolios", href: "#portfolios" },
  { label: "Experience", href: "#work" },
  { label: "Testimonials", href: "#recommendations" },
  { label: "Project Inquiry", href: "#project-inquiry" },
];

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

const closeMenu = () => {
  isMenuOpen.value = false;
};

const goToSection = async (hash) => {
  closeMenu();

  if (route.path !== "/") {
    await router.push({ path: "/", hash });
    await nextTick();
  }

  document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
};
</script>

<template>
  <header class="fixed top-0 w-full z-[999] bg-neutral-800">
    <nav class="px-4 md:px-24">
      <div class="flex justify-between items-center py-6">
        <!-- logo -->
        <router-link to="/" class="z-50" @click="closeMenu">
          <span
            class="text-neutral-400 font-bold text-sm lg:text-base font-poppins"
          >
            DevelopedByEd
          </span>
        </router-link>

        <!-- desktop nav -->
        <ul class="font-poppins hidden lg:flex gap-8 items-center">
          <li v-for="link in navLinks" :key="link.href">
            <a
              :href="link.href"
              class="text-neutral-400 leading-relaxed hover:text-vermilion-orange transition"
              @click.prevent="goToSection(link.href)"
            >
              {{ link.label }}
            </a>
          </li>
        </ul>

        <!-- burger -->
        <button
          type="button"
          class="lg:hidden flex flex-col gap-1 z-50"
          :aria-expanded="isMenuOpen"
          :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
          aria-controls="mobile-menu"
          @click="toggleMenu"
        >
          <span
            v-for="line in 3"
            :key="line"
            class="block bg-neutral-200 h-[2px] w-5 rounded"
            aria-hidden="true"
          ></span>
        </button>
      </div>

      <!-- mobile menu -->
      <transition name="fade">
        <ul
          v-if="isMenuOpen"
          id="mobile-menu"
          class="text-xl font-poppins lg:hidden fixed inset-0 bg-neutral-900 flex flex-col items-center justify-center gap-12"
        >
          <li v-for="link in navLinks" :key="link.href">
            <a
              :href="link.href"
              class="text-neutral-400 leading-relaxed uppercase font-bold hover:text-vermilion-orange"
              @click.prevent="goToSection(link.href)"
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
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

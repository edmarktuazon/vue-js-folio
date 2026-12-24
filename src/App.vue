<script setup>
import NavigationSection from "@/components/NavigationSection.vue";
import HeroSection from "@/components/HeroSection.vue";
import PortfolioSection from "@/components/PortfolioSection.vue";
import WorkExperienceSection from "@/components/WorkExperienceSection.vue";
import ContactSection from "@/components/ContactSection.vue";
import RecommendationSection from "@/components/RecommendationSection.vue";
import FooterSection from "@/components/FooterSection.vue";
import VisitorCounter from "@/components/VisitorCounter.vue";
import { useParticles } from "@/composables/useParticles.js";
useParticles();
</script>

<template>
  <div v-if="$route.path === '/'">
    <NavigationSection />
    <HeroSection />
    <PortfolioSection />
    <WorkExperienceSection />
    <RecommendationSection />
    <ContactSection />
    <FooterSection />
    <VisitorCounter />
  </div>

  <router-view v-else />
</template>

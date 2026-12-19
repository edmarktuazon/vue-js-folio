<script setup>
import { ref, computed, onMounted } from "vue";

const MIN_TO_SHOW = 100;

const views = ref(null);

const numericCount = computed(() =>
  views.value === null ? 0 : Number(String(views.value).replace(/,/g, "")) || 0
);

const label = computed(() =>
  numericCount.value === 1 ? "visitor" : "visitors"
);

const visible = computed(
  () => views.value !== null && numericCount.value >= MIN_TO_SHOW
);

async function loadCount() {
  try {
    const res = await fetch("https://edmark.goatcounter.com/counter/%2F.json");
    if (!res.ok) {
      console.warn("GoatCounter counter failed:", res.status);
      return;
    }
    const data = await res.json();
    views.value = data.count;
  } catch (err) {
    console.warn("GoatCounter counter error:", err);
  }
}

onMounted(() => setTimeout(loadCount, 1500));
</script>

<template>
  <Transition
    enter-active-class="transition duration-500 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
  >
    <p
      v-if="visible"
      class="inline-flex items-center gap-1.5"
      title="Total visitors"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        class="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        stroke-width="2"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
        />
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
        />
      </svg>
      <span>{{ views }} {{ label }}</span>
    </p>
  </Transition>
</template>

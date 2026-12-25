<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { useMotionScrollAnim } from "@/composables/useMotion.js";

const { targetElContact } = useMotionScrollAnim();

const formData = ref({
  name: "",
  email: "",
  message: "",
  type: "quote",
  honeypot: "",
});
const isSubmitting = ref(false);
const submitMessage = ref("");
const isSuccess = ref(false);
let timeoutId = null;
const submitTime = ref(0);

// reCAPTCHA v2 checkbox
const RECAPTCHA_SITE_KEY = "6LcHH04uAAAAAHvTyERXItGeZwqAptSRr2bfS3cj";
const captchaEl = ref(null);
const captchaToken = ref("");
let widgetId = null;

function loadRecaptcha() {
  return new Promise((resolve, reject) => {
    if (window.grecaptcha?.render) return resolve();

    window.onRecaptchaLoad = () => resolve();

    if (!document.getElementById("recaptcha-script")) {
      const script = document.createElement("script");
      script.id = "recaptcha-script";
      script.src =
        "https://www.google.com/recaptcha/api.js?onload=onRecaptchaLoad&render=explicit";
      script.async = true;
      script.onerror = () => {
        script.remove();
        reject(new Error("reCAPTCHA failed to load"));
      };
      document.head.appendChild(script);
    }
  });
}

async function renderCaptcha() {
  try {
    await loadRecaptcha();
    if (!captchaEl.value || widgetId !== null) return;

    widgetId = window.grecaptcha.render(captchaEl.value, {
      sitekey: RECAPTCHA_SITE_KEY,
      theme: "dark",
      size: captchaEl.value.offsetWidth < 304 ? "compact" : "normal",
      callback: (token) => (captchaToken.value = token),
      "expired-callback": () => (captchaToken.value = ""),
      "error-callback": () => (captchaToken.value = ""),
    });
  } catch (err) {
    console.error(err);
    submitMessage.value =
      "Verification failed to load. Please refresh the page.";
  }
}

function resetCaptcha() {
  captchaToken.value = "";
  if (widgetId !== null) window.grecaptcha.reset(widgetId);
}

const setFormType = (type) => {
  formData.value.type = type;
  const name = formData.value.name.trim();
  const closing = name ? `\n\nThanks,\n${name}` : "\n\nThanks!";

  formData.value.message =
    type === "quote"
      ? `Hi Edmark,

I’d like to request a project quotation. Here are the details:

Project Type:
Key Features:
Budget (Optional):
Additional Details:

Looking forward to your estimate.${closing}`
      : `Hi Edmark,

I have an exciting project idea that I’d love to bring to life with your expertise. Here are the details:

Key Features:
Budget (Optional):
Timeline:
Additional Details:

Looking forward to discussing the next steps.${closing}`;
};

onMounted(() => {
  submitTime.value = Date.now();
  setFormType("quote");
  renderCaptcha();
});

const submitForm = async () => {
  isSuccess.value = false;
  submitMessage.value = "";
  clearTimeout(timeoutId);

  if (formData.value.honeypot) {
    submitMessage.value = "Spam detected. Please try again.";
    return;
  }
  if (Date.now() - submitTime.value < 3000) {
    submitMessage.value = "Please take a moment to fill out the form.";
    return;
  }
  if (!captchaToken.value) {
    submitMessage.value = "Please confirm that you’re not a robot.";
    return;
  }
  isSubmitting.value = true;

  const API_URL = import.meta.env.PROD
    ? "https://deved-api.onrender.com"
    : "http://localhost:5000";

  try {
    const res = await fetch(`${API_URL}/send-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData.value,
        captchaToken: captchaToken.value,
      }),
    });
    const data = await res.json();

    if (data.success) {
      isSuccess.value = true;
      submitMessage.value =
        "Got your message! I’ll get back to you at the earliest opportunity.";
      formData.value = {
        name: "",
        email: "",
        message: "",
        type: "quote",
        honeypot: "",
      };
      setFormType("quote");
      timeoutId = setTimeout(() => (submitMessage.value = ""), 6000);
    } else {
      submitMessage.value =
        data.message || "Failed to send. Please try again later.";
    }
  } catch (err) {
    console.error("Frontend fetch error:", err);
    submitMessage.value =
      "Network error. Please check your connection and try again.";
  } finally {
    resetCaptcha();
    isSubmitting.value = false;
  }
};

onUnmounted(() => timeoutId && clearTimeout(timeoutId));
</script>

<template>
  <section
    id="contact"
    class="bg-neutral-800 py-12 lg:py-24 min-h-screen grid grid-cols-1 place-items-center"
  >
    <div
      class="px-4 md:px-8 lg:px-14 2xl:px-0 w-full min-w-0 z-50 xl:max-w-[80%] 2xl:max-w-[65%]"
      ref="targetElContact"
    >
      <div class="bg-neutral-900 p-5 md:p-12 rounded-xl">
        <div class="text-center mb-12 lg:mb-24">
          <h2
            class="text-2xl md:text-3xl lg:text-5xl font-extrabold text-neutral-100 font-bodoni uppercase !leading-snug text-balance"
          >
            Want to start a project? <br />Let’s shape the web together
          </h2>
          <p
            class="mt-3 text-neutral-400 font-poppins text-base md:text-lg max-w-2xl mx-auto"
          >
            Whether you need a quote or want to kick off a project. <br />
            Let's talk. I’m all ears.
          </p>
        </div>

        <div
          class="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16 items-start"
        >
          <div
            class="min-w-0 space-y-4 flex items-center lg:items-start justify-center flex-col"
          >
            <p class="text-neutral-400 text-base font-poppins">
              <span v-if="formData.type === 'quote'" class="font-semibold">
                Need a speedy estimate?</span
              >
              <strong v-else class="font-semibold"
                >Have a project in mind?</strong
              >
              {{ " " }}
              <span
                :class="
                  formData.type === 'quote' ? 'font-light' : 'font-normal'
                "
              >
                {{
                  formData.type === "quote"
                    ? "I’ll review your requirements and deliver a full quote within a day."
                    : "Let’s refine your idea and execute it with purpose."
                }}
              </span>
            </p>
            <div
              class="flex p-1.5 sm:p-2 gap-1.5 sm:gap-2 bg-neutral-800 rounded-xl w-full max-w-lg"
            >
              <button
                type="button"
                @click="setFormType('quote')"
                class="flex-1 whitespace-nowrap py-2.5 px-2 sm:py-3 sm:px-5 font-bold uppercase font-poppins rounded-lg border border-transparent hover:border-vermilion-orange hover:bg-transparent hover:text-neutral-300 transition"
                :class="
                  formData.type === 'quote'
                    ? 'bg-vermilion-orange text-neutral-900 shadow-lg'
                    : 'text-neutral-200'
                "
                :aria-pressed="formData.type === 'quote'"
              >
                Get a Quote
              </button>
              <button
                type="button"
                @click="setFormType('project')"
                class="flex-1 whitespace-nowrap py-2.5 px-2 sm:py-3 sm:px-5 font-bold uppercase font-poppins rounded-lg border border-transparent hover:border-vermilion-orange hover:bg-transparent hover:text-neutral-300 transition"
                :class="
                  formData.type === 'project'
                    ? 'bg-vermilion-orange text-neutral-900 shadow-lg'
                    : 'text-neutral-200'
                "
                :aria-pressed="formData.type === 'project'"
              >
                Start a Project
              </button>
            </div>
            <div class="text-center lg:text-left">
              <a
                href="mailto:me.edmarktuazon@gmail.com"
                class="text-neutral-400 underline text-base font-poppins font-light hover:text-vermilion-orange transition"
              >
                Or reach out directly via email: me.edmarktuazon@gmail.com
              </a>
            </div>
          </div>

          <!-- form -->
          <form
            @submit.prevent="submitForm"
            class="min-w-0 space-y-6 bg-neutral-800 p-4 md:p-8 rounded-2xl border border-neutral-700"
          >
            <input
              v-model="formData.honeypot"
              type="text"
              class="hidden"
              aria-hidden="true"
            />

            <div>
              <label
                for="name"
                class="block text-base font-light text-neutral-400 mb-2 font-poppins"
              >
                Name
              </label>
              <input
                id="name"
                v-model="formData.name"
                type="text"
                required
                :disabled="isSubmitting"
                class="w-full px-4 py-3 bg-neutral-900 border border-neutral-600 rounded-xl text-neutral-300 font-poppins font-light placeholder-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent transition"
                placeholder="Juan Dela Cruz"
              />
            </div>

            <div>
              <label
                for="email"
                class="block text-base text-neutral-400 mb-2 font-poppins font-light"
              >
                Email Address
              </label>
              <input
                id="email"
                v-model="formData.email"
                type="email"
                required
                :disabled="isSubmitting"
                class="w-full px-4 py-3 bg-neutral-900 border border-neutral-600 rounded-xl text-neutral-300 font-poppins font-light placeholder-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent transition"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label
                for="message"
                class="block text-base font-light text-neutral-300 mb-2 font-poppins"
              >
                {{
                  formData.type === "quote"
                    ? "Project Details"
                    : "Project Brief"
                }}
              </label>

              <p class="text-xs text-neutral-500 font-poppins font-light mb-3">
                Feel free to edit this template below and add details about your
                project.
              </p>

              <textarea
                id="message"
                v-model="formData.message"
                required
                rows="14"
                :disabled="isSubmitting"
                class="w-full px-4 py-3 bg-neutral-900 border border-neutral-600 rounded-xl text-neutral-400 font-poppins font-light placeholder-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent transition"
              ></textarea>
            </div>

            <div ref="captchaEl" class="w-full"></div>

            <button
              type="submit"
              :disabled="isSubmitting || !captchaToken"
              class="w-full py-4 bg-vermilion-orange uppercase font-poppins border border-transparent hover:border-vermilion-orange hover:bg-transparent hover:text-neutral-300 text-neutral-900 font-bold rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-400/50 transition active:scale-95 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-md"
            >
              <span v-if="isSubmitting">
                <svg
                  class="sr-only animate-spin h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                  ></circle>
                  <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v8z"
                  ></path>
                </svg>
                Sending...
              </span>

              <span v-else>
                {{
                  formData.type === "quote"
                    ? "Request Free Quote"
                    : "Send Project Idea"
                }}
              </span>
            </button>

            <transition name="slide-fade">
              <div
                v-if="submitMessage"
                :class="[
                  'p-4 rounded-xl text-base font-light text-center font-poppins border',
                  isSuccess
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-red-500/10 text-red-400 border-red-500/30',
                ]"
              >
                {{ submitMessage }}
              </div>
            </transition>

            <p
              class="text-xs text-neutral-400 font-poppins font-light text-center mt-6"
            >
              Your details are kept private and used only for communication.
              <router-link
                to="/privacy-policy"
                class="underline hover:text-vermilion-orange transition"
              >
                Privacy Policy
              </router-link>
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.4s ease;
}
.slide-fade-enter-from,
.slide-fade-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}
</style>

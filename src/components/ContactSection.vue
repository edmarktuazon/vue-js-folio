<script setup>
import { onMounted, onUnmounted, ref } from "vue";
import { useMotionScrollAnim } from "@/composables/useMotion.js";

const { targetElContact } = useMotionScrollAnim();

const RECAPTCHA_SITE_KEY = "6LcHH04uAAAAAHvTyERXItGeZwqAptSRr2bfS3cj";
const API_URL = import.meta.env.PROD
  ? "https://deved-api.onrender.com"
  : "http://localhost:5000";

const formTypes = [
  { value: "quote", label: "Get a Quote" },
  { value: "project", label: "Start a Project" },
];

const templates = {
  quote: `Hi Edmark,

I’d like to request a project quotation. Here are the details:

Project Type:
Key Features:
Budget (Optional):
Additional Details:

Looking forward to your estimate.`,
  project: `Hi Edmark,

I have an exciting project idea that I’d love to bring to life with your expertise. Here are the details:

Key Features:
Budget (Optional):
Timeline:
Additional Details:

Looking forward to discussing the next steps.`,
};

const createForm = () => ({
  name: "",
  email: "",
  message: "",
  type: "quote",
  honeypot: "",
});

const formData = ref(createForm());
const isSubmitting = ref(false);
const isSuccess = ref(false);
const submitMessage = ref("");
const captchaEl = ref(null);
const captchaToken = ref("");

let widgetId = null;
let timeoutId = null;
let mountedAt = 0;

const setFormType = (type) => {
  const name = formData.value.name.trim();
  const closing = name ? `\n\nThanks,\n${name}` : "\n\nThanks!";

  formData.value.type = type;
  formData.value.message = `${templates[type]}${closing}`;
};

// reCAPTCHA v2 checkbox only
const loadRecaptcha = () =>
  new Promise((resolve, reject) => {
    if (window.grecaptcha?.render) {
      resolve();
      return;
    }

    window.onRecaptchaLoad = resolve;

    if (document.getElementById("recaptcha-script")) return;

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
  });

const renderCaptcha = async () => {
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
  } catch (error) {
    console.error(error);
    submitMessage.value =
      "Verification failed to load. Please refresh the page.";
  }
};

const resetCaptcha = () => {
  captchaToken.value = "";
  if (widgetId !== null) window.grecaptcha.reset(widgetId);
};

const getValidationError = () => {
  if (formData.value.honeypot) return "Spam detected. Please try again.";
  if (Date.now() - mountedAt < 3000) {
    return "Please take a moment to fill out the form.";
  }
  if (!captchaToken.value) return "Please confirm that you’re not a robot.";
  return "";
};

const submitForm = async () => {
  clearTimeout(timeoutId);
  isSuccess.value = false;
  submitMessage.value = getValidationError();
  if (submitMessage.value) return;

  isSubmitting.value = true;

  try {
    const response = await fetch(`${API_URL}/send-email`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData.value,
        captchaToken: captchaToken.value,
      }),
    });
    const data = await response.json();

    if (!data.success) {
      submitMessage.value =
        data.message || "Failed to send. Please try again later.";
      return;
    }

    isSuccess.value = true;
    submitMessage.value =
      "Got your message! I’ll get back to you at the earliest opportunity.";
    formData.value = createForm();
    setFormType("quote");
    timeoutId = setTimeout(() => (submitMessage.value = ""), 6000);
  } catch (error) {
    console.error("Frontend fetch error:", error);
    submitMessage.value =
      "Network error. Please check your connection and try again.";
  } finally {
    resetCaptcha();
    isSubmitting.value = false;
  }
};

onMounted(() => {
  mountedAt = Date.now();
  setFormType("quote");
  renderCaptcha();
});

onUnmounted(() => clearTimeout(timeoutId));
</script>

<template>
  <section
    id="project-inquiry"
    class="bg-neutral-800 py-12 lg:py-24 min-h-screen grid grid-cols-1 place-items-center"
  >
    <div
      ref="targetElContact"
      class="px-4 md:px-8 lg:px-14 2xl:px-0 w-full min-w-0 z-50 xl:max-w-[80%] 2xl:max-w-[65%]"
    >
      <div class="bg-neutral-900 p-6 md:p-12 rounded-xl">
        <div class="text-center mb-12 lg:mb-24">
          <h2
            class="text-neutral-100 font-bodoni tracking-wider uppercase font-extrabold text-3xl leading-tight md:!leading-snug md:text-5xl"
          >
            Want to start a project? <br />Let’s shape the web together
          </h2>
          <p
            class="mt-3 text-neutral-400 font-poppins text-base md:text-lg mx-auto"
          >
            Whether you need a quote or want to kick off a project. Let's talk.
            I’m all ears.
          </p>
        </div>
        <div class="w-full max-w-2xl mx-auto flex flex-col">
          <!-- header -->
          <div class="w-full flex flex-col items-center gap-6 text-center">
            <div class="text-neutral-400 text-base font-poppins text">
              <template v-if="formData.type === 'quote'">
                <strong class="font-semibold">Need a speedy estimate?</strong>
                <span class="font-light">
                  I’ll review your requirements and deliver a full quote within
                  a day.
                </span>
              </template>
              <template v-else>
                <strong class="font-semibold">Have a project in mind?</strong>
                <span class="font-light">
                  Let’s refine your idea and execute it with purpose.
                </span>
              </template>
            </div>

            <div
              class="w-full flex gap-1.5 sm:gap-2 bg-neutral-800 border border-b-0 border-neutral-700 rounded-t-2xl"
            >
              <button
                v-for="formType in formTypes"
                :key="formType.value"
                type="button"
                class="flex-1 py-2.5 px-2 sm:py-3 sm:px-5 font-bold uppercase text-base font-poppins rounded-t-2xl transition cursor-pointer"
                :class="
                  formData.type === formType.value
                    ? 'bg-vermilion-orange text-neutral-900 shadow-lg'
                    : 'text-neutral-200'
                "
                :aria-pressed="formData.type === formType.value"
                :disabled="isSubmitting"
                @click="setFormType(formType.value)"
              >
                {{ formType.label }}
              </button>
            </div>

            <a
              href="mailto:me.edmarktuazon@gmail.com"
              class="sr-only max-w-full break-words text-neutral-400 underline text-base font-poppins font-light hover:text-vermilion-orange transition"
            >
              Or reach out directly via email: me.edmarktuazon@gmail.com
            </a>
          </div>

          <!-- form -->
          <form
            class="w-full space-y-6 bg-neutral-800 p-4 md:p-8 border border-t border-neutral-700 rounded-b-2xl"
            @submit.prevent="submitForm"
          >
            <input
              v-model="formData.honeypot"
              type="text"
              class="hidden"
              tabindex="-1"
              autocomplete="off"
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
                autocomplete="name"
                required
                :disabled="isSubmitting"
                class="w-full px-4 py-3 bg-neutral-900 border border-neutral-600 rounded-xl text-neutral-300 font-poppins font-light placeholder-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent transition"
                placeholder="Juan Dela Cruz"
              />
            </div>

            <div>
              <label
                for="email"
                class="block text-base font-light text-neutral-400 mb-2 font-poppins"
              >
                Email Address
              </label>
              <input
                id="email"
                v-model="formData.email"
                type="email"
                autocomplete="email"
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
              <p class="text-xs text-neutral-400 font-poppins font-light mb-3">
                Feel free to edit the text template below.
              </p>
              <textarea
                id="message"
                v-model="formData.message"
                required
                rows="13"
                :disabled="isSubmitting"
                class="w-full px-4 py-3 bg-neutral-900 border border-neutral-600 rounded-xl text-neutral-400 font-poppins font-light placeholder-neutral-200 focus:outline-none focus:ring-2 focus:ring-neutral-400 focus:border-transparent transition"
              ></textarea>
            </div>

            <div ref="captchaEl"></div>

            <button
              type="submit"
              :disabled="isSubmitting || !captchaToken"
              class="w-full py-4 bg-vermilion-orange uppercase font-poppins border border-transparent hover:border-vermilion-orange hover:bg-transparent hover:text-vermilion-orange text-neutral-900 font-bold rounded-lg transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
            >
              <template v-if="isSubmitting">Sending...</template>
              <template v-else>
                {{
                  formData.type === "quote"
                    ? "Request Free Quote"
                    : "Send Project Idea"
                }}
              </template>
            </button>

            <div aria-live="polite">
              <transition name="slide-fade">
                <div
                  v-if="submitMessage"
                  class="p-4 rounded-xl text-base font-light text-center font-poppins border"
                  :class="
                    isSuccess
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                      : 'bg-red-500/10 text-red-400 border-red-500/30'
                  "
                >
                  {{ submitMessage }}
                </div>
              </transition>
            </div>

            <p
              class="text-xs text-neutral-400 font-poppins font-light text-center"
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

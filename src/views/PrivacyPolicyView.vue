<script setup>
import NavigationSection from "@/components/NavigationSection.vue";
import FooterSection from "@/components/FooterSection.vue";

const EMAIL = "me.edmarktuazon@gmail.com";
const LAST_UPDATED = "December 25, 2026";
</script>

<template>
  <NavigationSection />

  <main
    class="bg-neutral-800 py-24 min-h-screen flex items-center justify-center font-poppins"
  >
    <div
      class="mt-10 mx-auto px-4 md:px-8 lg:px-14 2xl:px-0 w-full z-50 xl:max-w-[80%] 2xl:max-w-[60%]"
    >
      <header
        class="flex items-center mb-16 gap-3 after:hidden after:flex-1 after:h-[0.0625rem] after:bg-neutral-600 after:mt-2 md:after:block"
      >
        <div>
          <h1
            class="text-neutral-100 font-bold uppercase font-bodoni text-3xl md:text-4xl"
          >
            Privacy Policy
          </h1>
          <p class="mt-2 text-lg text-neutral-200">
            Last Updated {{ LAST_UPDATED }}
          </p>
        </div>
      </header>

      <section class="mb-12">
        <h2 class="text-2xl font-semibold mb-4 text-neutral-400">
          1. Who I Am
        </h2>
        <p class="text-neutral-200 leading-relaxed">
          Hello, I’m <strong>Edmark Tuazon</strong>, a Web & Email Campaign
          Developer from the province of Cavite, Philippines. This is my
          personal portfolio site. I care about your privacy — that’s why I keep
          things simple and honest.
        </p>
      </section>

      <section class="mb-12">
        <h2 class="text-2xl font-semibold mb-4 text-neutral-400">
          2. What I Collect
        </h2>
        <p class="text-neutral-200 leading-relaxed mb-4">
          When you message me through the project inquiry form, I only ask for:
        </p>
        <ul class="list-disc list-inside text-neutral-200 space-y-2 ml-4">
          <li><strong>Your Name</strong> – so I know who I’m talking to.</li>
          <li><strong>Your Email</strong> – so I can reply.</li>
          <li><strong>Your Message</strong> – so I understand your project.</li>
        </ul>
        <p class="text-neutral-200 leading-relaxed mt-4">
          <strong>I don’t track you. No cookies. No analytics. No ads.</strong>
        </p>
      </section>

      <section class="mb-12">
        <h2 class="text-2xl font-semibold mb-4 text-neutral-400">
          3. How I Use Your Info
        </h2>
        <p class="text-neutral-200 leading-relaxed">
          I use your message <strong>only to reply to you</strong>. That’s it.
        </p>
        <ul class="list-disc list-inside text-neutral-200 space-y-2 mt-4 ml-4">
          <li>I read it.</li>
          <li>I reply via email.</li>
          <li>I might keep it for reference if we work together.</li>
          <li>No newsletters. No spam. No selling.</li>
        </ul>
      </section>

      <section class="mb-12">
        <h2 class="text-2xl font-semibold mb-4 text-neutral-400">
          4. Do I Share Your Data?
        </h2>
        <p class="text-neutral-200 leading-relaxed">
          <strong>Nope. Never.</strong> Your info stays between you and me.
        </p>
        <p class="text-neutral-200 leading-relaxed mt-4">
          Only exception: if the Philippine government legally requires it
          (which has never happened).
        </p>
      </section>

      <section class="mb-12">
        <h2 class="text-2xl font-semibold mb-4 text-neutral-400">
          5. How I Keep It Safe
        </h2>
        <p class="text-neutral-200 leading-relaxed">
          Your message comes through <strong>secure HTTPS</strong>. I receive it
          in my personal Gmail:
          <a :href="`mailto:${EMAIL}`" class="underline">{{ EMAIL }}</a
          >.
        </p>
        <p class="text-neutral-200 leading-relaxed mt-4">
          My email has <strong>2-factor authentication</strong>. I delete old
          messages after <strong>12 months</strong> if there’s no project.
        </p>
      </section>

      <section class="mb-12">
        <h2 class="text-2xl font-semibold mb-4 text-neutral-400">
          6. Your Rights
        </h2>
        <p class="text-neutral-200 leading-relaxed">
          Under the <strong>Data Privacy Act of 2012</strong>, you can:
        </p>
        <ul class="list-disc list-inside text-neutral-200 space-y-2 mt-4 ml-4">
          <li>Ask me what I have about you.</li>
          <li>Tell me to delete it.</li>
          <li>Correct any wrong info.</li>
        </ul>
      </section>

      <section class="mb-12">
        <h2 class="text-2xl font-semibold mb-4 text-neutral-400">7. Changes</h2>
        <p class="text-neutral-200 leading-relaxed">
          If I change this policy, I’ll update the date above.
        </p>
      </section>

      <section
        class="mb-12 p-6 bg-neutral-800/50 rounded-2xl border border-neutral-700"
      >
        <h2 class="text-2xl font-semibold mb-4 text-neutral-400">
          8. Talk to Me
        </h2>
        <p class="text-neutral-200 leading-relaxed">
          Got questions? Worried? <br />
          I’m just one email away:
          <a
            :href="`mailto:${EMAIL}`"
            class="underline hover:text-vermilion-orange transition"
          >
            {{ EMAIL }}
          </a>
        </p>
      </section>

      <div class="flex justify-center">
        <router-link
          to="/"
          class="bg-vermilion-orange text-center uppercase border border-transparent hover:border-vermilion-orange hover:bg-transparent hover:text-vermilion-orange w-[10.5rem] rounded-lg mt-6 text-neutral-800 font-bold transition-all duration-200 py-2.5"
        >
          Back to Home
        </router-link>
      </div>
    </div>
  </main>

  <FooterSection />
</template>

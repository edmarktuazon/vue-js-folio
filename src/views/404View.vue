<template v-cloak>
  <section
    class="bg-neutral-800 min-h-[100svh] flex flex-col items-center justify-center px-6 py-10 md:py-20"
  >
    <div class="flex justify-center flex-col items-center z-50">
      <h1
        class="font-bold text-neutral-400 font-bodoni my-4 ml-0 md:-ml-1 leading-none text-9xl"
      >
        404
      </h1>

      <h2
        class="text-neutral-400 text-2xl md:text-3xl font-semibold mb-4 font-poppins"
      >
        It's quite here
      </h2>

      <p class="text-center font-poppins text-gray-500 max-w-lg mb-8">
        The page you're looking for may have been moved, removed, or doesn't
        exist. Please check the URL or head back home.
      </p>

      <router-link
        to="/"
        class="bg-vermilion-orange text-center font-poppins uppercase border border-transparent hover:border-vermilion-orange hover:bg-transparent hover:text-neutral-300 w-[10.5rem] rounded-lg mt-6 text-neutral-800 font-bold focus:outline-none focus:ring-2 focus:ring-neutral-200 transition-all duration-200 py-2.5 cursor-pointer"
      >
        Back to Home
      </router-link>
    </div>
  </section>
</template>

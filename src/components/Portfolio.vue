<script setup>
const projects = [
  { title: "Typing Test App", tag: "Web", year: "2025" },
  { title: "Chat App", tag: "Web", year: "2025" },
  { title: "Tiny EFI", tag: "Systems", year: "2026" },
];

const education = [
  {
    school: "NIT Calicut",
    degree: "B.Tech Computer Science & Engineering",
    year: "2024 – 2028",
  },
  {
    school: "Good Shepherd Public School",
    degree: "Class XII · CBSE",
    year: "2022 – 2023",
  },
];

const experience = [
  { role: "Frontend Developer", org: "Ragam '26 Tech Team", year: "2026" },
  { role: "Frontend Developer", org: "Tathva '25 Tech Team", year: "2025" },
];

const links = {
  github: "https://github.com/Mat-hew-24",
};
</script>

<template>
  <div class="w-screen min-h-screen bg-black text-white font-mono px-12 py-16 flex flex-col">
    <header class="border-b border-zinc-800 pb-8 flex justify-between items-start">
      <div>
        <h1 class="text-4xl font-bold tracking-tight">Abhinav Mathew</h1>
        <p class="text-zinc-500 text-sm mt-1">Developer · CS Undergrad @ NIT Calicut</p>
        <nav class="flex gap-8 text-sm text-zinc-400 mt-4">
          <a href="#work" class="hover:text-white transition-colors">Work</a>
          <a href="#education" class="hover:text-white transition-colors">Education</a>
          <a href="#experience" class="hover:text-white transition-colors">Experience</a>
        </nav>
      </div>
      <div class="w-40 h-40 rounded-full overflow-hidden border border-zinc-700 flex-shrink-0">
        <img
          src="@/assets/photo.jpeg"
          alt="Abhinav Mathew"
          class="w-full h-full object-cover"
          onerror="
            this.style.display = 'none';
            this.parentElement.classList.add('bg-zinc-800');
          "
        />
      </div>
    </header>

    <section class="my-20 flex justify-between items-start gap-16">
      <div>
        <p class="text-zinc-600 text-xs uppercase tracking-widest mb-4">
          Based in Kottayam, Kerala
        </p>
        <h2 class="text-6xl font-bold leading-tight max-w-2xl">
          Building things <br />
          <span class="text-zinc-600">that matter.</span>
        </h2>
      </div>
      <div class="max-w-xs text-zinc-400 text-sm leading-relaxed self-end">
        <p>
          CS undergrad at NIT Calicut with a thing for clean interfaces and low-level systems. I've
          worked on frontend teams for Tathva and Ragam — two of the largest college fests in South
          India. Currently exploring systems programming and web.
        </p>
      </div>
    </section>

    <section id="work" class="mb-20">
      <p class="text-zinc-600 text-xs uppercase tracking-widest mb-6">Selected Work</p>
      <ul class="divide-y divide-amber-200">
        <li
          v-for="(p, i) in projects"
          :key="i"
          class="flex justify-between items-center py-5 group cursor-pointer"
        >
          <span class="text-lg group-hover:translate-x-2 transition-transform duration-200">{{
            p.title
          }}</span>
          <div class="flex gap-6 text-sm text-zinc-600">
            <span>{{ p.tag }}</span>
            <span>{{ p.year }}</span>
          </div>
        </li>
      </ul>
    </section>

    <section id="experience" class="mb-20">
      <p class="text-zinc-600 text-xs uppercase tracking-widest mb-6">Experience</p>
      <ul class="divide-y divide-amber-200">
        <li v-for="(e, i) in experience" :key="i" class="flex justify-between items-center py-5">
          <div>
            <p class="text-lg">{{ e.role }}</p>
            <p class="text-zinc-500 text-sm mt-1">{{ e.org }}</p>
          </div>
          <span class="text-sm text-zinc-600">{{ e.year }}</span>
        </li>
      </ul>
    </section>

    <section id="education" class="mb-20">
      <p class="text-zinc-600 text-xs uppercase tracking-widest mb-6">Education</p>
      <ul class="divide-y divide-amber-200">
        <li v-for="(ed, i) in education" :key="i" class="flex justify-between items-center py-5">
          <div>
            <p class="text-lg">{{ ed.school }}</p>
            <p class="text-zinc-500 text-sm mt-1">{{ ed.degree }}</p>
          </div>
          <span class="text-sm text-zinc-600">{{ ed.year }}</span>
        </li>
      </ul>
    </section>

    <footer
      class="border-t border-zinc-900 pt-8 mt-auto flex justify-between text-xs text-amber-50"
    >
      <span>© 2026 Abhinav</span>
      <div class="flex gap-6">
        <a :href="links.github" target="_blank" class="hover:text-white transition-colors"
          >GitHub</a
        >
      </div>
    </footer>
  </div>
</template>

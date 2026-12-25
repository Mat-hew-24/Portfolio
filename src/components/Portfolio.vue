<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { usePortfolioMotion } from "../composables/usePortfolioMotion.js";
import HeroCoffee from "./HeroCoffee.vue";
import emailjs from "@emailjs/browser";

defineOptions({ name: "PortfolioPage" });

const projects = [
  {
    title: "Typing Test App",
    tag: "Web",
    year: "2025",
    description: "Speed-typing practice with live WPM stats and retro-styled UI.",
    stack: "Vue · Tailwind",
    link: "https://github.com/Mat-hew-24",
  },
  {
    title: "Chat App",
    tag: "Web",
    year: "2025",
    description: "Real-time messaging interface built for fest-scale traffic.",
    stack: "JavaScript · WebSockets",
    link: "https://github.com/Mat-hew-24",
  },
  {
    title: "Tiny EFI",
    tag: "Systems",
    year: "2026",
    description: "Minimal UEFI bootloader experiments on bare metal.",
    stack: "C · Assembly",
    link: "https://github.com/Mat-hew-24",
  },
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

const skillsBackend = [
  { category: "Languages", items: ["C", "C++", "Python", "Shell"] },
  { category: "Systems", items: ["Linux", "UEFI / EFI", "Docker"] },
  { category: "Tooling", items: ["Git", "SQLite", "OpenCV"] },
];

const skillsFrontend = [
  { category: "Web", items: ["TypeScript", "JavaScript", "Vue.js", "Next.js / React"] },
  { category: "Styling", items: ["HTML / CSS", "Tailwind CSS"] },
  { category: "Real-Time", items: ["Socket.IO", "REST APIs", "Vite"] },
];

const links = {
  github: "https://github.com/Mat-hew-24",
};

const navItems = [
  { id: "home", label: "HOME" },
  { id: "projects", label: "PROJECTS" },
  { id: "skills", label: "SKILLS" },
  { id: "about", label: "ABOUT" },
  { id: "contact", label: "CONTACT" },
];

const page = ref(null);
const scrollTo = usePortfolioMotion(page);
const activeNav = ref("home");
const contactForm = ref({ name: "", email: "", message: "" });
const status = ref("");
const sending = ref(false);

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    scrollTo(el);
    activeNav.value = id;
  }
}

function handleNavClick(id) {
  scrollToSection(id);
}

async function handleSubmit() {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    status.value = "Email is not configured.";
    return;
  }

  sending.value = true;
  status.value = "";
  try {
    await emailjs.send(serviceId, templateId, {
      name: contactForm.value.name,
      email: contactForm.value.email,
      message: contactForm.value.message,
    });
    status.value = "Message sent!";
    contactForm.value = { name: "", email: "", message: "" };
  } catch (err) {
    console.error("EmailJS error:", err);
    status.value = "Something went wrong. Try again.";
  } finally {
    sending.value = false;
  }
}

let observer;

onMounted(() => {
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  if (publicKey) {
    emailjs.init({ publicKey });
  }

  const sectionIds = navItems.map((n) => n.id);
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      if (visible[0]?.target?.id) {
        activeNav.value = visible[0].target.id;
      }
    },
    { rootMargin: "-20% 0px -60% 0px", threshold: [0, 0.25, 0.5] },
  );
  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
});

onUnmounted(() => {
  observer?.disconnect();
});
</script>

<template>
  <div ref="page" class="relative z-10 mx-auto max-w-[800px] px-3 py-3 md:px-4 md:py-4">
    <!-- Site title -->
    <header class="mb-2 border-b-2 border-retro-ink pb-2 text-center">
      <h1 class="retro-heading text-4xl leading-none md:text-6xl">Abhinav Mathew</h1>
      <p class="retro-label mt-1 text-sm tracking-[0.25em] text-retro-muted md:text-base">
        DEVELOPER &amp; ENGINEER · KOTTAYAM, KERALA
      </p>
    </header>

    <!-- Navbar -->
    <nav class="mb-4 border-y-2 border-retro-ink" aria-label="Primary">
      <ul class="flex">
        <li v-for="item in navItems" :key="item.id" class="flex flex-1">
          <button
            type="button"
            class="retro-nav-cell retro-label w-full"
            :class="{ 'retro-nav-cell--active': activeNav === item.id }"
            @click="handleNavClick(item.id)"
          >
            <span>{{ item.label }}</span>
          </button>
        </li>
      </ul>
    </nav>

    <!-- Hero -->
    <section id="home" class="mb-4 scroll-mt-20">
      <div class="grid gap-0 border-2 border-retro-ink md:grid-cols-[3fr_2fr]">
        <div
          class="hero-left-col border-b-2 border-retro-ink px-3 py-3 md:border-b-0 md:border-r-2 md:px-4 md:py-4"
        >
          <HeroCoffee />
          <h2 class="retro-hero-headline">Full Stack Developer</h2>
          <p class="retro-body hero-bio mt-2 text-retro-ink">
            CS undergrad at NIT Calicut with a thing for clean interfaces and low-level systems.
            I've worked on frontend teams for Tathva and Ragam — two of the largest college fests in
            South India. Currently exploring systems programming and web.
          </p>
        </div>

        <!-- Sidebar cards -->
        <div class="flex flex-col">
          <article class="retro-card flex flex-col border-0 border-b-2 border-retro-ink p-3 md:p-4">
            <h3 class="retro-heading text-xl md:text-2xl">B.Tech CSE</h3>
            <p class="retro-label mt-0.5 text-sm text-retro-muted md:text-base">NIT Calicut</p>
            <div class="mt-2 flex items-center justify-between">
              <span class="retro-heading text-2xl md:text-3xl">{{
                education[0].year.split("–")[1].trim()
              }}</span>
              <a
                :href="links.github"
                target="_blank"
                rel="noopener noreferrer"
                class="retro-price-cell"
                aria-label="View GitHub"
              >
                <svg
                  class="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </article>
          <article class="retro-card flex flex-col border-0 p-3 md:p-4">
            <h3 class="retro-heading text-xl md:text-2xl">Open To Work</h3>
            <p class="retro-label mt-0.5 text-sm text-retro-muted md:text-base">
              Internships &amp; collabs
            </p>
            <div class="mt-2 flex items-center justify-between">
              <span class="retro-heading text-2xl md:text-3xl">2026</span>
              <a
                href="#contact"
                class="retro-price-cell"
                aria-label="Contact me"
                @click.prevent="scrollToSection('contact')"
              >
                <svg
                  class="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Projects -->
    <section id="projects" class="mb-4 scroll-mt-20">
      <h2 class="retro-heading mb-2 border-b-2 border-retro-ink pb-1 text-2xl md:text-3xl">
        Projects By The Stack
      </h2>
      <div
        class="grid border-2 border-retro-ink divide-x-2 divide-y-2 divide-retro-ink sm:grid-cols-2 lg:grid-cols-3"
      >
        <article v-for="(p, i) in projects" :key="i" class="retro-project-card border-0">
          <h3 class="retro-heading text-xl md:text-2xl">{{ p.title }}</h3>
          <p class="retro-body mt-1">{{ p.description }}</p>
          <p class="retro-stack-label mt-1">{{ p.stack }} · {{ p.tag }}</p>
          <div class="mt-2 flex items-center justify-between">
            <span class="retro-heading text-xl md:text-2xl">{{ p.year }}</span>
            <a
              :href="p.link"
              target="_blank"
              rel="noopener noreferrer"
              class="retro-price-cell"
              :aria-label="`View ${p.title} on GitHub`"
            >
              <svg
                class="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </article>
      </div>
    </section>

    <!-- Skills -->
    <section id="skills" class="mb-4 scroll-mt-20">
      <h2 class="retro-heading mb-2 border-b-2 border-retro-ink pb-1 text-2xl md:text-3xl">
        The Craft
      </h2>
      <div class="grid gap-0 border-2 border-retro-ink md:grid-cols-2">
        <div class="border-b-2 border-retro-ink p-3 md:border-b-0 md:border-r-2 md:p-4">
          <div class="mb-2 flex items-center gap-2">
            <svg class="h-8 w-8 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <rect
                x="6"
                y="10"
                width="36"
                height="28"
                stroke="#1A1208"
                stroke-width="2.5"
                fill="#F5F0E8"
              />
              <path d="M12 34 L24 22 L36 34" stroke="#1A1208" stroke-width="2" />
              <circle cx="24" cy="18" r="4" fill="#F0C830" stroke="#1A1208" stroke-width="2" />
            </svg>
            <h3 class="retro-heading text-xl md:text-2xl">Systems &amp; Backend</h3>
          </div>
          <ul class="space-y-2">
            <li v-for="(group, gi) in skillsBackend" :key="gi">
              <p class="retro-label text-sm text-retro-muted md:text-base">{{ group.category }}</p>
              <p class="retro-body mt-0.5">{{ group.items.join(" · ") }}</p>
            </li>
          </ul>
        </div>
        <div class="p-3 md:p-4">
          <div class="mb-2 flex items-center gap-2">
            <svg class="h-8 w-8 shrink-0" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="24" cy="20" r="12" stroke="#1A1208" stroke-width="2.5" fill="#F0C830" />
              <path d="M10 38 Q24 28 38 38" stroke="#1A1208" stroke-width="2.5" fill="none" />
              <line x1="24" y1="32" x2="24" y2="42" stroke="#1A1208" stroke-width="2" />
            </svg>
            <h3 class="retro-heading text-xl md:text-2xl">Web &amp; Frontend</h3>
          </div>
          <ul class="space-y-2">
            <li v-for="(group, gi) in skillsFrontend" :key="gi">
              <p class="retro-label text-sm text-retro-muted md:text-base">{{ group.category }}</p>
              <p class="retro-body mt-0.5">{{ group.items.join(" · ") }}</p>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- About -->
    <section id="about" class="mb-4 scroll-mt-20">
      <h2 class="retro-heading mb-2 border-b-2 border-retro-ink pb-1 text-2xl md:text-3xl">
        About
      </h2>
      <div class="grid gap-0 border-2 border-retro-ink md:grid-cols-2">
        <div class="border-b-2 border-retro-ink md:border-b-0 md:border-r-2">
          <p
            class="retro-label border-b-2 border-retro-ink bg-retro-ink px-3 py-1.5 text-sm text-retro-bg md:text-base"
          >
            Education
          </p>
          <ul>
            <li
              v-for="(ed, i) in education"
              :key="i"
              class="flex flex-col gap-0.5 border-b-2 border-retro-ink p-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p class="retro-heading text-lg md:text-xl">{{ ed.school }}</p>
                <p class="retro-body text-base md:text-lg">{{ ed.degree }}</p>
              </div>
              <span class="retro-muted text-sm md:text-base">{{ ed.year }}</span>
            </li>
          </ul>
        </div>
        <div>
          <p
            class="retro-label border-b-2 border-retro-ink bg-retro-ink px-3 py-1.5 text-sm text-retro-bg md:text-base"
          >
            Experience
          </p>
          <ul>
            <li
              v-for="(e, i) in experience"
              :key="i"
              class="flex flex-col gap-0.5 border-b-2 border-retro-ink p-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p class="retro-heading text-lg md:text-xl">{{ e.role }}</p>
                <p class="retro-body text-base md:text-lg">{{ e.org }}</p>
              </div>
              <span class="retro-muted text-sm md:text-base">{{ e.year }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section id="contact" class="mb-3 scroll-mt-20">
      <h2 class="retro-heading mb-2 border-b-2 border-retro-ink pb-1 text-2xl md:text-3xl">
        Get In Touch
      </h2>
      <form class="retro-card border-2 border-retro-ink p-3 md:p-4" @submit.prevent="handleSubmit">
        <p class="retro-label mb-2 text-sm text-retro-muted md:text-base">Contact</p>
        <div class="grid gap-2 md:grid-cols-2">
          <label class="block">
            <span class="retro-label mb-0.5 block text-sm md:text-base">Name</span>
            <input
              v-model="contactForm.name"
              type="text"
              required
              class="retro-input"
              autocomplete="name"
            />
          </label>
          <label class="block">
            <span class="retro-label mb-0.5 block text-sm md:text-base">Email</span>
            <input
              v-model="contactForm.email"
              type="email"
              required
              class="retro-input"
              autocomplete="email"
            />
          </label>
        </div>
        <label class="mt-2 block">
          <span class="retro-label mb-0.5 block text-sm md:text-base">Message</span>
          <textarea
            v-model="contactForm.message"
            required
            rows="3"
            class="retro-input resize-none"
          />
        </label>
        <div class="mt-2 flex items-center gap-3">
          <button type="submit" class="retro-btn" :disabled="sending">
            {{ sending ? "Sending..." : "Send Message" }}
            <svg
              class="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
          <p
            v-if="status"
            class="retro-label text-sm"
            :class="status === 'Message sent!' ? 'text-green-800' : 'text-red-800'"
          >
            {{ status }}
          </p>
        </div>
      </form>
    </section>
  </div>
</template>

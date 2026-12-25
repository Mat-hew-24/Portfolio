import { onMounted, onUnmounted } from "vue";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

// Move each cell's contents together, keeping the printed grid lines fixed.
function settleCards(timeline, cards, start = 0) {
  const stagger = 0.08;
  cards.forEach((card, index) => {
    timeline.to(
      card.children,
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
        clearProps: "opacity,transform",
      },
      start + index * stagger,
    );
  });
}

function animatePortfolio(context, contextSafe) {
  const hero = context.selector("#home .hero-left-col, #home article");
  const sections = context.selector("section:not(#home)");
  const cards = sections.flatMap((section) =>
    Array.from(section.querySelectorAll(":scope > .grid > *, :scope > form")),
  );
  const contents = [...hero, ...cards].flatMap((card) => Array.from(card.children));
  gsap.set(contents, { opacity: 0.35, y: 8 });

  const intro = gsap.timeline();
  intro.from("nav ul", {
    opacity: 0.35,
    y: 4,
    duration: 0.3,
    ease: "power2.out",
    clearProps: "opacity,transform",
  });
  settleCards(intro, hero, 0.06);

  sections.forEach((section) => {
    gsap.from(section.querySelector("h2"), {
      opacity: 0.45,
      duration: 0.3,
      ease: "power2.out",
      clearProps: "opacity",
      scrollTrigger: { trigger: section, start: "top bottom", once: true },
    });
  });

  // Only stagger cards that enter together. Stacked cards wait for their own row.
  ScrollTrigger.batch(cards, {
    start: "top bottom",
    once: true,
    onEnter: contextSafe((batch) => settleCards(gsap.timeline(), batch)),
  });
}

export function usePortfolioMotion(page) {
  let media;
  let lenis;

  onMounted(() => {
    media = gsap.matchMedia(page.value);
    media.add("screen and (prefers-reduced-motion: no-preference)", (context, contextSafe) => {
      lenis = new Lenis({ duration: 1.2, autoRaf: true });
      lenis.on("scroll", ScrollTrigger.update);
      animatePortfolio(context, contextSafe);

      return () => {
        lenis.destroy();
        lenis = null;
      };
    });
  });

  onUnmounted(() => media?.revert());

  return (target) => {
    if (lenis) lenis.scrollTo(target, { duration: 0.65 });
    else target.scrollIntoView({ behavior: "instant", block: "start" });
  };
}

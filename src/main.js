import { createApp } from "vue";
import "./assets/main.css";
import App from "./App.vue";
import Lenis from "lenis";

const lenis = new Lenis({
  duration: 1.2,
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

createApp(App).mount("#app");

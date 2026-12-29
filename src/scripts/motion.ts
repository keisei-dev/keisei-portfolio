import { escapeCode, profileCode, renderProfileCode } from "../data/profileCode";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const host = document.getElementById("code-type");
let typing = true;

const CURSOR = '<span class="cursor"></span>';
const mobile = window.matchMedia("(max-width: 900px)");

function renderAll(): void {
  if (!host || reduce) return;
  host.innerHTML = renderProfileCode() + CURSOR;
}

const track = document.querySelector<HTMLElement>("[data-scroll-track]");
const section = document.getElementById("other");

function updateTrack(): void {
  if (!track || !section || reduce) return;
  if (mobile.matches) {
    track.style.transform = "";
    return;
  }
  const pageWidth = document.documentElement.clientWidth;
  const margin = Math.max(0, (pageWidth - track.offsetWidth) / 2 - 12);
  const travel = Math.min(160, Math.max(72, pageWidth * 0.09), margin / 0.75);
  const rect = section.getBoundingClientRect();
  const start = window.innerHeight * 0.92;
  const end = -section.offsetHeight * 0.15;
  const raw = (start - rect.top) / (start - end);
  const progress = Math.max(0, Math.min(1, raw));
  const x = travel * (0.75 - progress);
  track.style.transform = `translateX(${x}px)`;
}

function finishMotion(): void {
  typing = false;
  renderAll();
  document.querySelectorAll(".reveal").forEach((el) => {
    el.classList.add("is-visible");
  });
  document.getAnimations().forEach((animation) => {
    try {
      const effect = animation.effect;
      const timing = effect && "getComputedTiming" in effect ? effect.getComputedTiming() : null;
      const duration = timing ? Number(timing.duration) || 0 : 0;
      const end = timing ? (timing.delay || 0) + duration + (timing.endDelay || 0) : 4000;
      animation.currentTime = end;
      animation.pause();
    } catch {}
  });
  updateTrack();
}

(window as Window & { __finishMotion?: () => void }).__finishMotion = finishMotion;

function typeCode(): void {
  if (!host || reduce) return;

  let i = 0;
  let j = 0;
  let acc = "";

  const step = (): void => {
    if (!typing) return;
    if (i >= profileCode.length) return;
    const token = profileCode[i];
    if (!token) return;
    j += 1;
    const shown = token.v.slice(0, j);
    host.innerHTML = acc + `<span class="${token.t}">${escapeCode(shown)}</span>` + CURSOR;
    if (j >= token.v.length) {
      acc += `<span class="${token.t}">${escapeCode(token.v)}</span>`;
      i += 1;
      j = 0;
    }
    const delay = token.v[j - 1] === "\n" ? 90 : 16;
    window.setTimeout(step, delay);
  };

  whenNameDrawn().then(() => window.setTimeout(step, 150));
}

function whenNameDrawn(): Promise<void> {
  const paths = document.querySelectorAll<SVGPathElement>(".hero-draw path");
  const last = paths[paths.length - 1];
  const animations = last ? last.getAnimations() : [];
  if (!animations.length) {
    return new Promise((resolve) => window.setTimeout(resolve, 1700));
  }
  return Promise.all(animations.map((animation) => animation.finished)).then(
    () => undefined,
    () => undefined,
  );
}

typeCode();

if ("IntersectionObserver" in window && !reduce) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
}

let trackInView = false;
let frame = 0;

function scheduleTrack(): void {
  if (frame) return;
  frame = window.requestAnimationFrame(() => {
    frame = 0;
    updateTrack();
  });
}

if (!reduce && track && section) {
  updateTrack();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        trackInView = entry.isIntersecting;
        scheduleTrack();
      });
    }).observe(section);
  } else {
    trackInView = true;
  }
  window.addEventListener(
    "scroll",
    () => {
      if (trackInView) scheduleTrack();
    },
    { passive: true },
  );
  window.addEventListener("resize", scheduleTrack);
}

const strip = document.querySelector<HTMLElement>(".other-viewport");

function syncStrip(): void {
  if (!strip) return;
  if (mobile.matches) {
    strip.setAttribute("tabindex", "0");
    strip.setAttribute("role", "region");
    strip.setAttribute("aria-label", "Other projects, scrollable");
  } else {
    strip.removeAttribute("tabindex");
    strip.removeAttribute("role");
    strip.removeAttribute("aria-label");
  }
}

syncStrip();
mobile.addEventListener("change", () => {
  syncStrip();
  scheduleTrack();
});

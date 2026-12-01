import { escapeCode, profileCode, renderProfileCode } from "../data/profileCode";

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const host = document.getElementById("code-type");
let typing = true;

function renderAll(): void {
  if (!host) return;
  host.innerHTML = renderProfileCode();
}

function updateTrack(): void {
  const track = document.querySelector<HTMLElement>("[data-scroll-track]");
  const section = document.getElementById("other");
  if (!track || !section || reduce) return;
  if (window.matchMedia("(max-width: 900px)").matches) {
    track.style.transform = "";
    return;
  }
  const viewport = track.parentElement;
  const travel = Math.min(
    160,
    Math.max(72, (viewport ? viewport.clientWidth : window.innerWidth) * 0.09),
  );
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
    } catch {
      /* ignore animations that cannot be seeked */
    }
  });
  updateTrack();
}

(window as Window & { __finishMotion?: () => void }).__finishMotion = finishMotion;

function typeCode(): void {
  if (!host) return;
  if (reduce) {
    renderAll();
    return;
  }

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
    host.innerHTML =
      acc +
      `<span class="${token.t}">${escapeCode(shown)}</span><span class="cursor" aria-hidden="true"></span>`;
    if (j >= token.v.length) {
      acc += `<span class="${token.t}">${escapeCode(token.v)}</span>`;
      i += 1;
      j = 0;
    }
    const delay = token.v[j - 1] === "\n" ? 90 : 16;
    window.setTimeout(step, delay);
  };

  window.setTimeout(step, 900);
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

if (!reduce) {
  updateTrack();
  window.addEventListener("scroll", updateTrack, { passive: true });
  window.addEventListener("resize", updateTrack);
}

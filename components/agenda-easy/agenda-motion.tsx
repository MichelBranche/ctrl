"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { scheduleRefresh } from "@/lib/refresh";
import { TEXT_SPRING, UI_SPRING, springEase } from "@/components/home/springs";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

/**
 * Motion for the Agenda Easy page: word reveals, pointer tilt on device stages,
 * pinned 3D product scene, scroll-scrubbed Come funziona. Transforms and opacity
 * only. Everything stays visible without JS and with reduced motion.
 */
export function AgendaMotion({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    (_, contextSafe) => {
      if (!contextSafe) return;
      const scope = root.current;
      if (!scope) return;

      const play = contextSafe(() => {
        const mm = gsap.matchMedia();
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          const q = gsap.utils.selector(scope);
          const splits: SplitText[] = [];
          const cleanups: Array<() => void> = [];

          const words = q("[data-ag-words]").flatMap((el) => {
            const split = SplitText.create(el, { type: "words", wordsClass: "ag-word" });
            splits.push(split);
            return split.words;
          });

          const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
          intro
            .fromTo(words, { opacity: 0.001, y: 28 }, { opacity: 1, y: 0, duration: TEXT_SPRING.duration, stagger: 0.05, ease: springEase(TEXT_SPRING) }, 0.2)
            .fromTo(q("[data-ag-fade]"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.5)
            .fromTo(q("[data-ag-hero-stage]"), { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 1.35 }, 0.28);

          q("[data-ag-title]").forEach((el) => {
            const split = SplitText.create(el, { type: "words", wordsClass: "ag-word" });
            splits.push(split);
            gsap.fromTo(split.words, { opacity: 0, y: 36 }, {
              opacity: 1, y: 0, duration: 1, stagger: 0.045, ease: "expo.out",
              immediateRender: false,
              scrollTrigger: { trigger: el, start: "top 88%" },
            });
          });
          q("[data-ag-rise]").forEach((el) => {
            gsap.fromTo(el, { opacity: 0, y: 40 }, {
              opacity: 1, y: 0, duration: 1, ease: "expo.out", immediateRender: false,
              scrollTrigger: { trigger: el, start: "top 92%" },
            });
          });
          q("[data-ag-stagger]").forEach((group) => {
            gsap.fromTo(group.children, { opacity: 0, y: 28 }, {
              opacity: 1, y: 0, duration: 0.85, stagger: 0.07, ease: springEase(UI_SPRING),
              immediateRender: false,
              scrollTrigger: { trigger: group, start: "top 88%" },
            });
          });

          const revealIfStuck = () => {
            q("[data-ag-stagger] > *, [data-ag-rise]").forEach((el) => {
              const node = el as HTMLElement;
              const box = node.getBoundingClientRect();
              const inView = box.top < window.innerHeight && box.bottom > 0;
              if (inView && Number(getComputedStyle(node).opacity) < 0.05) {
                gsap.set(node, { opacity: 1, y: 0 });
              }
            });
          };
          const fallback = window.setTimeout(revealIfStuck, 1800);
          window.addEventListener("scroll", revealIfStuck, { passive: true });
          cleanups.push(() => {
            window.clearTimeout(fallback);
            window.removeEventListener("scroll", revealIfStuck);
          });

          const wide = window.matchMedia("(min-width: 810px)").matches;
          if (wide) {
            q("[data-ag-parallax]").forEach((el) => {
              const depth = Number((el as HTMLElement).dataset.agParallax || 12);
              gsap.fromTo(el, { y: depth }, {
                y: -depth, ease: "none",
                scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.6 },
              });
            });
          }

          const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
          if (fine) {
            q("[data-ag-tilt]").forEach((stage) => {
              const node = stage as HTMLElement;
              const rx = gsap.quickTo(node, "rotateX", { duration: 0.55, ease: "power3.out" });
              const ry = gsap.quickTo(node, "rotateY", { duration: 0.55, ease: "power3.out" });
              const onMove = (event: PointerEvent) => {
                const box = node.getBoundingClientRect();
                const px = (event.clientX - box.left) / box.width - 0.5;
                const py = (event.clientY - box.top) / box.height - 0.5;
                ry(px * 10);
                rx(py * -8);
              };
              const onLeave = () => { rx(0); ry(0); };
              node.addEventListener("pointermove", onMove);
              node.addEventListener("pointerleave", onLeave);
              cleanups.push(() => {
                node.removeEventListener("pointermove", onMove);
                node.removeEventListener("pointerleave", onLeave);
              });
            });
          }

          q("[data-ag-loop]").forEach((el) => {
            ScrollTrigger.create({ trigger: el, start: "top 85%", end: "bottom 10%", toggleClass: "is-in" });
          });

          return () => {
            cleanups.forEach((fn) => fn());
            splits.forEach((s) => s.revert());
          };
        });
        scheduleRefresh();
      });

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("is-ready")) {
        play();
        return;
      }
      window.addEventListener("ctrl:ready", play, { once: true });
      return () => window.removeEventListener("ctrl:ready", play);
    },
    { scope: root },
  );

  return (
    <div ref={root} data-motion-root className="ag-motion">
      {children}
    </div>
  );
}

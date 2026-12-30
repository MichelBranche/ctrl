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
 * Motion for the Agenda Easy page, same language as CTRL® Quotes and the home:
 * blurred word reveal, scroll titles, staggered cards. Initial states are set
 * here only, so everything stays visible without JS and with reduced motion.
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

          const words = q("[data-ag-words]").flatMap((el) => {
            const split = SplitText.create(el, { type: "words", wordsClass: "ag-word" });
            splits.push(split);
            return split.words;
          });

          const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
          intro
            .fromTo(words, { opacity: 0.001, filter: "blur(10px)" }, { opacity: 1, filter: "blur(0px)", duration: TEXT_SPRING.duration, stagger: 0.05, ease: springEase(TEXT_SPRING), clearProps: "filter" }, 0.25)
            .fromTo(q("[data-ag-fade]"), { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.55)
            .fromTo(q("[data-ag-hero-shot]"), { y: 64, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4 }, 0.3);

          q("[data-ag-title]").forEach((el) => {
            const split = SplitText.create(el, { type: "words", wordsClass: "ag-word" });
            splits.push(split);
            gsap.fromTo(split.words, { opacity: 0, y: 40, filter: "blur(10px)" }, {
              opacity: 1, y: 0, filter: "blur(0px)", duration: 1.1, stagger: 0.05, ease: "expo.out", clearProps: "filter",
              scrollTrigger: { trigger: el, start: "top 88%" },
            });
          });
          q("[data-ag-rise]").forEach((el) => {
            gsap.fromTo(el, { opacity: 0, y: 48 }, { opacity: 1, y: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%" } });
          });
          q("[data-ag-stagger]").forEach((group) => {
            gsap.fromTo(group.children, { opacity: 0, y: 36, scale: 0.98 }, {
              opacity: 1, y: 0, scale: 1, duration: 0.9, stagger: 0.08, ease: springEase(UI_SPRING), clearProps: "transform",
              scrollTrigger: { trigger: group, start: "top 88%" },
            });
          });
          q("[data-ag-loop]").forEach((el) => {
            ScrollTrigger.create({ trigger: el, start: "top 85%", end: "bottom 10%", toggleClass: "is-in" });
          });

          return () => splits.forEach((s) => s.revert());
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

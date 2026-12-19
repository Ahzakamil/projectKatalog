"use client";

import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TextPlugin } from "gsap/TextPlugin";

type HeroScene = (
  timeline: gsap.core.Timeline,
  word: HTMLElement,
  hold: number,
) => void;

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

export default function LandingAnimations() {
  useLayoutEffect(() => {
    if (window.matchMedia(reducedMotionQuery).matches) return;

    gsap.registerPlugin(ScrollTrigger, TextPlugin);
    const cleanup: (() => void)[] = [];

    const context = gsap.context(() => {
      const heroRotator = document.querySelector<HTMLElement>("#heroRotator");

      if (heroRotator) {
        const words = Array.from(
          heroRotator.querySelectorAll<HTMLElement>(".rw"),
        );
        const select = (element: ParentNode, selector: string) =>
          element.querySelectorAll<HTMLElement>(selector);
        const squash = { scaleX: 1.3, scaleY: 0.25 };

        gsap.defaults({ overwrite: "auto" });
        gsap.set(words, { transformOrigin: "0% 85%" });
        gsap.set(select(heroRotator, ".rw-text"), {
          transformOrigin: "50% 85%",
        });
        gsap.set(select(heroRotator, ".rw-bar"), { xPercent: -50 });
        gsap.set(select(heroRotator, ".rw-fill"), { yPercent: -50 });

        const scenes: Record<string, HeroScene> = {
          select(timeline, word, hold) {
            const text = word.querySelector<HTMLElement>(".rw-text")!;
            const highlight = word.querySelector<HTMLElement>(".rw-hl")!;
            const bar = word.querySelector<HTMLElement>(".rw-bar")!;
            const tag = word.querySelector<HTMLElement>(".rw-tag")!;
            const boldButton = word.querySelector<HTMLElement>(".rw-bar b")!;
            const swatchButton = word.querySelector<HTMLElement>(
              ".rw-bar > :last-child",
            )!;
            const dot = word.querySelector<HTMLElement>(".rw-swatch")!;
            const fill = word.querySelector<HTMLElement>(".rw-fill")!;
            const fillDot = word.querySelector<HTMLElement>(".rw-fill-dot")!;
            const ink = getComputedStyle(text).color;
            const blue = getComputedStyle(heroRotator)
              .getPropertyValue("--rw-blue")
              .trim();

            timeline
              .set(text, { color: ink, fontWeight: 500, scaleY: 1 }, 0)
              .set([dot, fillDot], { backgroundColor: ink }, 0)
              .set([boldButton, swatchButton], { backgroundColor: "transparent" }, 0)
              .set(tag, { x: 0, y: 0 }, 0)
              .fromTo(
                tag,
                { autoAlpha: 0, scale: 0.6 },
                {
                  autoAlpha: 1,
                  scale: 1,
                  duration: 0.3,
                  ease: "back.out(2.4)",
                },
                0.5,
              )
              .to(
                tag,
                { x: () => text.offsetWidth, duration: 0.85, ease: "power3.inOut" },
                0.62,
              )
              .fromTo(
                highlight,
                { autoAlpha: 1, scaleX: 0 },
                { scaleX: 1, duration: 0.85, ease: "power3.inOut" },
                0.62,
              )
              .fromTo(
                bar,
                { autoAlpha: 0, y: -4, scale: 0.9 },
                {
                  autoAlpha: 1,
                  y: 0,
                  scale: 1,
                  duration: 0.3,
                  ease: "back.out(1.7)",
                },
                1.6,
              )
              .to(swatchButton, { backgroundColor: "#444", duration: 0.12 }, 2.1)
              .fromTo(
                fill,
                { autoAlpha: 0, x: -6, scale: 0.92 },
                {
                  autoAlpha: 1,
                  x: 0,
                  scale: 1,
                  duration: 0.3,
                  ease: "back.out(1.7)",
                },
                2.15,
              )
              .to(text, { color: blue, duration: 0.6, ease: "power2.inOut" }, 2.3)
              .to(
                [dot, fillDot],
                { backgroundColor: blue, duration: 0.6, ease: "power2.inOut" },
                2.3,
              )
              .to(fill, { autoAlpha: 0, x: -6, duration: 0.25 }, 3)
              .to(swatchButton, { backgroundColor: "transparent", duration: 0.15 }, 3)
              .to(boldButton, { backgroundColor: "#444", duration: 0.12 }, 3.1)
              .to(
                text,
                {
                  scaleY: 1.06,
                  duration: 0.09,
                  yoyo: true,
                  repeat: 1,
                  ease: "power1.out",
                },
                3.1,
              )
              .set(text, { fontWeight: 700 }, 3.15)
              .to(
                [highlight, bar, tag],
                { autoAlpha: 0, duration: 0.3, ease: "power1.out" },
                hold - 0.45,
              );
          },
          circle(timeline, word, hold) {
            const text = word.querySelector<HTMLElement>(".rw-text")!;
            const path = word.querySelector<SVGPathElement>(".rw-ring path")!;
            const tag = word.querySelector<HTMLElement>(".rw-tag")!;
            const pen = { p: 0 };
            const placeTag = () => {
              const point = path.getPointAtLength(
                pen.p * path.getTotalLength(),
              );
              const fontSize = parseFloat(getComputedStyle(text).fontSize);
              const scaleX = (text.offsetWidth + 0.6 * fontSize) / 260;
              const scaleY = (text.offsetHeight + 0.44 * fontSize) / 100;
              gsap.set(tag, {
                x: -0.3 * fontSize + point.x * scaleX + 4,
                y:
                  -0.22 * fontSize +
                  point.y * scaleY +
                  7 -
                  (text.offsetHeight + 6),
              });
            };

            timeline
              .set(text, { skewX: 0, scaleX: 1 }, 0)
              .set(pen, { p: 0 }, 0)
              .set(path, { autoAlpha: 1, strokeDashoffset: 1, strokeWidth: 5 }, 0.4)
              .fromTo(
                tag,
                { autoAlpha: 0, scale: 0.6 },
                {
                  autoAlpha: 1,
                  scale: 1,
                  duration: 0.3,
                  ease: "back.out(2.4)",
                },
                0.3,
              )
              .to(path, { strokeDashoffset: 0, duration: 1.5, ease: "power1.inOut" }, 0.4)
              .to(
                pen,
                { p: 1, duration: 1.5, ease: "power1.inOut", onUpdate: placeTag },
                0.4,
              )
              .to(text, { skewX: -12, scaleX: 1.05, duration: 0.45, ease: "power3.out" }, 2)
              .to(path, { strokeWidth: 11, opacity: 0.35, duration: 0.4, ease: "power2.out" }, 2)
              .to([path, tag], { autoAlpha: 0, duration: 0.3 }, hold - 0.45);
          },
          cursors(timeline, word, hold) {
            const tags = select(word, ".rw-tag");
            timeline
              .set(tags, { y: 0 }, 0)
              .fromTo(
                tags,
                { autoAlpha: 0, scale: 0.6 },
                {
                  autoAlpha: 1,
                  scale: 1,
                  duration: 0.3,
                  ease: "back.out(2.4)",
                  stagger: 0.25,
                },
                0.4,
              )
              .to(
                tags,
                {
                  y: 3,
                  duration: 1,
                  ease: "sine.inOut",
                  yoyo: true,
                  repeat: 1,
                  stagger: 0.25,
                },
                0.4,
              )
              .to(tags, { autoAlpha: 0, duration: 0.25 }, hold - 0.45);
          },
        };

        const buildWord = (word: HTMLElement) => {
          const hold = (Number(word.dataset.hold) || 3000) / 1000;
          const timeline = gsap.timeline();

          timeline
            .fromTo(
              word,
              { ...squash, skewX: -14 },
              { scaleX: 1, scaleY: 1, skewX: 0, duration: 0.7, ease: "expo.out" },
              0,
            )
            .fromTo(
              word,
              { autoAlpha: 0 },
              { autoAlpha: 1, duration: 0.25, ease: "power1.out" },
              0,
            );
          scenes[word.dataset.scene ?? ""]?.(timeline, word, hold);
          timeline
            .to(
              word,
              { ...squash, skewX: 14, duration: 0.32, ease: "power3.in" },
              hold,
            )
            .to(
              word,
              { autoAlpha: 0, duration: 0.2, ease: "power1.in" },
              hold + 0.12,
            );

          return timeline;
        };

        const master = gsap.timeline({ repeat: -1 });
        words.forEach((word, index) =>
          master.add(buildWord(word), index ? "-=.12" : 0),
        );
        master.pause(0);
        gsap.set(words[0], { autoAlpha: 1 });

        const remeasure = () => master.invalidate();
        window.addEventListener("resize", remeasure);
        cleanup.push(() => window.removeEventListener("resize", remeasure));
        document.fonts?.ready.then(remeasure);

        const observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) master.play();
          else master.pause();
        });
        observer.observe(heroRotator);
        cleanup.push(() => observer.disconnect());
      }

      const headingSelector =
        ".about-platform-title, .features-main-title, .features-side-desc, .about-title, .services-title, .section-title";

      document.querySelectorAll<HTMLElement>(headingSelector).forEach((heading) => {
        gsap.from(heading, {
          y: 18,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 65%",
            once: true,
          },
        });
      });

      const fadeSelector =
        ".about-platform-grid, .service-card, .feature-card, .borrow-card, .event-col, .statement-grid, .card-text, .faq-container, .about-container";

      document.querySelectorAll<HTMLElement>(fadeSelector).forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 55,
          duration: 1.3,
          ease: "power1.out",
          scrollTrigger: {
            trigger: element,
            start: "top 66%",
            once: true,
          },
        });
      });
    });

    return () => {
      cleanup.forEach((dispose) => dispose());
      context.revert();
    };
  }, []);

  return null;
}

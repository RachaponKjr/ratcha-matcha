"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

export function CurtainHero({
  children,
  curtainContent,
}: {
  children: ReactNode;
  curtainContent: ReactNode;
}) {
  const hero = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const section = hero.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(section);

    media.add("(prefers-reduced-motion: no-preference)", () => {
      section.dataset.curtain = "active";

      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${section.clientHeight * 0.65}`,
            pin: true,
            pinSpacing: true,
            scrub: true,
          },
        })
        .to("[data-curtain-left]", { xPercent: -101 }, 0)
        .to("[data-curtain-right]", { xPercent: 101 }, 0);

      return () => {
        delete section.dataset.curtain;
      };
    });

    return () => media.revert();
  }, []);

  const panelStyle =
    "pointer-events-auto absolute inset-y-0 w-1/2 overflow-hidden bg-[#f7f5ec]";
  // Each panel clips a full-width copy so the artwork aligns at the seam.
  const artworkStyle = "absolute inset-y-0 w-[200%]";

  return (
    <section ref={hero} className="w-full">
      <div className="group/stage relative isolate h-dvh w-full overflow-clip bg-[#f7f5ec] text-[#455230]">
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 hidden group-has-[:focus-visible]/stage:invisible [[data-curtain=active]_&]:block"
        >
          <div data-curtain-left className={`${panelStyle} left-0`}>
            <div className={`${artworkStyle} left-0`}>{curtainContent}</div>
          </div>
          <div data-curtain-right className={`${panelStyle} right-0`}>
            <div className={`${artworkStyle} right-0`}>{curtainContent}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

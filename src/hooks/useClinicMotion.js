import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useClinicMotion(ref) {
  useLayoutEffect(() => {
    const page = ref.current;
    const root = document.documentElement;
    const header = page.querySelector(".site-header");
    const updateHeaderHeight = () => {
      root.style.setProperty("--header-offset", (header.offsetHeight + 8) + "px");
      ScrollTrigger.refresh();
    };
    const headerObserver = new ResizeObserver(updateHeaderHeight);
    headerObserver.observe(header);
    updateHeaderHeight();

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".hero-copy > *", {
        y: 18, opacity: 0, duration: 1.1, stagger: .08, ease: "power2.out",
      });
      gsap.from(".hero-photo", { clipPath: "inset(0 0 9% round 48%)", duration: 1.25, ease: "power2.out" });

      gsap.timeline({
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.4 },
        defaults: { ease: "none" },
      })
        .to(".hero-photo img", { scale: 1.08 }, 0)
        .to(".hero-sun", { rotation: 8, yPercent: -4 }, 0)
        .to(".hero-note", { yPercent: -12, rotation: -2 }, 0);

      page.querySelectorAll("[data-enter], main section h2").forEach(element => {
        gsap.from(element, {
          y: 22,
          opacity: 0,
          duration: .9,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 90%", once: true },
        });
      });

      page.querySelectorAll("[data-scroll-reveal]").forEach(element => {
        gsap.fromTo(element,
          { autoAlpha: 0, y: 36, scale: 0.96 },
          {
            autoAlpha: 1, y: 0, scale: 1, duration: 0.8, ease: "power2.out",
            scrollTrigger: {
              trigger: element,
              start: "top 88%",
              toggleActions: "play none none none",
              once: true,
            },
          },
        );
      });

      const galleryGrid = page.querySelector(".clinic-media-grid");
      if (galleryGrid) {
        gsap.fromTo(galleryGrid, { autoAlpha: 1 }, {
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: {
            trigger: galleryGrid,
            start: "bottom 82%",
            end: "bottom 18%",
            scrub: 0.8,
          },
        });
      }
    });

    return () => {
      media.revert();
      headerObserver.disconnect();
      root.style.removeProperty("--header-offset");
    };
  }, [ref]);
}

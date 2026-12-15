import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useMotion() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReduced,
    });

    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);

    // marquee: continuous linear scroll, independent of Lenis easing
    const marquee = document.querySelector("[data-marquee]");
    let marqueeTween;
    if (marquee && !prefersReduced) {
      marqueeTween = gsap.to(marquee, {
        xPercent: -50,
        repeat: -1,
        duration: 22,
        ease: "none",
      });
    }

    // cinematic hero: pin and scrub as the page scrolls past it, one orchestrated
    // entrance into the rest of the site rather than a static photo
    const hero = document.querySelector(".hero");
    const heroBg = document.querySelector(".hero-bg");
    const heroScrim = document.querySelector(".hero-scrim");
    const heroContent = document.querySelector(".hero-content");
    let heroTrigger;
    if (hero && !prefersReduced && window.innerWidth > 760) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "+=70%",
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
        },
      });
      tl.to(heroBg, { scale: 1.22, ease: "none" }, 0)
        .to(heroContent, { y: -60, opacity: 0, ease: "none" }, 0)
        .fromTo(heroScrim, { opacity: 0.4 }, { opacity: 1, ease: "none" }, 0);
      heroTrigger = tl.scrollTrigger;
    }

    // scroll reveals: one trigger per element, fade + translate up, once
    const els = gsap.utils.toArray(".reveal");
    els.forEach((el) => {
      if (prefersReduced) {
        gsap.set(el, { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        el,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
        }
      );
    });

    return () => {
      marqueeTween?.kill();
      ScrollTrigger.getAll().forEach((t) => t.kill());
      lenis.destroy();
    };
  }, []);
}

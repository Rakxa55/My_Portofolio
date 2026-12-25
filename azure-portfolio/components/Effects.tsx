"use client";

import { useEffect } from "react";

export function useScrollReveal() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const root = document.documentElement;
    root.setAttribute("data-js", "true");

    const reveals = Array.from(document.querySelectorAll(".reveal"));

    if (reducedMotion) {
      reveals.forEach((el) => {
        el.setAttribute("data-reveal", "visible");
      });
      return () => {
        root.removeAttribute("data-js");
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
    );

    const markInView = (el: Element) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 1.15) {
        el.setAttribute("data-reveal", "visible");
        observer.unobserve(el);
        return true;
      }
      return false;
    };

    reveals.forEach((el) => {
      if (!markInView(el)) {
        observer.observe(el);
      }
    });

    const handleScrollReveal = () => {
      reveals.forEach((el) => {
        if (el.getAttribute("data-reveal") !== "visible") {
          markInView(el);
        }
      });
    };

    window.addEventListener("scroll", handleScrollReveal, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScrollReveal);
      observer.disconnect();
      root.removeAttribute("data-js");
    };
  }, []);
}

export function useMouseGlow() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia("(pointer: fine)").matches;

    if (reducedMotion || !finePointer) return;

    const mouseGlow = document.getElementById("mouseGlow");
    if (!mouseGlow) return;

    const handlePointerMove = (event: PointerEvent) => {
      mouseGlow.style.opacity = "1";
      mouseGlow.style.left = `${event.clientX}px`;
      mouseGlow.style.top = `${event.clientY}px`;
    };

    const handleMouseLeave = () => {
      mouseGlow.style.opacity = "0";
    };

    document.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener(
        "mouseleave",
        handleMouseLeave
      );
    };
  }, []);
}

export function useCardGlow() {
  useEffect(() => {
    const handlers: Array<{ el: HTMLElement; fn: (e: PointerEvent) => void }> =
      [];

    document.querySelectorAll<HTMLElement>(".surface-card").forEach((el) => {
      const fn = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--x", `${event.clientX - rect.left}px`);
        el.style.setProperty("--y", `${event.clientY - rect.top}px`);
      };
      el.addEventListener("pointermove", fn, { passive: true });
      handlers.push({ el, fn });
    });

    return () => {
      handlers.forEach(({ el, fn }) => {
        el.removeEventListener("pointermove", fn);
      });
    };
  }, []);
}

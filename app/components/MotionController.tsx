"use client";

import { useEffect, useState } from "react";

const REVEAL_SELECTOR = "[data-reveal]";
const TILT_SELECTOR = "[data-tilt]";

export function MotionController() {
  const [showCursor, setShowCursor] = useState(false);

  useEffect(() => {
    const root = document.querySelector<HTMLElement>(".portfolio-root");
    if (!root) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const supportsIntersectionObserver =
      typeof window.IntersectionObserver === "function";
    const isTouchDevice = coarsePointer.matches || navigator.maxTouchPoints > 0;

    let frame = 0;
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let pendingTilt: HTMLElement | null = null;
    let activeTilt: HTMLElement | null = null;
    let observer: IntersectionObserver | null = null;
    const tiltedElements = new Set<HTMLElement>();

    const resetTilt = (element: HTMLElement) => {
      element.style.removeProperty("--tilt-x");
      element.style.removeProperty("--tilt-y");
      tiltedElements.delete(element);
    };

    const resetAllTilts = () => {
      tiltedElements.forEach(resetTilt);
      root.querySelectorAll<HTMLElement>(TILT_SELECTOR).forEach(resetTilt);
      tiltedElements.clear();
      activeTilt = null;
      pendingTilt = null;
    };

    const updateFrame = () => {
      frame = 0;
      const scrollRange = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      const scrollProgress = Math.min(
        Math.max(window.scrollY / scrollRange, 0),
        1,
      );

      root.style.setProperty("--scroll-progress", scrollProgress.toFixed(4));
      root.style.setProperty("--pointer-x", `${pointerX}px`);
      root.style.setProperty("--pointer-y", `${pointerY}px`);

      if (activeTilt !== pendingTilt) {
        if (activeTilt) resetTilt(activeTilt);
        activeTilt = pendingTilt;
      }

      if (activeTilt) {
        const bounds = activeTilt.getBoundingClientRect();
        const horizontal =
          (pointerX - bounds.left) / Math.max(bounds.width, 1) - 0.5;
        const vertical =
          (pointerY - bounds.top) / Math.max(bounds.height, 1) - 0.5;
        activeTilt.style.setProperty(
          "--tilt-x",
          `${(horizontal * 5).toFixed(2)}deg`,
        );
        activeTilt.style.setProperty(
          "--tilt-y",
          `${(vertical * -5).toFixed(2)}deg`,
        );
        tiltedElements.add(activeTilt);
      }
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(updateFrame);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      pendingTilt = event.target instanceof Element
        ? event.target.closest<HTMLElement>(TILT_SELECTOR)
        : null;
      schedule();
    };

    const handlePointerLeave = () => {
      pendingTilt = null;
      schedule();
    };

    const observeReveal = (element: HTMLElement) => {
      if (reducedMotion.matches || !supportsIntersectionObserver) {
        element.classList.add("is-visible");
        return;
      }

      if (!observer) {
        element.classList.add("is-visible");
        return;
      }

      if (!element.classList.contains("is-visible")) observer.observe(element);
    };

    const visitRevealNodes = (
      node: Node,
      visit: (element: HTMLElement) => void,
    ) => {
      if (!(node instanceof HTMLElement)) return;
      if (node.matches(REVEAL_SELECTOR)) visit(node);
      node.querySelectorAll<HTMLElement>(REVEAL_SELECTOR).forEach(visit);
    };

    const showAllReveals = () => {
      root
        .querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
        .forEach((element) => element.classList.add("is-visible"));
    };

    const deactivateMotion = (updateCursor = true) => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.removeEventListener("pointermove", handlePointerMove);
      root.removeEventListener("pointerleave", handlePointerLeave);
      observer?.disconnect();
      observer = null;
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      resetAllTilts();
      root.classList.remove("motion-ready", "has-custom-cursor");
      root.style.removeProperty("--scroll-progress");
      root.style.removeProperty("--pointer-x");
      root.style.removeProperty("--pointer-y");
      if (updateCursor) setShowCursor(false);
    };

    const activateMotion = () => {
      deactivateMotion();

      if (reducedMotion.matches) {
        showAllReveals();
        return;
      }

      if (supportsIntersectionObserver) {
        observer = new window.IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-visible");
              observer?.unobserve(entry.target);
            });
          },
          { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
        );
        root.classList.add("motion-ready");
      } else {
        showAllReveals();
      }

      root
        .querySelectorAll<HTMLElement>(REVEAL_SELECTOR)
        .forEach(observeReveal);

      const canUseCursor = finePointer.matches && !isTouchDevice;
      root.classList.toggle("has-custom-cursor", canUseCursor);
      setShowCursor(canUseCursor);

      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule, { passive: true });
      if (canUseCursor) {
        root.addEventListener("pointermove", handlePointerMove, { passive: true });
        root.addEventListener("pointerleave", handlePointerLeave);
      }
      schedule();
    };

    const handleReducedMotionChange = () => {
      if (reducedMotion.matches) {
        deactivateMotion();
        showAllReveals();
        return;
      }

      activateMotion();
    };

    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) =>
          visitRevealNodes(node, observeReveal),
        );
        record.removedNodes.forEach((node) => {
          visitRevealNodes(node, (element) => observer?.unobserve(element));
        });
      });
    });
    mutationObserver.observe(root, { childList: true, subtree: true });

    reducedMotion.addEventListener("change", handleReducedMotionChange);
    activateMotion();

    return () => {
      reducedMotion.removeEventListener("change", handleReducedMotionChange);
      mutationObserver.disconnect();
      deactivateMotion(false);
    };
  }, []);

  return showCursor ? <div className="cursor" aria-hidden="true" /> : null;
}

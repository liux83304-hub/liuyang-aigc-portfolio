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
    const isTouchDevice = coarsePointer.matches || navigator.maxTouchPoints > 0;
    const canUseCursor = finePointer.matches && !isTouchDevice && !reducedMotion.matches;
    const revealElements = Array.from(
      root.querySelectorAll<HTMLElement>(REVEAL_SELECTOR),
    );

    root.classList.toggle("has-custom-cursor", canUseCursor);
    // The cursor is progressively enhanced after browser capabilities are known.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShowCursor(canUseCursor);

    if (reducedMotion.matches) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    root.classList.add("motion-ready");

    let frame = 0;
    let pointerX = window.innerWidth / 2;
    let pointerY = window.innerHeight / 2;
    let pendingTilt: HTMLElement | null = null;
    let activeTilt: HTMLElement | null = null;
    const tiltedElements = new Set<HTMLElement>();

    const resetTilt = (element: HTMLElement) => {
      element.style.removeProperty("--tilt-x");
      element.style.removeProperty("--tilt-y");
      tiltedElements.delete(element);
    };

    const updateFrame = () => {
      frame = 0;
      const scrollRange = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1,
      );
      const scrollProgress = Math.min(Math.max(window.scrollY / scrollRange, 0), 1);

      root.style.setProperty("--scroll-progress", scrollProgress.toFixed(4));
      root.style.setProperty("--pointer-x", `${pointerX}px`);
      root.style.setProperty("--pointer-y", `${pointerY}px`);

      if (activeTilt !== pendingTilt) {
        if (activeTilt) resetTilt(activeTilt);
        activeTilt = pendingTilt;
      }

      if (activeTilt) {
        const bounds = activeTilt.getBoundingClientRect();
        const horizontal = (pointerX - bounds.left) / Math.max(bounds.width, 1) - 0.5;
        const vertical = (pointerY - bounds.top) / Math.max(bounds.height, 1) - 0.5;
        activeTilt.style.setProperty("--tilt-x", `${(horizontal * 5).toFixed(2)}deg`);
        activeTilt.style.setProperty("--tilt-y", `${(vertical * -5).toFixed(2)}deg`);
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

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
    );

    const observeReveal = (element: HTMLElement) => {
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

    revealElements.forEach(observeReveal);

    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => {
        record.addedNodes.forEach((node) => visitRevealNodes(node, observeReveal));
        record.removedNodes.forEach((node) => {
          visitRevealNodes(node, (element) => observer.unobserve(element));
        });
      });
    });
    mutationObserver.observe(root, { childList: true, subtree: true });

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    if (canUseCursor) {
      root.addEventListener("pointermove", handlePointerMove, { passive: true });
      root.addEventListener("pointerleave", handlePointerLeave);
    }
    schedule();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.removeEventListener("pointermove", handlePointerMove);
      root.removeEventListener("pointerleave", handlePointerLeave);
      observer.disconnect();
      mutationObserver.disconnect();
      if (frame) cancelAnimationFrame(frame);
      tiltedElements.forEach((element) => {
        element.style.removeProperty("--tilt-x");
        element.style.removeProperty("--tilt-y");
      });
      tiltedElements.clear();
      activeTilt = null;
      pendingTilt = null;
      root.classList.remove("motion-ready", "has-custom-cursor");
      root.style.removeProperty("--scroll-progress");
      root.style.removeProperty("--pointer-x");
      root.style.removeProperty("--pointer-y");
    };
  }, []);

  return showCursor ? <div className="cursor" aria-hidden="true" /> : null;
}

"use client";

import { useEffect, useRef, useState } from "react";

interface UseInViewOptions {
  /** Root margin — shorthand CSS string, e.g. "0px 0px -80px 0px" */
  rootMargin?: string;
  /** 0–1 percentage of element visible before triggering */
  threshold?: number;
  /** If true, re-triggers every time the element enters the viewport */
  repeat?: boolean;
}

/**
 * Returns a [ref, isInView] tuple.
 * Attach `ref` to the element you want to observe.
 * `isInView` flips to `true` once (or repeatedly if `repeat: true`)
 * when the element enters the viewport.
 */
export function useInView<T extends Element = HTMLDivElement>({
  rootMargin = "0px 0px -60px 0px",
  threshold = 0.12,
  repeat = false,
}: UseInViewOptions = {}) {
  const ref = useRef<T>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (!repeat) observer.unobserve(el);
        } else if (repeat) {
          setIsInView(false);
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold, repeat]);

  return [ref, isInView] as const;
}

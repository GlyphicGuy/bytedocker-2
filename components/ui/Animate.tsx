"use client";

import React, { CSSProperties, ReactNode } from "react";
import { useInView } from "@/hooks/useInView";

export type AnimateDirection = "up" | "down" | "left" | "right" | "none";

interface AnimateProps {
  /** Child elements to animate */
  children: ReactNode;
  /** Direction the element flies in from. Default: "up" */
  direction?: AnimateDirection;
  /** Delay before the animation starts, in ms. Default: 0 */
  delay?: number;
  /** Duration of the animation, in ms. Default: 600 */
  duration?: number;
  /** Extra CSS class names to pass to the wrapper div */
  className?: string;
  /** How far the element translates before entering, in px. Default: 28 */
  distance?: number;
  /** Easing function. Default: cubic-bezier(0.22, 1, 0.36, 1) — snappy ease-out */
  easing?: string;
  /** Root margin for IntersectionObserver. Negative bottom = triggers a bit before in view */
  rootMargin?: string;
  /** Threshold for IntersectionObserver */
  threshold?: number;
  /** HTML element tag to render. Default: "div" */
  as?: React.ElementType;
}

const directionMap: Record<AnimateDirection, string> = {
  up: "translateY(VALpx)",
  down: "translateY(-VALpx)",
  left: "translateX(VALpx)",
  right: "translateX(-VALpx)",
  none: "translate(0, 0)",
};

/**
 * `<Animate>` — wrap any element to give it a smooth scroll-triggered fly-in.
 *
 * @example
 * // Fade + slide up on scroll
 * <Animate direction="up" delay={100}>
 *   <h2>Hello</h2>
 * </Animate>
 *
 * // Slide in from left with longer duration
 * <Animate direction="left" duration={800} distance={48}>
 *   <Card />
 * </Animate>
 *
 * // Stagger children by passing different delays
 * {items.map((item, i) => (
 *   <Animate key={item.id} delay={i * 80}>
 *     <Item {...item} />
 *   </Animate>
 * ))}
 */
export default function Animate({
  children,
  direction = "up",
  delay = 0,
  duration = 600,
  className = "",
  distance = 28,
  easing = "cubic-bezier(0.22, 1, 0.36, 1)",
  rootMargin = "0px 0px -60px 0px",
  threshold = 0.1,
  as: Tag = "div",
}: AnimateProps) {
  const [ref, isInView] = useInView({ rootMargin, threshold });

  const translateBefore = directionMap[direction].replace("VAL", String(distance));

  const hiddenStyle: CSSProperties = {
    opacity: 0,
    transform: translateBefore,
    transition: `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`,
    willChange: "opacity, transform",
  };

  const visibleStyle: CSSProperties = {
    opacity: 1,
    transform: "translate(0, 0)",
    transition: `opacity ${duration}ms ${easing} ${delay}ms, transform ${duration}ms ${easing} ${delay}ms`,
    willChange: "opacity, transform",
  };

  // We need to cast `ref` since `as` can be any HTML element
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const AnyTag = Tag as any;

  return (
    <AnyTag
      ref={ref}
      className={className}
      style={isInView ? visibleStyle : hiddenStyle}
    >
      {children}
    </AnyTag>
  );
}

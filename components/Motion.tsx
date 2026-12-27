"use client";
import { animate, motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || reduce || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        animate(
          el,
          { y: [20, 0], opacity: [0.45, 1] },
          { duration: 0.51, ease: "easeOut" },
        );
        observer.disconnect();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [reduce]);
  return (
    <div className={className} ref={ref}>
      {children}
    </div>
  );
}

export function Magnetic({
  children,
  tilt = false,
}: {
  children: ReactNode;
  tilt?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={tilt ? "tilt" : "magnetic"}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width - 0.5,
          y = (e.clientY - box.top) / box.height - 0.5;
        e.currentTarget.style.transform = tilt
          ? "perspective(900px) rotateX(" +
            -y * 7 +
            "deg) rotateY(" +
            x * 7 +
            "deg) translateY(-4px)"
          : "translate(" + x * 10 + "px," + y * 8 + "px)";
      }}
      onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
    >
      {children}
    </motion.div>
  );
}

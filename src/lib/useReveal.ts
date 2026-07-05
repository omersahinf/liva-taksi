"use client";

import { useEffect } from "react";

export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "-60px 0px -60px 0px", threshold: 0.05 }
    );

    const scan = () => {
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
    };
    scan();
    const t = setInterval(scan, 600);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, []);
}

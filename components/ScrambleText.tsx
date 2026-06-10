"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";

const CHARS = "!<>-_\\/[]{}=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ";

interface Props {
  text: string;
  className?: string;
  delay?: number;
  speed?: number;
}

// Uses setInterval at ~25 fps — no GSAP ticker needed.
export default function ScrambleText({ text, className = "", delay = 0, speed = 1 }: Props) {
  const ref    = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-5%" });
  const done   = useRef(false);

  useEffect(() => {
    if (!inView || done.current || !ref.current) return;
    done.current = true;

    const el = ref.current;
    const chars = text.split("");
    const TOTAL = Math.ceil(chars.length * 2 / speed);
    let frame = 0;

    const timer = setTimeout(() => {
      const id = setInterval(() => {
        const reveal = Math.floor((frame / TOTAL) * chars.length);
        el.textContent = chars
          .map((ch, i) => {
            if (ch === " ") return " ";
            if (i < reveal)  return ch;
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("");

        if (++frame > TOTAL) {
          el.textContent = text;
          clearInterval(id);
        }
      }, 40); // 25 fps is plenty for a text scramble
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [inView, text, delay, speed]);

  return <span ref={ref} className={className}>{text}</span>;
}

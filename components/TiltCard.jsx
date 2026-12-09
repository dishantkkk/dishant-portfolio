"use client";
import { useRef } from "react";
export default function TiltCard({ children, className = "", as: Tag = "div", ...rest }) {
  const ref = useRef(null);
  const move = (e) => {
    if (!matchMedia("(hover:hover)").matches) return;
    const el = ref.current, r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", x * 100 + "%"); el.style.setProperty("--my", y * 100 + "%");
    el.style.transform = `perspective(900px) rotateY(${(x - 0.5) * 7}deg) rotateX(${(0.5 - y) * 7}deg) translateY(-4px)`;
  };
  return <Tag ref={ref} onMouseMove={move} onMouseLeave={() => (ref.current.style.transform = "")} className={`glow-card transition-[transform,border-color] duration-150 hover:border-accent ${className}`} {...rest}>{children}</Tag>;
}

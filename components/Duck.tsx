"use client";
import Image from "next/image";
import { useEffect } from "react";
import type { Pose } from "@/content/microcopy";

const src = (p: Pose) => `/debug-singh/${p}.webp`;
const alts: Record<Pose, string> = {
  pointing: "Debug Singh, a yellow rubber duck in a green detective hat, pointing",
  sleeping: "Debug Singh asleep on a server",
  shocked: "Debug Singh in shock",
  laughing: "Debug Singh laughing",
};

/** Fetch the other poses once the page has settled, so he never blinks out while changing. */
export function usePoses() {
  useEffect(() => {
    const id = setTimeout(() => (Object.keys(alts) as Pose[]).forEach((p) => { new window.Image().src = src(p); }), 1500);
    return () => clearTimeout(id);
  }, []);
}

export default function Duck({ pose, size, className = "", priority = false }: { pose: Pose; size: number; className?: string; priority?: boolean }) {
  return <Image key={pose} src={src(pose)} alt={alts[pose]} width={size} height={size} unoptimized priority={priority} draggable={false} className={`duck duck-in select-none ${className}`} />;
}

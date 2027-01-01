"use client";
import { useState } from "react";
import { interrogation } from "@/content/microcopy";
import Duck from "./Duck";

export default function Interrogation() {
  const [i, setI] = useState(0), q = interrogation[i];
  return (
    <div className="flex flex-col-reverse items-end gap-2 sm:flex-row sm:items-end sm:gap-6">
      <div className="bubble w-full min-w-0 sm:mb-14 sm:flex-1 max-sm:after:hidden">
        <p role="status" className="display min-h-[5.5rem] text-balance text-2xl font-bold leading-tight sm:text-[1.7rem]">{q.line}</p>
        <button onClick={() => setI((i + 1) % interrogation.length)} className="btn btn-p mt-4">{q.next}</button>
      </div>
      <Duck pose={q.pose} size={260} className="w-40 shrink-0 sm:w-[240px]" />
    </div>
  );
}

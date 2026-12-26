"use client";
import { useState } from "react";
import { skills } from "@/content/skills";
export default function SkillsTable() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <dl className="mt-10 border-t border-line">
      {skills.map((g) => {
        const said = g.items.find((s) => s.name === open)?.remark;
        return (
          <div key={g.group} className="grid gap-x-8 gap-y-1 border-b border-line py-4 sm:grid-cols-[14rem_1fr]">
            <dt className="text-muted">{g.group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-5 gap-y-1 font-semibold">
                {g.items.map((s) => <li key={s.name}>{s.remark ? <button aria-expanded={open === s.name} onClick={() => setOpen(open === s.name ? null : s.name)} className="min-h-[24px] underline decoration-signal decoration-dotted decoration-2 underline-offset-[5px] hover:text-signal">{s.name}</button> : s.name}</li>)}
              </ul>
              <p role="status" className={said ? "mt-1.5 text-sm text-signal" : ""}>{said}</p>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

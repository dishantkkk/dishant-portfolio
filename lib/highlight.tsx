import { Fragment } from "react";
// Just enough colour for config and shell snippets: comments, strings and keys.
const RE = /(#[^\n]*|\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|^(\s*(?:- )?[\w.-]+)(?=:(?:\s|$))/gm;
export function highlight(code: string) {
  const out: React.ReactNode[] = []; let last = 0;
  for (const m of code.matchAll(RE)) {
    out.push(<Fragment key={`t${last}`}>{code.slice(last, m.index)}</Fragment>);
    out.push(<span key={m.index} className={m[1] ? "tok-com" : m[2] ? "tok-str" : "tok-key"}>{m[0]}</span>);
    last = m.index + m[0].length;
  }
  out.push(<Fragment key="end">{code.slice(last)}</Fragment>);
  return out;
}

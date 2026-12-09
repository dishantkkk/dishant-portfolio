"use client";
import { Download } from "./Icons";
export default function PrintButton() {
  return <button onClick={() => window.print()} className="btn btn-p no-print"><Download /> Save as PDF</button>;
}

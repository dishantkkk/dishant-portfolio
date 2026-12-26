// Regenerates public/Dishant-Kushwaha-Resume.pdf from the /resume page.
// Usage: npm run build && npm run start (in another terminal), then npm run resume.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
const chrome = [process.env.CHROME_PATH, "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/usr/bin/google-chrome", "/usr/bin/chromium"].find((p) => p && existsSync(p));
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH.");
const url = process.argv[2] || "http://localhost:3000/resume";
execFileSync(chrome, ["--headless=new", "--no-sandbox", "--no-first-run", "--disable-background-networking", "--disable-component-update", `--user-data-dir=${mkdtempSync(join(tmpdir(), "resume-"))}`, "--no-pdf-header-footer", "--print-to-pdf=public/Dishant-Kushwaha-Resume.pdf", url], { stdio: "inherit", timeout: 60_000 });

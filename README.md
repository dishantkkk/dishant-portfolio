# dishantkkk.vercel.app

My portfolio. Next.js 16, TypeScript and Tailwind CSS, with no animation or UI libraries.

## Run it

    npm install
    npm run dev

`npm test` checks the simulations and the terminal, `npm run typecheck` and `npm run lint` check the code.

## Edit content

| To change | Edit |
|---|---|
| Name, links, education, certifications | `content/site.ts` |
| Jobs and promotions (also draws the career chart) | `content/experience.ts` |
| Projects and case studies | `content/projects.ts` |
| Skills and their remarks | `content/skills.ts` |
| Jokes and Easter eggs | `content/microcopy.ts` |
| What Debug Singh says | `duckOnTrace` and `interrogation` in `content/microcopy.ts` |
| Debug Singh's poses | `public/debug-singh` (440 px WebP) |
| Terminal commands | `lib/terminal.ts` |
| Articles | add a `.md` file to `content/posts` |

YouTube videos update by themselves: the site reads the newest three full-length videos every hour, and falls back to `content/videos.ts` if YouTube doesn't answer.

## Resume PDF

The `/resume` page and the PDF come from the same content. After editing, run `npm run build && npm start`, then `npm run resume` in another terminal.

## Contact form

Works through FormSubmit, which emails a one-time confirmation link on first use. To use Resend instead, set `RESEND_API_KEY` (and optionally `CONTACT_TO_EMAIL`) in Vercel.

## Deploy

Every push to `master` goes live. Other branches get a preview link.

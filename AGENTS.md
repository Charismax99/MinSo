# Min-So — Codex instructions

## Project
- Static, one-page bilingual site: `index.html`, `style.css`, `script.js`, and `assets/`. Use the existing HTML/CSS/vanilla JavaScript; add no framework or dependency.
- The site presents Min-So handmade bags, pouches, coasters, punch-needle pieces, and related work. Do not invent product, price, availability, shipping, or business details.
- Preserve the warm cream, blush, and brown brand style, current product photos, social/contact links, and footer credit. Do not redesign unrelated areas.
- The dark-mode discussion was only a proposal. Do not implement it unless requested.

## Work style
- Follow the user's requested scope. Inspect only relevant files; avoid whole-site audits, repeated scans, optional improvements, and rechecking steps that already passed.
- Keep changes small. Preserve mobile layout and existing behavior.
- English and Arabic use the same page. `script.js` switches translated text and image alt text, and updates `lang`, `dir`, and the page title. Keep both translation dictionaries aligned. Do not add language routes or persistence unless requested.
- Maintain accessible labels, keyboard focus, RTL behavior, and existing reduced-motion support where relevant.

## Preview and verification
- Review the actual result of the changed component carefully. Fix any clear issue noticed during verification, including incorrect RTL/LTR order, alignment, spacing, or broken interaction, before reporting completion. Check both Arabic and English when a change affects both. This does not require a site-wide audit or unrelated redesign.
- Do not start a server or open/reload the browser for every task. Text-only or source-verifiable changes need no visual preview.
- For a visual change, preview only when the result cannot be judged from the change itself or the user asks. Do it once after edits, inspect only the affected component at the relevant viewport/language, and stop if it looks correct. Check another language or viewport only when the change affects it. Do not repeat screenshots or site-wide checks without a specific issue.
- If preview is needed, serve over HTTP on an unused port bound to `127.0.0.1` (for example `python -m http.server 8766 --bind 127.0.0.1`). Never use `file://`. Reuse a working server/tab; verify it serves Min-So before claiming visual review. If access is blocked, request approval for that exact loopback port only.
- Run only the smallest relevant check. Do not add a test suite for a focused change.

## Git
- Never commit, push, deploy, or switch branches unless explicitly asked.
- When asked, review status/diff and stage only task files; never use `git add .`. Preserve unrelated changes.
- After a successful push, do not make repeated remote network checks just to reconfirm it. Report any separate DNS/network failure clearly.
- Do not modify or commit credentials or private configuration.

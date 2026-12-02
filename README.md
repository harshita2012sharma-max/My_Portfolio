# Harshita Sharma — Portfolio

Personal portfolio of Harshita Sharma, AI/ML Engineer (LLM apps, RAG, AI automation).

**Live:** https://harshita-sharma-ai.vercel.app

## Stack
Plain HTML + CSS + vanilla JS, no build step. Animations with GSAP + ScrollTrigger, smooth scroll with Lenis.

## Edit content
| What | Where |
|---|---|
| Page text, sections, journey (jobs) | `index.html` |
| AI/ML project cards, client news sites, automation cards | `assets/js/projects-data.js` (`FEATURED_PROJECTS`, `CLIENT_SITES`, `AUTOMATIONS`) |
| Project images | `assets/img/projects/*.webp` (set with each project's `img` field) |
| Client site live link | set `url` in `CLIENT_SITES` to show a "Visit live site" button |
| Hero photo | `assets/img/hero-cutout.png` (background removed, best) or `assets/img/hero.jpg` |
| Resume content | `assets/resume/resume.html` |
| Repo grid | loads live from the GitHub API; offline fallback in `data/github-cache.json` |

## Rebuild the resume PDFs (Windows, Edge)
```powershell
$edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
$src  = "file:///" + ((Resolve-Path assets\resume\resume.html).Path -replace '\\','/')
& $edge --headless=new --no-pdf-header-footer --virtual-time-budget=5000 --print-to-pdf="$PWD\assets\resume\Harshita_Sharma_AIML_Resume.pdf" "$src`?theme=dark"
& $edge --headless=new --no-pdf-header-footer --print-to-pdf="$PWD\assets\resume\Harshita_Sharma_AIML_Resume_Print.pdf" "$src"
```
`Harshita_Sharma_AIML_Resume.pdf` is the dark version that matches the site; `_Print.pdf` is the light, print-friendly one.

## Run locally
```
python -m http.server 5500
```
Then open http://localhost:5500

## Deploy
Push to `main` on `harshita2012sharma-max/My_Portfolio`; Vercel deploys it automatically. Run `python scripts/update_github.py` first to refresh the contribution and language snapshot.

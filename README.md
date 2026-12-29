# Yash Patel — Portfolio

Personal portfolio website for **Yash Patel**, IT Support & Networking candidate based in Windsor, Ontario.

- Computer Systems Technician – Networking diploma, St. Clair College (2025)
- CCNA (2025)
- Targeting entry-level IT Support / Service Desk Tier 1 / Network Technician / NOC Tier 1 roles

A static site with no build step and no external dependencies (no CDNs, no web fonts) — plain HTML, CSS, and vanilla JavaScript. Ready to deploy on GitHub Pages as-is.

## Run locally

From this folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000> in your browser. Stop the server with `Ctrl+C`.

Any static file server works just as well, e.g. `npx serve .` — or simply open `index.html` directly in a browser.

## Deploy to GitHub Pages

1. Create a new **public** repository on GitHub (for example, `portfolio`).
2. Push this folder's contents to the repository's `main` branch:

   ```bash
   git init
   git add .
   git commit -m "Add portfolio site"
   git branch -M main
   git remote add origin https://github.com/yash-patel-it/portfolio.git
   git push -u origin main
   ```

3. On GitHub, open the repository → **Settings** → **Pages**.
4. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose branch `main` and folder `/ (root)`, then **Save**.
5. Wait a minute or two. The site will be live at:

   ```
   https://yash-patel-it.github.io/portfolio/
   ```

   (Replace `portfolio` with whatever you named the repository.)

> Tip: if you name the repository exactly `yash-patel-it.github.io`, the site is served from the root URL `https://yash-patel-it.github.io/` instead.

## Project structure

```
portfolio/
├── index.html              # Single-page site (all sections)
├── assets/
│   ├── css/
│   │   └── style.css       # Dark theme, responsive layout, animations
│   └── js/
│       └── main.js         # Mobile menu, scroll reveal, active nav
├── PROFILE-README.md       # Suggested GitHub profile README (not part of the site)
├── README.md
├── LICENSE
└── .gitignore
```

## Sections

Hero · About · Skills · Projects · Experience & Education · Certifications · Contact

Featured projects link to their GitHub repositories:

- [NetOps Lab](https://github.com/yash-patel-it/netops-lab)
- [Help Desk Ticketing System](https://github.com/yash-patel-it/helpdesk-ticketing)
- [Network Monitoring Dashboard](https://github.com/yash-patel-it/network-monitor)

## Customization

- **Content:** edit the text directly in `index.html` — each section is clearly commented (`<!-- Hero -->`, `<!-- Skills -->`, …).
- **Colors:** change the CSS variables at the top of `assets/css/style.css` (`--bg`, `--accent`, `--surface`, …) to re-theme the whole site.
- **Projects:** duplicate a `<article class="project-card">` block in the Projects section and update the title, description, tags, and link.
- **Contact:** the email address appears in the Contact section and footer of `index.html` — update both if it changes.

## Accessibility & performance notes

- Semantic HTML with labelled sections, a skip link, visible focus states, and ARIA attributes on the mobile menu.
- Animations respect `prefers-reduced-motion`.
- System font stack and zero external requests, so the page loads fast anywhere.

## License

MIT — see [LICENSE](LICENSE).

## Contact

- Email: [yashh.patell03@gmail.com](mailto:yashh.patell03@gmail.com)
- GitHub: [github.com/yash-patel-it](https://github.com/yash-patel-it)

## Live demo links (Vercel)

Static site, Vercel-ready (`vercel.json`: clean URLs, no build step).
Project-card "Live demo" links are configured in ONE place:
`DEMO_URLS` at the top of `assets/js/main.js`. Fill in each project's
Vercel URL after deploying it; empty values hide the link and cards
fall back to GitHub only.

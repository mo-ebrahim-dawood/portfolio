# Mohamed Ebrahim Dawood — Portfolio

A static personal portfolio for Python backend development and AI engineering.
Plain HTML, CSS and JavaScript, with no framework and no build step. It deploys to Vercel as-is.

## Structure

```
index.html          Page layout, hero, about text, contact, SEO metadata
css/styles.css      All styling. Theme colors are tokens at the top of the file
js/content.js       ← ALL CONTENT LIVES HERE (skills, projects, roadmap, learning, courses)
js/main.js          Renders content.js, plus theme, menu, case-study dialog, GitHub dates
js/brand-icons.js   Technology logos (simple-icons, CC0)
js/glyphs.js        Line icons for concepts without a logo (REST APIs, transactions…)
assets/             Portrait (webp + jpg) and favicon
vercel.json         Cache and security headers
```

## Updating content

Almost every change is an edit to `js/content.js`:

- **Add a skill**: add `{ name: "Docker", icon: "docker" }` to a group in `skills`.
- **Move something from "Currently Exploring" to skills** once you've used it in a project: cut it from `exploring` and paste it into a `skills` group.
- **Add a project**: copy one object in `projects` and edit it. `repo` is the GitHub repository name. `diagram` describes the architecture boxes (positions use a 560-wide canvas) and the arrows between them.
- **Roadmap**: set `status` to `done`, `current`, `next` or `goal`.

Icons: `icon` can be any key in `js/brand-icons.js` or `js/glyphs.js`. To add a new logo, take the `<path d="…">` from
`https://cdn.jsdelivr.net/npm/simple-icons@15.0.0/icons/<slug>.svg` and add it to `brand-icons.js`.

The hero, about text and contact links are plain HTML in `index.html`.
To change the photo, replace `assets/portrait-640.webp` and `assets/portrait-640.jpg` (square, 640×640).

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```
python -m http.server 8000
```

## Deploy to Vercel

1. Push this folder to a GitHub repository, with `index.html` at the root.
2. In Vercel: **Add New → Project**, import the repository, and choose the **Other** framework preset. Leave the build and install commands empty.
3. Deploy. Every push to the main branch redeploys automatically.
4. After the first deploy, put your real URL in `index.html`: uncomment the `canonical` link and make `og:image` an absolute URL (for example `https://your-site.vercel.app/assets/portrait-640.jpg`).

## Notes

- Case-study cards show "Updated X ago" from the public GitHub API. If the API is unreachable or rate-limited, that label is simply hidden.
- Theme follows the visitor's system setting until they toggle it. The choice is remembered in `localStorage`.
- Respects `prefers-reduced-motion`; keyboard-accessible dialog and menu; skip link.

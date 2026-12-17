# A Little Garden of Love 🌻

A touch-sensitive, animated sunflower and five-question multilingual love quiz. Built with plain HTML, CSS and JavaScript.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern browser.

No build step, package manager, backend, or API key is required. An internet connection is used only to load the optional Google Fonts.

## Publish with GitHub Pages
1. Create a new GitHub repository (for example, `love-garden`).
2. Upload `index.html`, `styles.css`, `script.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then save.
6. Wait for GitHub Pages to publish your site. The public URL will appear in the Pages settings.

## Customise
- Change the questions and answers in the `questions` array in `script.js`.
- Add or edit phrases in the `languages` array in `script.js`.
- Change colours, typography and animation timings in `styles.css`.
- Edit the final love note in the `#ending` section of `index.html`.

## Notes
- The sunflower uses SVG petals with multilingual text, pointer/touch interaction, wind sway, and a touch ripple.
- The five correct answers unlock five flower symbols in the collection and reveal the final message.
- The flower change is currently a stylised zoom-and-bloom transition, not a mathematically exact morph of letter outlines into botanical SVG paths. A more advanced GSAP/MorphSVG implementation can be added for a literal letter-to-petal morph.
- Translations are illustrative. Some languages have gender, formality, dialect, or context variations; review wording with a fluent speaker before publishing.
- The sound toggle plays a small generated chime on interactions; it does not stream copyrighted music.

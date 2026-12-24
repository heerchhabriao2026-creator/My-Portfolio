# O Heer Chhabria – Personal Portfolio

A responsive single-page portfolio built with HTML, CSS, and vanilla JavaScript.

## Files

- `index.html` – page structure and content
- `style.css` – visual design and responsive layouts
- `script.js` – mobile navigation, active section links, reveal animations, and back-to-top behavior
- `assets/images/profile-photo.jpg` – profile photograph
- `assets/images/hackverse-certificate.jpg` – HackVerse certificate

## Run locally

Open `index.html` directly in a browser, or run a small local server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## GitHub Pages

1. Create or open a GitHub repository.
2. Upload the project files to the repository root.
3. Open **Settings → Pages**.
4. Select the branch containing `index.html`, usually `main`.
5. Choose the root folder and save.

## Animation customisation

The reusable animation settings are defined near the top of `style.css`:

- `--motion-duration` controls reveal and expansion timing
- `--motion-fast` controls hover and button timing
- `--motion-delay-step` controls stagger spacing
- `--ease-standard` controls standard transitions
- `--ease-bounce` controls playful icon transitions

The page also respects `prefers-reduced-motion`, disabling motion through the media-query block near the end of `style.css`.

## Cinematic intro customisation

The opening sequence markup is in `index.html` inside `.cinematic-intro`.

- Change the introductory phrases in the `.intro-line` elements.
- Adjust intro scene timing in the `introSceneOne`, `introSceneTwo`, `introSceneThree`, and `introSceneFour` keyframes in `style.css`.
- Change the automatic intro duration with the `5600` millisecond timer in `script.js`.
- Remove or change session storage behaviour in `script.js` if the intro should appear on every page reload.

## Vintage theme customisation

The vintage palette and reusable spacing, motion, and easing variables are defined at the start of `style.css`.

- Change `--paper`, `--paper-deep`, and `--paper-light` for different paper tones.
- Change `--ink`, `--burgundy`, `--olive`, `--rose`, and `--gold` for the editorial colour palette.
- Change `--motion-duration`, `--motion-fast`, and `--motion-delay-step` for reveal timing.

## Interactive features

The portfolio includes:

- Skip and replayable cinematic opening
- Scroll progress and reveal effects
- Mobile menu keyboard handling
- Profile and magnetic pointer effects
- Expandable About and Education entries
- Category filters for skills
- Expandable project details
- HackVerse certificate lightbox
- Copy-email feedback
- Back-to-top navigation

The custom cursor is active only on fine-pointer desktop devices. Clipboard copying requires browser permission; if it is unavailable, the page provides a manual-copy message.

## Theme customisation

Use the moon or sun button in the navigation to switch between vintage light and dark modes.

- The selected theme is saved with `localStorage`.
- If no saved preference exists, the website follows the device's colour scheme.
- Light and dark palette variables are defined near the top of `style.css`.

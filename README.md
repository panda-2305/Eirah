# For Eirah ♡

A twelve-chapter birthday story, from Bangalore to the Maldives. It opens on a moonlit shore and moves through 10 November, a map of the distance, a scrapbook, lilies, a birthday wish, and a letter. The site is built with React, Vite, and GSAP and runs entirely from static files.

## Run locally on Linux

Use **Node.js 26** with npm. The `.node-version` file selects Node 26 for GitHub Actions and compatible version managers. Node.js 24 and Node.js 22.12 or later in the 22.x series are also supported.

```bash
chmod +x setup_linux.sh start_linux.sh
./setup_linux.sh
./start_linux.sh
```

Setup installs the versions in `package-lock.json` with `npm ci`. Startup uses port 5173 and prints the URLs. Open [http://localhost:5173/](http://localhost:5173/) on your computer. To preview on your phone, connect both devices to the same Wi-Fi and open the **Network** URL printed by Vite. Keep the terminal open while testing and press **Ctrl+C** to stop the server.

### If the terminal cannot find Node.js

Run `node --version` and `npm --version` in the same terminal you use to start the site. On Linux and WSL, the scripts also check for an existing Node.js 26 installation managed by `nvm` when either command is missing from PATH.

If you installed Node.js on Windows, open **PowerShell** in the extracted project folder and run:

```powershell
node --version
npm.cmd --version
npm.cmd ci
npm.cmd run dev -- --host 0.0.0.0 --port 5173 --strictPort
```

Open a fresh PowerShell window if the commands are missing immediately after installation. To run the Linux scripts from WSL, activate Node.js in that Linux distro first. [Microsoft's Node.js on WSL guide](https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-wsl) covers setup.

On macOS, run `npm ci` once, then `npm run dev -- --host 0.0.0.0 --port 5173 --strictPort` from the project folder.

## Personalise the gift

| What to change | Where |
| --- | --- |
| Names, dates, timeline, photo captions, love notes, hidden messages, and animation settings | `src/config/birthdayConfig.js` |
| Full letter, greeting, and signature | `src/config/birthdayLetter.js` |
| Scrapbook photographs | `public/assets/photos/` |
| Optional background music | `public/assets/audio/` |
| Maldives reference island and map coordinates | `locations.to` in `src/config/birthdayConfig.js` |

- Add photos as `photo-01.jpg` through `photo-06.jpg`, or list your own filenames in the configuration. Use JPG, JPEG, PNG, or WebP. Each photo entry can have its own caption, alt text, and hidden note. Missing files show a floral placeholder. Portrait images work best in the cards.
- Drop in `birthday-song.mp3` if you want music. Use a track you have permission to publish. The configuration controls the filename, playback on entrance, looping, and volume. Once added, the music control appears after a refresh. Playback requires a tap.
- Replace the sample letter and other editable messages when you're ready. The birthday date and relationship year start unset. The timeline includes the two details supplied about 10 November.
- Malé is the configurable map reference. The distance is an approximation between the configured coordinates. The clocks display current local time in `Asia/Kolkata` and `Indian/Maldives`.

Optional media filenames are picked up on refresh during development. Rebuild the site after updating media for publication. The project includes locally bundled artwork, map data, and fonts. Sources for the map and font licenses sit alongside the respective files in `public/assets/`.

## Publish on GitHub Pages

1. Create a GitHub repository and commit the project files at its root, including `.github/workflows/deploy.yml`. Use `main` as the branch or update the workflow's branch setting.
2. Go to **Settings → Pages** and select **GitHub Actions** as the deployment source.
3. Push to `main` or run **Deploy to GitHub Pages** from the **Actions** tab. Open the URL shown in the completed deployment.

Run `npm run build` for a production build in `dist/` or `npm run preview` to preview it locally. Relative URLs support GitHub Pages repository paths and root URLs with the same build. The workflow uses Node.js 26 to install locked dependencies, build the static site, and publish `dist/`.

**Publication makes the site and its static assets publicly accessible on public GitHub Pages.** The page asks search engines not to index it. Anyone with the URL can still open the site and download its photos, audio, and text. Publish only what you are comfortable sharing publicly.

## Project layout

- `src/components/screens/` contains one component per chapter.
- `src/components/effects/` contains the flower, sky, celebration, and cake artwork and animations.
- `src/hooks/` coordinates section reveals, motion preferences, and local clocks.
- `public/assets/` contains the media, fonts, and cartography.

## Validation

| Check | Result |
| --- | --- |
| Clean installation and production build | `npm ci` and `npm run build` passed using Node.js 26.14.0 and npm 11.21.3. Both scripts passed Bash syntax, line-ending, and permission checks. Setup and startup were also exercised from outside a project directory containing spaces, including with Node.js 26 installed under nvm and initially absent from PATH. |
| Browser and mobile layout | All twelve chapters were exercised in headless Chromium and WebKit at 320, 360, 390, and 430 CSS pixels wide. No page-level horizontal scrolling or unexpected browser console warnings or errors were observed. The story column also stayed centred at desktop width. |
| Story interactions and accessibility | Tested chapter reveals, map notes, scrapbook swipe and viewer controls, reason cards, hidden notes, lilies, countdown, candle, letter, and replay. Keyboard navigation and focus restoration were checked in the photo viewer. Automated axe checks passed for the cover, story, photo viewer, and open letter. |
| Motion and time | Reduced-motion mode worked without ScrollTriggers. Replay removed the previous session's triggers. The clocks displayed a 30-minute difference and updated correctly across Bangalore's midnight. |
| Map and media | Verified the north-up positions and island geometry. The default route is about 1,076 km straight-line to Malé. Confirmed missing-photo placeholders and no missing-audio request. A temporary photo and MP3 exercised the production media paths and playback controls. |
| GitHub Pages paths | Served the built site locally at `/birthday-gift/` and verified the app, fonts, artwork, map, and optional media from that subpath. |

The test environment restricted network interface enumeration, so the startup check used a local-only adapter to let Vite print its localhost URL. Physical Wi-Fi access, actual Android and iOS devices, and a live GitHub Pages deployment were outside this validation.

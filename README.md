# A Little Universe of You 💗

A mobile-first, dreamy pastel birthday website made with plain HTML, CSS and JavaScript.

## Run locally
Because the website fetches `texts.txt`, open it through a local web server (not by double-clicking `index.html`). In VS Code, install/use Live Server and choose **Open with Live Server**.

## Upload to GitHub Pages
1. Create a GitHub repository (public is simplest for GitHub Pages).
2. Extract this ZIP and upload the contents of this folder to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. Wait for the Pages URL to appear.

## Replace images — no code editing
Open `resources/images/`. Replace a demo file with your own image while keeping the exact same filename and extension. The heart collage currently uses `heart-01.jpg` through `heart-04.jpg`. Replace each demo JPG with your own JPG/WebP image while keeping the same filename. No code editing is needed.

For normal photos, recommended: JPG or WebP, landscape/square crop, 300–700 KB each. If you want to use a different extension or rename a file, update the corresponding path in `config.js`.

## Replace all text
Edit `resources/content/texts.txt`. Keep the `[section]` headings and keys exactly as they are; edit only the value after `=`. The letter body is stored in the [letter] section of resources/content/texts.txt. The opened letter expands to fit the full text on desktop and mobile. Keep each text value on one line; use `\n` if you need a line break.

## Audio
Your supplied Arnob MP3 is included as `resources/audio/background-music.mp3`. Browsers require a user tap before audio can play; use the floating player.

## Quiz and reply email
Both use your Formspree endpoint in `config.js`: `https://formspree.io/f/xrpkyjzv`. Check the Formspree dashboard and confirm the destination email/notification settings. Submit a test quiz and a test reply after deployment. Email delivery is not verified by the website itself.

Quiz flow: every answer first shows its feedback on the same quiz screen. The visitor must tap **Next** to move to the next question; no automatic page advance occurs. Q1 accepts any typed response and displays its special feedback. Q2 and Q5 are free-text responses. Q3 and Q4 are checked against the supplied dates; a wrong Q3 answer shows the supplied first-conversation screenshot. After the fifth answer, **Finish quiz** sends all five responses together through Formspree, then continues to the gift scene.

## Sound effects
The birthday flourish and balloon/letter taps are synthesized in-browser using Web Audio (original simple tones); no third-party copyrighted sound files are bundled.

## Important remaining personal assets
- The supplied first-conversation screenshot is already included as `resources/images/quiz-memory.png`. The heart-collage layout reference is saved separately in `resources/reference/` and is not used as a personal photo.
- Replace the four `heart-0X.svg` demo images with your photos.
- The current letter is already set in `resources/content/texts.txt` under `[letter]` → `letter_body`; edit that value only if you want to change it.

## Privacy note
This is a static website. The quiz answers and final-page reply are transmitted to Formspree when the visitor submits them. Avoid putting sensitive information in the page or form.


## Celebration audio
The supplied 5-second celebration sound is included at `resources/audio/celebration.mp3`. It starts when the visitor taps **Want to know who?** in Scene 02. The background music starts separately when the visitor taps **???** in Scene 03, then continues across later scenes. The two audio files use separate audio elements and do not pause or reset one another.

## Scene 11 video surprise
Scene 11 is added after the final reply page. When the gift is tapped, the video is revealed and autoplay is attempted. If the browser blocks autoplay, the visitor can use the native video controls or the Play fallback. A small pastel demo video is included at `resources/videos/trishu-gift-video.mp4`. Replace that file with the final personal video using the exact same filename. The poster is `resources/images/video-gift-poster.jpg`.

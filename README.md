# A Little Something for You ❤️

A custom, mobile-first, romantic, and interactive 7-stage Valentine's surprise website crafted by a developer for someone currently studying. Built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Complete Interactive Flow

1. **Opening Screen (`IntroScreen`)**: Full-screen blush-pink greeting (`"Hey, I made something special for you..."`) with floating hearts, sparkles, and glowing `"Open Your Surprise ✨"` button.
2. **Surprise Reveal (`SurpriseReveal`)**: Blooming animated SVG flowers, radiating sparkles, and `"A Little Something for You ❤️"`.
3. **Interactive Love Note (`LoveLetter`)**: Sealed envelope that opens on click with a letter-by-letter typing reveal written warmly for someone studying.
4. **Hidden Star Mini Game (`HiddenStarsGame`)**: Find 3 hidden clickable stars across a rosy twilight sky (`1/3 stars found` → `3/3`), unlocking the next stage automatically.
5. **Valentine Question (`ValentineQuestion`)**: `"Will you be my Valentine? ❤️"` with two positive buttons, triggering a heart & confetti explosion before unlocking the cinematic story.
6. **Developer's Love Cinematic Scene (`DeveloperLoveScene`, `WalkingBoy`, `AnimatedLoveMessages`)**: A cute animated cartoon developer boy slowly walking across a glowing stardust path under a dreamy night-sunset sky while 6 sequential developer-themed romantic messages and the final password question appear.
7. **Final Love Screen (`FinalScreen`)**: Displays `"I think my heart has finally found its favorite password. ❤️"` and `"I love you ❤️"` with blooming flowers, floating hearts, sparkles, the subtle decorative `"12"`, and a **Replay** button that resets all state.
8. **Optional YouTube Music (`MusicPlayer`)**: Integrates `https://youtu.be/GLe1J4ZsVZA` via the YouTube IFrame API—never autoplays without interaction, includes mute/unmute controls, and reports real playback/error state honestly.

## Installation & Local Setup

```bash
git clone https://github.com/Lalbabu-Coder/Special.git
cd Special
npm install
npm run dev
```

Open http://localhost:5173 in your browser (or use mobile device view in DevTools).

## Customization

Edit `src/config/valentineConfig.js` to customize:
- The love letter salutation, paragraphs, and signature
- The special number (`"12"`)
- Any developer-themed messages or button labels
- The YouTube background music video ID

## Deploy to Vercel

1. Push your repository to GitHub (`https://github.com/Lalbabu-Coder/Special`).
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project** and import the `Special` repository.
4. Keep the detected Vite settings:
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy** and share the generated HTTPS link with your recipient on their phone!

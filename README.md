# Indian Wedding Invitation Website

A luxury, mobile-first digital Indian wedding invitation built with **React**, **Vite**, **Framer Motion**, and **Lucide React**.

## Quick Customization

All wedding details are stored in one central file:
- **[src/config/weddingConfig.js](src/config/weddingConfig.js)** — Edit couple names, parents, wedding date/time (for the live countdown), events, venue & Google Maps URL, gallery captions/photos, RSVP messages, WhatsApp share text, and background music path.

### Replacing Placeholder Media
- **Photos**: Replace the `.jpg` files inside `public/images/` (`bride.jpg`, `groom.jpg`, `venue.jpg`, `gallery-couple.jpg`, `gallery-engagement.jpg`, `gallery-prewedding.jpg`) or update their paths in `src/config/weddingConfig.js`.
- **Music**: Replace `public/audio/wedding-theme.wav` with your `.mp3` or `.wav` file and update `weddingConfig.music.src`.

## Development & Build

```bash
npm install
npm run dev
npm run build
```

## Deploying to Vercel

1. Push this folder to a Git repository (GitHub, GitLab, or Bitbucket) or run `vercel`.
2. Vercel automatically detects Vite (`npm run build`, output directory `dist`).
3. `vercel.json` is included for clean routing.

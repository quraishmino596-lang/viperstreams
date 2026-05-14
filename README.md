# VIPER STREAMS

A multi-page marketing site for VIPER STREAMS — a live sports, esports, and entertainment streaming service. Built with TanStack Start and deployed on Netlify.

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero section with poster background and WhatsApp CTA |
| Streams | `/streams` | Auto-loads schedule from a Google Sheet CSV |
| About | `/about` | Brand story and stats |
| Contact | `/contact` | WhatsApp + Telegram + phone links |

## Tech Stack

- **Framework**: TanStack Start (React 19 + TanStack Router)
- **Build**: Vite 7
- **Styling**: Tailwind CSS 4 + inline styles for dynamic theming
- **Deployment**: Netlify

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Connecting the Stream Schedule

The Streams page pulls from a published Google Sheet CSV:

1. Create a Google Sheet with columns: `Event | Time | League | Link`
2. **File → Share → Publish to web** → choose **CSV** → copy the URL
3. Open `src/routes/streams.tsx` and replace `PASTE_YOUR_PUBLISHED_CSV_LINK_HERE` with your URL

The page will then auto-update whenever you edit the sheet — no redeploy needed.

## Adding Your Poster

Place your poster image as `public/poster.jpg`. It's used as the hero background on the Home page.

## Customising Social Links

Update the `href` values in `src/routes/index.tsx` (Social links section) with your actual YouTube, TikTok, and Telegram URLs.

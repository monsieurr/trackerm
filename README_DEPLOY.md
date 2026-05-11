# Deployment Notes (Vercel)

## Static files to keep in deployment
- `index.html`
- `day.html`
- `app.js`
- `day.js`
- `shared.js`
- `styles.css`

## Suggested production domain
- `tracker.thomaslfb.eu`

## Vercel setup
1. Create a new Vercel project from this folder/repo.
2. Framework preset: `Other`.
3. Build command: empty.
4. Output directory: empty (serve project root).
5. Add custom domain `tracker.thomaslfb.eu`.

## Notes
- `.vercelignore` excludes internal/private files from deployment upload.
- App is fully client-side; data is stored in browser `localStorage` per domain.

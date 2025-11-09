# EZ-Labs Assignment — Vite + React (Dark Theme)

## What this contains
- Vite + React project (plain CSS)
- Dark-themed homepage (Hero, About, Services, Portfolio, Contact)
- Contact form integrated with: `https://vernanbackend.ezlab.in/api/contact-us/`
- Auto-hiding success toast after form submission
- Basic animations & hover effects
- Included Figma screenshot for reference in `public/assets/figma-screenshot.png`

## Run locally
1. Install Node.js (LTS) from https://nodejs.org/
2. In the project folder run:
   ```bash
   npm install
   npm run dev
   ```
3. Open the local URL printed by Vite (usually http://localhost:5173)

## Notes
- Form performs client-side validation; on successful HTTP 200 response the UI shows "Form Submitted" toast for 3.5s.
- If you'd like, I can help push this to GitHub or deploy to Vercel.
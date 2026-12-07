# Waseem Khan — 3D Interactive Portfolio

## Run locally
1. Install Node.js LTS from https://nodejs.org/
2. Extract this folder.
3. Open a terminal inside the folder.
4. Run:
   ```bash
   npm install
   npm run dev
   ```
5. Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Customize before publishing
- `src/main.jsx`: update project examples, social profile links, service text and contact details.
- `src/style.css`: colors, spacing, typography and responsive styling.
- The contact form uses `mailto:` and WhatsApp links. It does not store submissions or send data to a server.
- Project cards are clearly presented as concept/sample work; replace them with genuine client work and outcomes before making public claims.

## Notes
The 3D hero is rendered with Three.js. Google Fonts are loaded online. The website is responsive and includes a mobile menu, service navigation, project category filters, animated 3D hero, and a prefilled email enquiry flow.

# Nada Ibrahim — Portfolio Website

## File Structure

```
nada-portfolio/
├── index.html          ← Main page (all sections)
├── style.css           ← All styles
├── script.js           ← Interactions & animations
├── images/
│   └── profile.jpg     ← ⬅ ADD PROFILE PHOTO HERE
└── assets/
    └── cv.pdf          ← ⬅ ADD CV PDF HERE
```

## Setup Instructions

1. **Profile Photo** — Place the photo inside an `images/` folder and name it `profile.jpg`.
   Recommended size: 600×800 px or similar portrait ratio (3:4).

2. **CV PDF** — Place the PDF inside an `assets/` folder and name it `cv.pdf`.
   The "Download CV" button will link to it automatically.

3. **LinkedIn URL** — In `index.html`, search for `linkedin.com/in/nada-ibrahim` and
   replace with the real LinkedIn profile URL.

4. **Contact Form** — The form currently simulates a send action.
   To make it functional, integrate one of these (all free tiers available):
   - **Formspree** → https://formspree.io  (add your form action URL)
   - **EmailJS** → https://emailjs.com  (send directly from JS)
   - **Netlify Forms** → if hosting on Netlify, just add `netlify` attribute to `<form>`

## Design Notes

- **Palette:** Warm Ivory + Charcoal + Muted Gold (#b8935a)
- **Fonts:** DM Serif Display (headings) + DM Sans (body) via Google Fonts
- **Signature Element:** A 4px left-border "tape" stripe in gold appears on all cards
  to create a cohesive, editorial identity throughout the page.
- **Fully responsive** down to 320px mobile.
- Respects `prefers-reduced-motion`.

## Hosting

Drop the folder into any static host:
- **Netlify Drop** → drag folder to netlify.com/drop
- **GitHub Pages** → push to a repo, enable Pages
- **Vercel** → `vercel --prod` in the folder

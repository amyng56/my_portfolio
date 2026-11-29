# Amy Ng — Portfolio (React + Vite)

## Quick start

```bash
npm install
npm run dev
```


## Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

| Variable | Values | Effect |
|---|---|---|
| `VITE_DESKTOP_MODE` | `true` / `false` | `true` = boot → desktop → portfolio. `false` = land directly on portfolio. |
| `VITE_EMAILJS_SERVICE_ID` | your key | EmailJS contact form |
| `VITE_EMAILJS_TEMPLATE_ID` | your key | EmailJS contact form |
| `VITE_EMAILJS_PUBLIC_KEY` | your key | EmailJS contact form |

### On Vercel

Set environment variables in **Vercel → Project → Settings → Environment Variables**:

- `VITE_DESKTOP_MODE` = `true` to show the desktop experience
- `VITE_DESKTOP_MODE` = `false` to skip straight to portfolio

Phones and touch screens always skip the desktop and go straight to the portfolio.

## Project structure

```
src/
  components/
    Navbar.jsx      # Nav, dark mode toggle, glitch logo, triple-click terminal trigger
    Hero.jsx        # Animated canvas, typewriter, parallax scroll
    Sections.jsx    # Marquee, About, Experience, Skills, Projects, Contact, Footer
    Terminal.jsx    # Hidden easter egg terminal (open by clicking logo 3×)
  hooks/
    useDarkMode.js  # Dark mode with localStorage + OS preference
    useScrollReveal.js
    useCursor.js    # Custom animated cursor
  constants/
    index.js        # ALL content lives here — edit this to update the portfolio
  App.jsx
  index.css         # Tailwind + CSS vars + glitch/terminal styles
  main.jsx
```

## Customising content

Edit **`src/constants/index.js`**. Your profile, bio, experience, skills, projects and terminal commands all live there, and the scroll page, desktop windows, resume window and both terminals read from it. Set `profile.openToWork` to `true` to show the "Open to work" badges.

## Contact form (EmailJS)

The form on the scroll page sends through EmailJS using the three `VITE_EMAILJS_*` variables above. The older names `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID` and `EMAILJS_API_PUBLIC_KEY` also work (these are the ones set in Vercel). Only `VITE_*` and `EMAILJS_*` variables are exposed to the browser. Set them in `.env` locally and in Vercel for production. If any are missing, sending fails and the form shows your email address instead.

## Easter egg

Click the **"Amy Ng"** logo **3 times** to open the secret terminal. The logo glitches every ~3s as a hint. Hover it for a tooltip nudge.

## Deploying to Vercel

Push to GitHub, connect the repo on Vercel — it auto-detects Vite. Done.

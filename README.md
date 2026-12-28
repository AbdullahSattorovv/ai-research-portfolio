# Developer Portfolio (React)

[![React Portfolio CI](https://github.com/AbdullahSattorovv/ai-ml-portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/AbdullahSattorovv/ai-ml-portfolio/actions/workflows/deploy.yml)

Personal React portfolio application for **Abdullah Sattorov** (ML Engineer & AI Researcher) featuring animated navigation, project showcase, about section, and contact form.

**[Live site](https://abdullahsattorovv.github.io/ai-ml-portfolio/)**

## Features

- **AI Lab (`/lab`)**: temperature scaling and split conformal prediction on synthetic data.
- **Project search**: BM25 ranking in the browser.

- **Home & About Routes**: Animated introduction and ML/AI engineering background.
- **Portfolio Showcase (`/portfolio`)**: Dynamic project cards loaded from `src/data/portfolio.json` linking directly to ML/AI repositories.
- **Contact Form (`/contact`)**: Supports EmailJS when `REACT_APP_EMAILJS_*` environment variables are configured, with automatic `mailto:` fallback.

## Local Development

```bash
npm install
npm start
```

## Testing & Production Build

```bash
npm test -- --watchAll=false
npm run build
```

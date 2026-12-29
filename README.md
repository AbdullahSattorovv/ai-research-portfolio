# AI Research Portfolio

[![React Portfolio CI](https://github.com/AbdullahSattorovv/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/AbdullahSattorovv/portfolio/actions/workflows/deploy.yml)

Personal React portfolio application for **Abdullah Sattorov** (ML Engineer & AI Researcher) featuring animated navigation, project showcase, about section, and contact form.

**[Live site](https://abdullahsattorovv.github.io/portfolio/)**

## Features

- **Live training playground**: a small neural network written from scratch learns a 2D decision boundary in the browser.

- **AI Lab (`/lab`)**: temperature scaling and split conformal prediction on synthetic data.
- **Job match (`/match`)**: paste a job description to rank projects by BM25 keyword retrieval, with matched words shown. Runs entirely in the browser.
- **Question-style project search**: BM25 retrieval in the browser.
- **Key findings**: measured results taken from each project README.

- **Home & About Routes**: Animated introduction and ML/AI engineering background.
- **Portfolio Showcase (`/portfolio`)**: Project list with results, loaded from `src/data/portfolio.json` linking directly to ML/AI repositories.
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

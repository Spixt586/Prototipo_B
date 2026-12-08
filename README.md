# TriviaWorld

TriviaWorld is an interactive trivia game built with React, Vite, and Tailwind CSS.

## Deployment on Vercel

This repository is fully configured for deployment on Vercel.

1. Import your GitHub repository into [Vercel](https://vercel.com).
2. Vercel will automatically detect **Vite** as the framework and configure the build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
3. Click **Deploy**.

`vercel.json` is included at the root to handle SPA client-side routing rewrites automatically.

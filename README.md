# Rebelz Clan — rebelzbywave.com

React + Vite build with GSAP (scroll reveals, marquee) and Lenis (smooth scroll). The repo root holds the built static output that Hostinger deploys directly (plain Git clone, no build step on their end). The `app/` folder holds the real source.

## Make a change

```
cd app
npm install
npm run dev        # local dev server
```

Edit files under `app/src`. Product data lives in `app/src/data/products.json`.

## Ship a change

Build, then copy the output into the repo root (what Hostinger actually serves), then commit and push:

```
cd app
npm run build
cp -r dist/* ..
cd ..
git add .
git commit -m "describe the change"
git push
```

Hostinger's Git auto-deploy picks up the push and clones `main` straight into `public_html`.

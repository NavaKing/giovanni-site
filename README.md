# Giovanni — Developer & Laundry Service

A one-page static site for Giovanni in Charlotte, NC. It covers two services:

- **Developer:** freelance mobile apps and booking/delivery systems (React Native + Expo, Stripe, live ETA and notifications).
- **Laundry service:** personal pickup and delivery (washed, dried and folded) at $5.50/kg with a $40 minimum and a 24-hour turnaround.

There's no build step, no framework and no backend. It's plain HTML and CSS plus a small inline script.

## What's on the page

| Section | What it does |
|---|---|
| Hero | Location, the two services, and the headline numbers ($5.50/kg, 24 hours, one person). |
| Developer | Services offered to local businesses. |
| Laundry service | How the personal pickup service works. |
| Built by me | The pickup app (profiles, "on my way" updates, live map and ETA, 24-hour countdown) as proof of the dev work. |
| Pricing | The four steps, and a **price estimator**: drag or type a weight to see the price (the $40 minimum applies under about 7.3 kg) and the return time. |
| Contact | A **message builder**: pick a request type and fill in your details to get a ready-made message, then send it as a text or email or copy it into any chat. The phone and email are only revealed when a visitor taps a button, to keep them away from spam bots. |

The page follows the visitor's light or dark mode setting and loads its fonts (Archivo, Public Sans) from Google Fonts.

## Files

```
index.html        the whole site (styles and script inline)
assets/           the three photos
```

## Preview locally

Open `index.html` in a browser, or serve the folder:

```powershell
python -m http.server 8000
# then open http://localhost:8000
```

## Publish with GitHub Pages

Live at **https://navaking.github.io/giovanni-site/**.

Every push to `main` redeploys the site automatically through `.github/workflows/pages.yml`. **Settings → Pages** is set to **GitHub Actions**. To redeploy without pushing, run the workflow from the **Actions** tab. `.nojekyll` makes Pages serve the files exactly as they are.

## Photos

At least one photo is an Adobe Stock image (©MIND AND I, stock.adobe.com). Its metadata was stripped when the photos were pulled out of the original single-file page. Only publish these photos if you hold a licence for them; otherwise, replace them with your own.

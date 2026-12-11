# Olympus Fitness & Recovery — Next.js website

A responsive multi-page Next.js website for Olympus Fitness & Recovery. The original uploaded logo is retained. Supplied Olympus photographs are used for the cold plunge and facility; the sauna image is an AI-generated visual concept and is labelled as illustrative. Session prices come from the current Olympus offer poster and live in `lib/site.ts` (`offer`). No opening hours, reviews, or unconfirmed contact details are invented.

## 1. Run the website on your computer

Install Node.js 20 LTS (or newer) from https://nodejs.org/.

Open Terminal in this `olympus-website` folder and run:

```bash
npm install
cp .env.local.example .env.local
```

Open `.env.local` and add Olympus's official WhatsApp number in international format, digits only (India example format: `91XXXXXXXXXX`):

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX
```

Then run:

```bash
npm run dev
```

Visit http://localhost:3000. Stop the local server with `Ctrl + C`.

Before publishing, run `npm run build` and fix any reported errors.

## 2. Replace or add photographs later

All site images live in `public/images/`. You can replace an image while keeping its filename, and the website will use the new image after redeployment.

| Filename | Current use | Source / note |
|---|---|---|
| `olympus-logo.jpg` | Header and footer | Original uploaded Olympus logo; unchanged |
| `cold-plunge-customer.jpg` | Homepage hero, cold plunge service | Actual supplied Olympus photograph |
| `facility-exterior.jpg` | Homepage story, private gym, about | Actual supplied Olympus facility photograph |
| `training-equipment.jpg` | Supplied equipment detail photo; available for future gallery use | Actual supplied Olympus photograph |
| `recovery-room.jpg`, `contrast-therapy.jpg` | Sauna, contrast therapy, homepage recovery section | Real Olympus photographs of the private recovery room |
| `sauna-concept.jpg` | Sauna and contrast-therapy sections | AI-generated illustrative concept; not a photograph of Olympus |

For a new image: copy it into `public/images/`, then update the relevant image path in `app/page.tsx` or `app/experiences/page.tsx`. Keep filenames lowercase and use hyphens. Use JPG or WebP for photographs.

## 3. Publish using GitHub + Vercel

1. Create/sign in to GitHub: https://github.com/.
2. Create a new **private** repository named `olympus-website`.
3. Upload the contents of this folder to the repository (the `app`, `lib`, `public`, `package.json`, config files, etc. should be at the repository root—not inside another nested `olympus-website` folder).
4. Sign in to https://vercel.com/ using GitHub.
5. Choose **Add New → Project**, import the `olympus-website` repository, and keep the detected framework as **Next.js**.
6. In **Environment Variables**, add `NEXT_PUBLIC_WHATSAPP_NUMBER` with the official Olympus WhatsApp number (digits only). Add it for Production, Preview and Development.
7. Click **Deploy**. Vercel will build the site and provide a temporary `*.vercel.app` URL.

After the first deployment, future pushes to the connected GitHub production branch automatically trigger a new deployment.

## 4. Connect the GoDaddy domain

Do this only after the Vercel deployment is successful:

1. In Vercel, open the project → **Settings → Domains**.
2. Add the exact domain you own (for example, `olympusfitnessrecovery.com`) and also add `www.olympusfitnessrecovery.com` if you want both versions.
3. Vercel will show the DNS records required for your project. Keep this Vercel screen open.
4. In GoDaddy, open **My Products → Domains → your domain → DNS / Manage DNS**.
5. Add or edit only the records Vercel asks for. Commonly, the apex/root (`@`) uses an A record and `www` uses a CNAME, but use the exact values Vercel displays for this project.
6. Remove conflicting old A/AAAA/CNAME records for the same host only when Vercel instructs you to. Do not delete MX or other email-related records; those may control business email.
7. Return to Vercel → Settings → Domains and wait until both domains show as configured/valid. Vercel provisions HTTPS automatically after DNS verification.

DNS changes can take time to propagate. Do not change nameservers unless you deliberately intend to move all DNS management and have copied any existing email records.

## 5. Before the public launch

- Set the official WhatsApp number in Vercel environment variables.
- Confirm the correct public address and map pin (currently the site only says Shakar Nagar, Bengaluru).
- Confirm opening hours, service descriptions, session details and prices.
- Add official social links and analytics IDs when supplied.
- Test every WhatsApp CTA on desktop and mobile.

## Site structure

- `/` — Homepage
- `/experiences` — Sauna, cold plunge, contrast therapy, private gym
- `/pricing` — Session pricing (regular / member / first-time offer) from `lib/site.ts`
- `/about` — About Olympus
- `/contact` — WhatsApp and location

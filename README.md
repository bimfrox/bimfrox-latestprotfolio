# BIMFROX Portfolio

Naye .in domain ke liye portfolio website (React 19 + Vite + Tailwind v4 + Framer Motion).

## Run
```
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
npm run preview
```

## Content badalna
Saara content `src/data/site.js` mein hai: projects, services, reviews, pricing, FAQ, contact details.
Project images `public/projects/` mein (webp, ~900px). Naya project = ek object + ek image.

## Contact form
Form `https://bimfrox.vercel.app/api/contact` par jaata hai (BIMFROX ka existing backend, admin panel mein enquiry dikhti hai; message "[Via portfolio site]" se shuru hota hai).
Naye domain par chalne ke liye backend ke Vercel env `ORIGIN` mein ye add karo (comma se):
`https://www.bimfrox.in,https://bimfrox.in`  — phir backend redeploy.
Apna backend alag ho to `.env` mein `VITE_API_BASE_URL=https://.../api` do.

## Deploy (Vercel)
1. Is folder ko alag git repo / GitHub repo mein push karo.
2. Vercel -> New Project -> Framework: Vite (build `npm run build`, output `dist`).
3. Domains -> `bimfrox.in` aur `www.bimfrox.in` add karo, DNS records Vercel ke batayein.
4. index.html mein canonical/og URL `https://www.bimfrox.in/` already set hai; domain alag ho to badal dena.

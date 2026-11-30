This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Advertising landing

The advertising hostname `riga.ilab.lv` always serves V3, regardless of the
`ads` query parameter. Its route is configured by `ACTIVE_ADVERTISING_ROUTE`
in `middleware.js`, separately from the local preview mapping.

With `next dev` on `localhost`, `127.0.0.1`, or `[::1]`, use:

- [V1](http://localhost:3000/?ads=1) — `app/ads/`
- [V2](http://localhost:3000/?ads=2) — `app/adsV2/`
- [V3](http://localhost:3000/?ads=3) — `app/adsV3/`

Preview switching is disabled in production and on other hostnames.
Unsupported values use normal website routing. Rewrites preserve the public
URL and all query parameters, including campaign tracking and language.
V2 and V3's language links retain the selected preview version. V1 currently
has Latvian-only page assembly and no language switch; its content is unchanged.
`?motion=off` disables V3's entrance and scroll motion runtime.

All three versions remain in `app/ads/`, `app/adsV2/`, and `app/adsV3/`.
Direct requests to these routes on the main domain return 404 unless the
advertising preview is enabled. V3 retains `noindex, nofollow` metadata and
uses the advertising hostname for its canonical and Open Graph URLs.
Advertising robots requests still serve `public/ads-robots.txt`.
The separate `/shop` proxy continues to bypass middleware.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

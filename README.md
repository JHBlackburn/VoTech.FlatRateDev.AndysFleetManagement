# Andy's "I'm Stuck!" Demo

This is a non-commercial concept demo for Andy's Automotive Fleet Services.

## Concept

The app recreates Andy's public homepage feel and adds a prominent emergency CTA:

**I'm Stuck!**

The button launches a mobile-first roadside concierge flow where a stranded fleet driver can share location, report safety status, enter vehicle details, choose a hotel, compare Uber and Lyft, request Enterprise rental delivery, check out with a mock card, receive an Andy's+ membership offer, and track the rescue on a professional multi-branch tracker page.

## Main Demo Route

1. Open `/`
2. Click **I'm Stuck!**
3. Use **Southside Demo Location**
4. Select **I'm roadside / need help fast**
5. Confirm Ford Transit Cargo 250 details
6. Skip photos
7. Continue as guest
8. Select hotel, Uber, and Enterprise rental
9. Check out with the prefilled mock card
10. Send the Andy's+ magic link
11. Open `/rescue/RSC-1048`

## Expected Assets

The supplied broken-down van asset is stored at:

`/public/assets/broken-down-van.png`

The path is centralized in `src/config/assets.ts`.

## Stack

- React Router v7
- TypeScript
- Vite
- Tailwind CSS
- Vitest
- Playwright
- Vercel-ready SPA routing

## Scripts

```bash
npm install
npm run dev
npm run build
npm test
npm run test:e2e
```

## Mock Integrations

All integrations are mocked: geolocation, hotel lookup, Uber and Lyft pricing, Enterprise rental delivery, checkout, Andy's+ magic link, and tracker progression.

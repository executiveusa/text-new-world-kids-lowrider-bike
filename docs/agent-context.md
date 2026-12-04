# Agent Context — New World Kids Lowrider Bike Build

## Repo Purpose
Fundraising, Seattle artist recruitment, local sponsorship, and Zeffy collector auction landing page for the **New World Kids Lowrider Bike Build** supporting **the First 12 project** (`https://nwkids.org`).

## Stack
- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 (`@custom-variant dark (&:where(.dark, .dark *));` in `app/globals.css`) + `next-themes`
- **3D Engine**: Three.js + `@react-three/fiber` + `@react-three/drei` (open-source, $0)
- **Video Kit**: HyperFrames HTML/JS deterministic composition in `video/hyperframes-teaser/` ($0)

## Locked Campaign Configuration (`config/campaign.ts`)
- **Donation URL**: `https://fundrazr.com/d2dea1` (bike-specific FundRazr; override via `NEXT_PUBLIC_DONATION_URL`)
- **Contact Email**: `info@nwkids.org`
- **Auction Platform**: **Zeffy** (0% platform & card fees; override live URL via `NEXT_PUBLIC_AUCTION_URL`)
- **Program Naming**: Always refer simply to **"the First 12 project"** (do NOT list the 4 internal pathway names on this fundraising page)
- **Fiscal Sponsor (Protected)**: Humanitarian Social Innovations, 501(c)(3), `EIN: 46-4779591` (preserve `LegalNotice.tsx` verbatim)
- **Optional Server Form Relay**: Set `SUBMISSIONS_WEBHOOK_URL` in Vercel env vars for server-side delivery of `/api/submissions`. Without it, forms validate cleanly and provide a truthful pre-filled `mailto:info@nwkids.org` link (zero fake success).

## Page Architecture (Before vs. After Separation)
1. **Hero (`Hero.tsx`)**: Real starting Rocky Mountain EDGE 24 photo + FundRazr CTA + Explore 3D Concept CTA + truthful facts (`$50,000` target, `0% Fee Zeffy Auction`, `501(c)(3)`).
2. **Part 1 — Before (`CampaignStory.tsx` + `BikeImageViewer.tsx` + `BeforeGallery.tsx`)**: 15 unedited workshop photos of the real starting bike.
3. **Part 2 — After (`ConceptGallery.tsx` + `ExplodedBikeStudio.tsx` + `Bike3D.tsx`)**: Clearly labeled concept vision featuring the live interactive **3D Exploded-View Studio** (explode slider 0–100%, 4 PBR candy-paint finishes, detachable custom lowrider sidecar, clickable part hotspots, reduced-motion safe).
4. **Build Plan & PNW Fundraising (`TransformationTimeline.tsx`, `ArtistCall.tsx`, `DonationPanel.tsx`, `SponsorPanel.tsx`, `AuctionPreview.tsx`)**:
   - Working accessible forms (`CampaignForms.tsx` + `app/api/submissions/route.ts`) for Artists (`#artist-application`), Sponsors (`#sponsor-inquiry`), and Zeffy Auction + 50-print Exploded-View Registry (`#auction-register`).
   - PNW Employer Gift Matching callout in `DonationPanel.tsx`.

## Commands
- `npm run typecheck` — TypeScript check
- `npm run lint` — ESLint check
- `npm run build` — Next.js production build
- `npm run dev` — Local dev server

## Known Deployment Note
Prior to this release, `https://text-new-world-kids-lowrider-bike.vercel.app` was serving an older build (`EIN: XX-XXXXXXX` and `#support-the-build`). Redeploying latest `main` to Vercel is required to publish both the prior legal cleanup and these new features.

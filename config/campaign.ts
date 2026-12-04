export const campaign = {
  nonprofitName: 'New World Kids',
  nonprofitUrl: 'https://nwkids.org',
  programName: 'the First 12 project',
  campaignName: 'The New World Kids Lowrider Bike Build',
  shortName: 'Lowrider Bike Build',
  contactEmail: 'info@nwkids.org',
  fiscalSponsorName: 'Humanitarian Social Innovations',
  fiscalSponsorEin: '46-4779591',
  heroHeadline: 'A Seattle mountain bike, rebuilt as a lowrider for the First 12 project.',
  heroSubheadline:
    'Local Pacific Northwest painters, welders, and upholsterers are turning this Rocky Mountain EDGE 24 into a candy-painted custom with a sidecar. When it is finished, we will auction it on Zeffy with zero platform fees to raise $50,000 for New World Kids.',
  affiliationNotice:
    'This campaign is not affiliated with, sponsored by, or endorsed by any professional sports league, team, or rights holder.',
  donationUrl: process.env.NEXT_PUBLIC_DONATION_URL || 'https://fundrazr.com/d2dea1',
  artistApplicationUrl: process.env.NEXT_PUBLIC_ARTIST_APPLICATION_URL || '#build',
  sponsorInquiryUrl: process.env.NEXT_PUBLIC_SPONSOR_INQUIRY_URL || '#build',
  auctionUrl: process.env.NEXT_PUBLIC_AUCTION_URL || '#auction',
  auctionPlatform: 'Zeffy',
  totalGoalUsd: 50000,
  currentRaisedUsd: 0,
  auctionEnabled: true,
  raffleEnabled: false,
  bike360: {
    folder: '/assets/bike/360/',
    amountX: 36,
    indexZeroBase: 3,
    fallbackImage: '/assets/bike/story/current-bike.jpg',
  },
  model: {
    glbPath: '/assets/bike/model/bike.glb',
    usdzPath: '/assets/bike/model/bike.usdz',
  },
} as const;

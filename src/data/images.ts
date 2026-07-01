// Verified stable Unsplash direct URLs (tested HTTP 200).
// Warm, editorial, outdoor / dawn / autumn-field / mountain-morning scenes.
const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`

export const IMAGES = {
  hero: u('1441974231531-c6227db76b6e', 2000),   // misty golden forest at dawn
  manifesto: u('1470071459604-3b5ec3a7fe05', 1400), // fog over autumn valley
  fieldJacket: u('1508672019048-805c876b67e2', 1200), // woman walking in field, warm light
  baseLayer: u('1476611338391-6f395a0ebc7b', 1200),   // soft dawn light on hills
  allSeasonPant: u('1444492417251-9c84a5fa18e0', 1200), // autumn path through trees
  ctaBand: u('1490750967868-88aa4486c946', 2000),   // warm meadow, golden hour
} as const

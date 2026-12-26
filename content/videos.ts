export type Video = { id: string; title: string; note: string };
// The site reads the newest three from YouTube every hour. This list is the fallback,
// and its notes replace YouTube's description for the videos it knows.
export const knownVideos: Video[] = [
  { id: "QBBhLjPzjq4", title: "How Blinkit Delivers So Fast — It's Not the Rider", note: "One midnight Maggi order, a hidden store near your house, and the real final boss: your apartment lift." },
  { id: "wljQVRLyKkE", title: "Accidentally Liked an Old Instagram Photo? Can They Still See It?", note: "The like, the panic, the unlike, and everything that happens in the second between them." },
  { id: "tETPPZ4eWQM", title: "What Really Happens When You Pay Using UPI?", note: "₹20 for chai, and the whole system behind it, from QR scan to bank settlement." },
];

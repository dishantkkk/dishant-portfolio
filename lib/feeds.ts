import { channel } from "@/content/site";
import { knownVideos, type Video } from "@/content/videos";

const decode = (s: string) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, "&");

/** Newest full-length videos (no Shorts), refreshed hourly. Falls back to the known list if YouTube doesn't answer. */
export async function latestVideos(count = 3): Promise<Video[]> {
  try {
    const r = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=UULF${channel.id.slice(2)}`, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(5000) });
    if (!r.ok) throw new Error(String(r.status));
    const videos = (await r.text()).split("<entry>").slice(1).flatMap((e) => {
      const id = e.match(/<yt:videoId>([\w-]{11})</)?.[1], title = e.match(/<title>([^<]+)</)?.[1];
      if (!id || !title) return [];
      const about = decode(e.match(/<media:description>([^<]*)/)?.[1] ?? "").split("\n")[0].trim();
      const known = knownVideos.find((v) => v.id === id);
      return [{ id, title: decode(title), note: known?.note ?? (about.length > 150 ? `${about.slice(0, 147).trimEnd()}…` : about) }];
    });
    return videos.length ? videos.slice(0, count) : knownVideos.slice(0, count);
  } catch { return knownVideos.slice(0, count); }
}

/** Public repository count from GitHub, refreshed daily. */
export async function publicRepos(): Promise<string> {
  try {
    const r = await fetch("https://api.github.com/users/dishantkkk", { next: { revalidate: 86400 }, signal: AbortSignal.timeout(5000) });
    const n = r.ok ? (await r.json()).public_repos : null;
    return typeof n === "number" ? String(n) : "40+";
  } catch { return "40+"; }
}

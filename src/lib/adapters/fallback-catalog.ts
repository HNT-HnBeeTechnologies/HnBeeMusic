import type { TrackSource, UnifiedTrack } from "@/lib/audio/types";
import { upgradeThumbnail } from "@/lib/audio/normalize";

export interface CuratedPlaylist {
  id: string;
  name: string;
  subtitle: string;
  thumbnail: string;
  accentColor: string;
  trackIds: string[];
}

export const FALLBACK_CATALOG: UnifiedTrack[] = [
  {
    id: "sp:4cOdK2wGLETKBW3PvgPWqT",
    title: "Sky High (Audiophile Edition)",
    artist: "Elektronomia",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/TW9d8vYrVFQ/hqdefault.jpg",
      "youtube"
    ),
    duration: 238,
    source: "spotify",
    sourceUrl: "https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT",
    streamUrl: "https://www.youtube.com/watch?v=TW9d8vYrVFQ",
    resolvedSource: "youtube",
  },
  {
    id: "sp:0VjIjW4GlUZAMYd2vXMi3b",
    title: "Heroes Tonight (feat. Johnning)",
    artist: "Janji",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/3nQNiWdeH2Q/hqdefault.jpg",
      "youtube"
    ),
    duration: 208,
    source: "spotify",
    sourceUrl: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b",
    streamUrl: "https://www.youtube.com/watch?v=3nQNiWdeH2Q",
    resolvedSource: "youtube",
  },
  {
    id: "sp:7qiZfU4dY1lWllzX7mPBI3",
    title: "Invincible (Original Mix)",
    artist: "DEAF KEV",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/J2X5mJ3HDYE/hqdefault.jpg",
      "youtube"
    ),
    duration: 273,
    source: "spotify",
    sourceUrl: "https://open.spotify.com/track/7qiZfU4dY1lWllzX7mPBI3",
    streamUrl: "https://www.youtube.com/watch?v=J2X5mJ3HDYE",
    resolvedSource: "youtube",
  },
  {
    id: "sp:2xLMifQCjDGFmkHkpNLD9h",
    title: "Fearless Pt. II (feat. Chris Linton)",
    artist: "Lost Sky",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/S19UcWdOA-I/hqdefault.jpg",
      "youtube"
    ),
    duration: 194,
    source: "spotify",
    sourceUrl: "https://open.spotify.com/track/2xLMifQCjDGFmkHkpNLD9h",
    streamUrl: "https://www.youtube.com/watch?v=S19UcWdOA-I",
    resolvedSource: "youtube",
  },
  {
    id: "yt:K4DyBUG242c",
    title: "On & On (feat. Daniel Levi)",
    artist: "Cartoon, Jéja",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/K4DyBUG242c/hqdefault.jpg",
      "youtube"
    ),
    duration: 208,
    source: "youtube",
    sourceUrl: "https://www.youtube.com/watch?v=K4DyBUG242c",
  },
  {
    id: "yt:jfKfPfyJRdk",
    title: "Lofi Hip Hop Radio — Beats to Relax / Study To",
    artist: "Lofi Girl",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/jfKfPfyJRdk/hqdefault.jpg",
      "youtube"
    ),
    duration: 240,
    source: "youtube",
    sourceUrl: "https://www.youtube.com/watch?v=jfKfPfyJRdk",
  },
  {
    id: "yt:7NOSDKb0HlU",
    title: "Midnight Jazz & Warm Vinyl Crackles",
    artist: "Chillhop Music",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/7NOSDKb0HlU/hqdefault.jpg",
      "youtube"
    ),
    duration: 215,
    source: "youtube",
    sourceUrl: "https://www.youtube.com/watch?v=7NOSDKb0HlU",
  },
  {
    id: "yt:4xDzrJKXOOY",
    title: "Synthwave Radio — Beats to Chill / Game To",
    artist: "Lofi Girl Synthwave",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/4xDzrJKXOOY/hqdefault.jpg",
      "youtube"
    ),
    duration: 268,
    source: "youtube",
    sourceUrl: "https://www.youtube.com/watch?v=4xDzrJKXOOY",
  },
  {
    id: "sc:forss-flickermood",
    title: "Flickermood",
    artist: "Forss",
    thumbnail: upgradeThumbnail(
      "https://i1.sndcdn.com/artworks-000067273316-smsiqx-large.jpg",
      "soundcloud"
    ),
    duration: 214,
    source: "soundcloud",
    sourceUrl: "https://soundcloud.com/forss/flickermood",
  },
  {
    id: "sc:chillhopdotcom-sleepermane-soothe",
    title: "Soothe (Warm Tape Session)",
    artist: "Sleepermane · Chillhop",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/5yx6BWlEVcY/hqdefault.jpg",
      "youtube"
    ),
    duration: 164,
    source: "soundcloud",
    sourceUrl: "https://soundcloud.com/chillhopdotcom/sleepermane-soothe",
  },
  {
    id: "sc:odesza-say-my-name-feat-zyra",
    title: "A Moment Apart (SoundCloud Showcase)",
    artist: "ODESZA",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/bM7SZ5SBzyY/hqdefault.jpg",
      "youtube"
    ),
    duration: 234,
    source: "soundcloud",
    sourceUrl: "https://soundcloud.com/odesza/a-moment-apart",
  },
  {
    id: "sc:thefatrat-unity",
    title: "Unity (Indie Electronic Cut)",
    artist: "TheFatRat",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/n8X9_MgEdCg/hqdefault.jpg",
      "youtube"
    ),
    duration: 249,
    source: "soundcloud",
    sourceUrl: "https://soundcloud.com/thefatrat/thefatrat-unity",
    streamUrl: "https://www.youtube.com/watch?v=n8X9_MgEdCg",
    resolvedSource: "youtube",
  },
  {
    id: "zingmp3:vpop-nnca",
    title: "Nơi Này Có Anh",
    artist: "Sơn Tùng M-TP",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/FN7ALfpGxiI/hqdefault.jpg",
      "youtube"
    ),
    duration: 260,
    source: "zingmp3",
    sourceUrl: "https://zingmp3.vn/tim-kiem/tat-ca?q=Noi+Nay+Co+Anh+Son+Tung+M-TP",
    streamUrl: "https://www.youtube.com/watch?v=FN7ALfpGxiI",
    resolvedSource: "youtube",
  },
  {
    id: "zingmp3:vpop-dlttad",
    title: "Đừng Làm Trái Tim Anh Đau",
    artist: "Sơn Tùng M-TP",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/abPmZCZZrFA/hqdefault.jpg",
      "youtube"
    ),
    duration: 279,
    source: "zingmp3",
    sourceUrl: "https://zingmp3.vn/tim-kiem/tat-ca?q=Dung+Lam+Trai+Tim+Anh+Dau+Son+Tung+M-TP",
    streamUrl: "https://www.youtube.com/watch?v=abPmZCZZrFA",
    resolvedSource: "youtube",
  },
  {
    id: "zingmp3:vpop-nangtho",
    title: "Nàng Thơ",
    artist: "Hoàng Dũng",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/Zzn9-ATB9aU/hqdefault.jpg",
      "youtube"
    ),
    duration: 254,
    source: "zingmp3",
    sourceUrl: "https://zingmp3.vn/tim-kiem/tat-ca?q=Nang+Tho+Hoang+Dung",
    streamUrl: "https://www.youtube.com/watch?v=Zzn9-ATB9aU",
    resolvedSource: "youtube",
  },
  {
    id: "zingmp3:vpop-chimsa",
    title: "Chìm Sâu (feat. Trung Trần)",
    artist: "RPT MCK",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/Yw9Ra2UiVLw/hqdefault.jpg",
      "youtube"
    ),
    duration: 157,
    source: "zingmp3",
    sourceUrl: "https://zingmp3.vn/tim-kiem/tat-ca?q=Chim+Sau+RPT+MCK",
    streamUrl: "https://www.youtube.com/watch?v=Yw9Ra2UiVLw",
    resolvedSource: "youtube",
  },
  {
    id: "nhaccuatui:vpop-ctcht",
    title: "Chúng Ta Của Hiện Tại",
    artist: "Sơn Tùng M-TP",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/psZ1g9fMfeo/hqdefault.jpg",
      "youtube"
    ),
    duration: 301,
    source: "nhaccuatui",
    sourceUrl: "https://www.nhaccuatui.com/bai-hat/chung-ta-cua-hien-tai-son-tung-m-tp.html",
    streamUrl: "https://www.youtube.com/watch?v=psZ1g9fMfeo",
    resolvedSource: "youtube",
  },
  {
    id: "nhaccuatui:vpop-bigcityboi",
    title: "Bigcityboi",
    artist: "Binz, Touliver",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/jgZkrA8E5do/hqdefault.jpg",
      "youtube"
    ),
    duration: 202,
    source: "nhaccuatui",
    sourceUrl: "https://www.nhaccuatui.com/bai-hat/bigcityboi-binz-ft-touliver.html",
    streamUrl: "https://www.youtube.com/watch?v=jgZkrA8E5do",
    resolvedSource: "youtube",
  },
  {
    id: "nhaccuatui:vpop-tinhdau",
    title: "Tại Vì Sao",
    artist: "RPT MCK",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/U0VR1e9b9oY/hqdefault.jpg",
      "youtube"
    ),
    duration: 203,
    source: "nhaccuatui",
    sourceUrl: "https://www.nhaccuatui.com/bai-hat/tai-vi-sao-rpt-mck.html",
    streamUrl: "https://www.youtube.com/watch?v=U0VR1e9b9oY",
    resolvedSource: "youtube",
  },
  {
    id: "nhaccuatui:vpop-lactroi",
    title: "Lạc Trôi",
    artist: "Sơn Tùng M-TP",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/Llw9Q6akRo4/hqdefault.jpg",
      "youtube"
    ),
    duration: 233,
    source: "nhaccuatui",
    sourceUrl: "https://www.nhaccuatui.com/bai-hat/lac-troi-son-tung-m-tp.html",
    streamUrl: "https://www.youtube.com/watch?v=Llw9Q6akRo4",
    resolvedSource: "youtube",
  },
  {
    id: "apple_music:curated-mortals",
    title: "Mortals (feat. Laura Brehm)",
    artist: "Warriyo",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/yJg-Y5byMMw/hqdefault.jpg",
      "youtube"
    ),
    duration: 230,
    source: "apple_music",
    sourceUrl: "https://music.apple.com/search?term=Warriyo+Mortals",
    streamUrl: "https://www.youtube.com/watch?v=yJg-Y5byMMw",
    resolvedSource: "youtube",
  },
  {
    id: "apple_music:curated-spectre",
    title: "Spectre",
    artist: "Alan Walker",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/AOeY-nDp7hI/hqdefault.jpg",
      "youtube"
    ),
    duration: 230,
    source: "apple_music",
    sourceUrl: "https://music.apple.com/search?term=Alan+Walker+Spectre",
    streamUrl: "https://www.youtube.com/watch?v=AOeY-nDp7hI",
    resolvedSource: "youtube",
  },
  {
    id: "apple_music:curated-fade",
    title: "Fade (Lossless Mix)",
    artist: "Alan Walker",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/bM7SZ5SBzyY/hqdefault.jpg",
      "youtube"
    ),
    duration: 264,
    source: "apple_music",
    sourceUrl: "https://music.apple.com/search?term=Alan+Walker+Fade",
    streamUrl: "https://www.youtube.com/watch?v=bM7SZ5SBzyY",
    resolvedSource: "youtube",
  },
  {
    id: "apple_music:curated-blank",
    title: "Blank",
    artist: "Disfigure",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/p7ZsBPK656s/hqdefault.jpg",
      "youtube"
    ),
    duration: 209,
    source: "apple_music",
    sourceUrl: "https://music.apple.com/search?term=Disfigure+Blank",
    streamUrl: "https://www.youtube.com/watch?v=p7ZsBPK656s",
    resolvedSource: "youtube",
  },
  {
    id: "audius:curated-symbolism",
    title: "Symbolism",
    artist: "Electro-Light",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/__CRWE-L45k/hqdefault.jpg",
      "youtube"
    ),
    duration: 291,
    source: "audius",
    sourceUrl: "https://audius.co/search/Electro-Light%20Symbolism",
    streamUrl: "https://www.youtube.com/watch?v=__CRWE-L45k",
    resolvedSource: "youtube",
  },
  {
    id: "audius:curated-my-heart",
    title: "My Heart",
    artist: "Different Heaven & EH!DE",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/jK2aIUmmdP4/hqdefault.jpg",
      "youtube"
    ),
    duration: 267,
    source: "audius",
    sourceUrl: "https://audius.co/search/Different%20Heaven%20My%20Heart",
    streamUrl: "https://www.youtube.com/watch?v=jK2aIUmmdP4",
    resolvedSource: "youtube",
  },
  {
    id: "audius:curated-why-we-lose",
    title: "Why We Lose (feat. Coleman Trapp)",
    artist: "Cartoon, Jéja",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/zyXmsVwZqX4/hqdefault.jpg",
      "youtube"
    ),
    duration: 213,
    source: "audius",
    sourceUrl: "https://audius.co/search/Cartoon%20Why%20We%20Lose",
    streamUrl: "https://www.youtube.com/watch?v=zyXmsVwZqX4",
    resolvedSource: "youtube",
  },
  {
    id: "audius:curated-energy",
    title: "Energy",
    artist: "Elektronomia",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/fzNMd3Tu1Zw/hqdefault.jpg",
      "youtube"
    ),
    duration: 200,
    source: "audius",
    sourceUrl: "https://audius.co/search/Elektronomia%20Energy",
    streamUrl: "https://www.youtube.com/watch?v=fzNMd3Tu1Zw",
    resolvedSource: "youtube",
  },
];

const PLATFORM_INTERLEAVE_ORDER: readonly TrackSource[] = [
  "spotify",
  "youtube",
  "zingmp3",
  "soundcloud",
  "nhaccuatui",
  "apple_music",
  "audius",
];

export function getInterleavedCuratedCatalog(
  sourceCatalog: UnifiedTrack[] = FALLBACK_CATALOG
): UnifiedTrack[] {
  const buckets = new Map<TrackSource, UnifiedTrack[]>();
  for (const src of PLATFORM_INTERLEAVE_ORDER) {
    buckets.set(src, []);
  }
  for (const track of sourceCatalog) {
    const bucket = buckets.get(track.source);
    if (bucket) bucket.push(track);
  }

  const interleaved: UnifiedTrack[] = [];
  let round = 0;
  let added = true;
  while (added) {
    added = false;
    for (const src of PLATFORM_INTERLEAVE_ORDER) {
      const bucket = buckets.get(src);
      if (bucket && round < bucket.length) {
        interleaved.push(bucket[round]);
        added = true;
      }
    }
    round += 1;
  }

  return interleaved;
}

export function getCuratedFallbackBySource(
  source: "all" | TrackSource,
  sourceCatalog: UnifiedTrack[] = FALLBACK_CATALOG
): UnifiedTrack[] {
  if (source === "all") {
    return getInterleavedCuratedCatalog(sourceCatalog);
  }
  return sourceCatalog.filter((t) => t.source === source);
}

export const CURATED_PLAYLISTS: CuratedPlaylist[] = [
  {
    id: "pl-audiophile-night",
    name: "Late Night Audiophile",
    subtitle: "Warm vinyl, synthwave & ambient",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/4xDzrJKXOOY/hqdefault.jpg",
      "youtube"
    ),
    accentColor: "#FF0000",
    trackIds: ["yt:4xDzrJKXOOY", "yt:7NOSDKb0HlU", "yt:jfKfPfyJRdk"],
  },
  {
    id: "pl-spotify-mapped",
    name: "Spotify Hi-Res Bridge",
    subtitle: "Spotify metadata → full audio",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/TW9d8vYrVFQ/hqdefault.jpg",
      "youtube"
    ),
    accentColor: "#1DB954",
    trackIds: [
      "sp:4cOdK2wGLETKBW3PvgPWqT",
      "sp:0VjIjW4GlUZAMYd2vXMi3b",
      "sp:7qiZfU4dY1lWllzX7mPBI3",
    ],
  },
  {
    id: "pl-soundcloud-digs",
    name: "SoundCloud Underground",
    subtitle: "Indie beats & chillhop cuts",
    thumbnail: upgradeThumbnail(
      "https://i.ytimg.com/vi/5yx6BWlEVcY/hqdefault.jpg",
      "youtube"
    ),
    accentColor: "#FF5500",
    trackIds: [
      "sc:forss-flickermood",
      "sc:chillhopdotcom-sleepermane-soothe",
      "sc:odesza-say-my-name-feat-zyra",
    ],
  },
];

export const SAMPLE_LYRICS: Record<string, string[]> = {
  "sp:0VjIjW4GlUZAMYd2vXMi3b": [
    "I'm walking alone, the streets are empty",
    "The only thing I can see is my own silhouette",
    "I'm getting stronger, step by step",
    "The clock is ticking but there's no time for regrets",
    "I've been flying from town to town",
    "From London to Taiwan",
    "I've been all around the globe",
    "Trying to protect your soul",
    "We are heroes tonight",
    "We will fly above the sky",
    "We are heroes tonight, yeah",
  ],
  "yt:K4DyBUG242c": [
    "Hold me close 'til I get up",
    "Time is barely on our side",
    "I don't wanna waste what's left",
    "The storms we chase are leading us",
    "And love is all we'll ever trust, yeah",
    "No, I don't wanna waste what's left",
    "And on and on we'll go",
    "Through the wastelands, through the highways",
    "'Til my shadow turns to sun rays",
  ],
};

export function searchFallbackCatalog(
  query: string,
  sourceFilter?: "all" | UnifiedTrack["source"]
): UnifiedTrack[] {
  const q = query.trim().toLowerCase();
  const base =
    !q && (!sourceFilter || sourceFilter === "all")
      ? getInterleavedCuratedCatalog(FALLBACK_CATALOG)
      : FALLBACK_CATALOG;
  return base.filter((track) => {
    if (sourceFilter && sourceFilter !== "all" && track.source !== sourceFilter) {
      return false;
    }
    if (!q) return true;
    return (
      track.title.toLowerCase().includes(q) ||
      track.artist.toLowerCase().includes(q) ||
      track.source.toLowerCase().includes(q)
    );
  });
}

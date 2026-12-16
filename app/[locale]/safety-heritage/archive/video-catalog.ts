import { archiveVideoGroups } from "@/lib/flying-archive";
import { siteImage } from "@/lib/site-image";

export type GalleryVideo = {
  url: string;
  title: string;
  collection: string;
  playerSrc: string;
  poster: string;
  platform: "YouTube" | "Facebook" | "Vimeo";
};

const vimeoPosters: Record<string, string> = {
  "41993152": "video-thumbnails/dreams-and-realities.webp",
};

export function vimeoVideo(id: string, title: string, collection: string): GalleryVideo {
  return {
    title, collection, platform: "Vimeo",
    url: `https://vimeo.com/${id}`,
    playerSrc: `https://player.vimeo.com/video/${id}?autoplay=1&playsinline=1&dnt=1`,
    poster: siteImage(vimeoPosters[id] ?? `video-thumbnails/vimeo-${id}.jpg`),
  };
}

export function getVideoCollections(locale: "es" | "en") {
  return archiveVideoGroups.map(group => {
    const collection = group.title[locale];
    const videos = group.videos.map((video): GalleryVideo => {
      const url = new URL(video.url);
      const info = { url: video.url, title: video.label[locale], collection };
      if (url.hostname === "vimeo.com") {
        return vimeoVideo(url.pathname.slice(1), info.title, collection);
      }
      const youtubeId = url.hostname === "youtu.be" ? url.pathname.slice(1)
        : url.pathname.startsWith("/shorts/") ? url.pathname.split("/")[2]
        : url.searchParams.get("v");
      if (youtubeId) {
        return {
          ...info, platform: "YouTube",
          playerSrc: `https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&playsinline=1&rel=0&hl=${locale}`,
          poster: siteImage(`video-thumbnails/${youtubeId}.jpg`),
        };
      }
      return {
        ...info, platform: "Facebook",
        playerSrc: `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(video.url)}&show_text=false&autoplay=true`,
        poster: siteImage(video.poster ?? "archive/dawn.webp"),
      };
    });
    return { id: group.id, title: collection, videos };
  });
}

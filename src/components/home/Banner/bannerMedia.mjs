export const APPROVED_VIDEO = "/images/banner.mp4";
const VIDEO_FILE = /\.(mp4|webm|mov)(?:[?#]|$)/i;

/**
 * What the banner shows: the CMS film, then the CMS picture, then the approved film.
 * @param {{ media?: string | null, type?: string | null, image?: string | null, poster?: string | null }} source
 * @returns {{ type: "video" | "image", src: string, poster: string | null }}
 */
export function bannerMedia({ media, type, image, poster }) {
  const isVideo = (/** @type {string | null | undefined} */ src) => !!src && VIDEO_FILE.test(src);
  if (media && (/video/i.test(type ?? "") || isVideo(media))) return { type: "video", src: media, poster: poster || (isVideo(image) ? null : image) || null };
  const picture = media || image;
  if (picture) return isVideo(picture) ? { type: "video", src: picture, poster: poster || null } : { type: "image", src: picture, poster: null };
  return { type: "video", src: APPROVED_VIDEO, poster: poster || null };
}

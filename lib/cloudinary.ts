const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || 'dkmjguzvx';

export function cloudinaryUrl(publicId: string, width?: number, quality: number | string = 95): string {
  if (!publicId) return '';
  const cleanId = publicId.replace(/^v\d+\//, '');
  const transforms = [`q_${quality}`];
  if (width) transforms.push(`w_${width}`);
  // No usamos f_auto para mantener formato original (evita compresión extra)
  const transformString = transforms.join(',');
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transformString}/${cleanId}`;
}

export function cloudinaryOgUrl(publicId: string): string {
  if (!publicId) return '';
  const cleanId = publicId.replace(/^v\d+\//, '');
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/c_fill,g_auto,w_1200,h_630,q_auto,f_jpg/${cleanId}`;
}

// Photo delivery is separate from logos and other existing artwork.
export function cloudinaryPhotoUrl(publicId: string, width: number, aspectRatio?: string, gravity: PhotoGravity = 'center'): string {
  const cleanId = publicId.replace(/^v\d+\//, '');
  const imageWidth = Math.min(3840, Math.max(1, Math.round(width)));
  const resize = aspectRatio
    ? `c_fill,g_${gravity},ar_${aspectRatio},w_${imageWidth}`
    : `c_limit,w_${imageWidth}`;
  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${resize}/f_auto,q_auto:good/${cleanId}`;
}

export type PhotoGravity = 'center' | 'faces' | `xy_center,x_${number},y_${number}`;

// Cover and poster may be omitted in the monthly catalog. Cloudinary can render
// the first video frame as an image without sending video bytes to the homepage.
type StoryMedia = { image?: string; video?: string };
type StoryImageSize = 'cover' | 'viewer';

export function storyImageUrl(media: StoryMedia, size: StoryImageSize): string {
  const id = media.image ?? media.video;
  if (!id) throw new Error('La pantalla necesita una imagen o un video.');
  const asset = id.split('/').map(encodeURIComponent).join('/');
  const resize = size === 'cover' ? 'c_fill,g_center,w_144,h_144' : 'c_limit,w_960,h_1440';
  const quality = size === 'cover' ? 'q_auto:eco' : 'q_auto:good';
  const base = `https://res.cloudinary.com/${CLOUD_NAME}`;
  return media.image
    ? `${base}/image/upload/${resize}/${quality},f_auto/${asset}`
    : `${base}/video/upload/so_0/${resize}/${quality}/${asset}.jpg`;
}

export function storyVideoUrl(id: string): string {
  const asset = id.split('/').map(encodeURIComponent).join('/');
  return `https://res.cloudinary.com/${CLOUD_NAME}/video/upload/c_limit,w_720,h_1280/q_auto:good,vc_h264,ac_none/${asset}.mp4`;
}

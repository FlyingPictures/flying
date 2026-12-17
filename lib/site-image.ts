const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "dkmjguzvx";

export function siteImage(path: string) {
  return `https://res.cloudinary.com/${cloudName}/image/upload/flying-pictures/site/${path}`;
}

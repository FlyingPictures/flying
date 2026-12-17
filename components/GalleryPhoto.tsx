"use client";

import Image, { getImageProps, type ImageLoaderProps } from "next/image";
import { useState } from "react";
import { cloudinaryPhotoUrl } from "@/lib/cloudinary";

function assetId(src: string) {
  const marker = "/image/upload/";
  const start = src.indexOf(marker);
  return start === -1 ? src : src.slice(start + marker.length);
}

export function galleryPhotoLoader({ src, width }: ImageLoaderProps) {
  return cloudinaryPhotoUrl(assetId(src), width);
}

export function galleryThumbnail(src: string) {
  return cloudinaryPhotoUrl(assetId(src), 160);
}

type Props = {
  src: string;
  alt: string;
  next: string;
  preview?: string;
  fill?: boolean;
  sizes?: string;
  className?: string;
};

export function GalleryPhoto({ src, alt, next, preview, fill, sizes = "100vw", className }: Props) {
  const [loaded, setLoaded] = useState(false);
  const dimensions = fill ? { fill: true } : { width: 1920, height: 1440 };
  const background = loaded ? undefined : {
    backgroundImage: `url("${preview || galleryThumbnail(src)}")`,
    backgroundSize: "contain", backgroundPosition: "center", backgroundRepeat: "no-repeat",
  };

  function prepareNext() {
    setLoaded(true);
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (next === src || connection?.saveData || connection?.effectiveType?.endsWith("2g")) return;

    // Use the same candidates as the open viewer, including on high-density screens.
    const { props } = getImageProps({ src: next, alt: "", width: 1920, height: 1440, sizes: "100vw", loader: galleryPhotoLoader });
    const image = new window.Image();
    image.fetchPriority = "low";
    image.sizes = props.sizes ?? "100vw";
    image.srcset = props.srcSet ?? "";
    image.src = props.src;
  }

  return <Image {...dimensions} src={src} loader={galleryPhotoLoader} alt={alt} sizes={sizes} className={className}
    loading="eager" fetchPriority="high" style={background} onLoad={prepareNext}/>;
}

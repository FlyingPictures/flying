'use client';

import Image, { type ImageLoaderProps } from 'next/image';
import type { CSSProperties } from 'react';
import { cloudinaryPhotoUrl, type PhotoGravity } from '@/lib/cloudinary';

interface CloudinaryPhotoProps {
  publicId: string;
  alt: string;
  fill: true;
  sizes: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
  aspectRatio?: string;
  gravity?: PhotoGravity;
}

/** Let the browser choose a CDN rendition without a second image encoder. */
export function CloudinaryPhoto({ publicId, alt, aspectRatio, gravity, priority = false, ...props }: CloudinaryPhotoProps) {
  const loader = ({ src, width }: ImageLoaderProps) => cloudinaryPhotoUrl(src, width, aspectRatio, gravity);

  return <Image {...props} alt={alt} src={publicId} loader={loader} priority={priority} />;
}

import Image from "next/image";
import { SITE_LOGO_URL } from "@/lib/site-config";

export function BrandLogo({ className, priority = false }: { className: string; priority?: boolean }) {
  return (
    <Image src={SITE_LOGO_URL} alt="Flying Pictures México" width={123} height={155}
      unoptimized priority={priority} className={className} />
  );
}

import Image from "next/image";
import { siteImage } from "@/lib/site-image";

export function CameronBalloonsLogo({ className }: { className: string }) {
  return (
    <Image
      src={siteImage("cameron-balloons.png")}
      width={322}
      height={136}
      alt="Cameron Balloons"
      unoptimized
      className={`h-auto shrink-0 ${className}`}
    />
  );
}

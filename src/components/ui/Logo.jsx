import Image from "next/image";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";
import profile from "@/assets/profile/ashik.png";

/** Round profile-photo avatar with a gradient ring (used as the site logo). */
export function Logo({ size = 36, className, priority = false }) {
  return (
    <span
      style={{ width: size, height: size }}
      className={cn(
        "inline-block shrink-0 rounded-full bg-gradient-to-br from-primary via-primary-2 to-accent p-[2px]",
        "shadow-[0_0_0_0_var(--primary)] transition-[transform,box-shadow] duration-300",
        "motion-safe:hover:scale-105 hover:shadow-[0_0_18px_0_var(--primary)]",
        className,
      )}
    >
      <Image
        src={profile}
        alt={site.name}
        width={size}
        height={size}
        priority={priority}
        sizes={`${size}px`}
        className="h-full w-full rounded-full bg-bg object-cover object-[50%_20%]"
      />
    </span>
  );
}

import type { ComponentProps } from "react";
import { cloudinaryUrl, isCloudinaryUrl } from "@/lib/cloudinary";

const WIDTHS = [384, 640, 828, 1080, 1200, 1920];

type CloudinaryImageProps = Omit<ComponentProps<"img">, "src" | "srcSet"> & {
  src: string;
  alt: string;
};

/** Responsive Cloudinary image; replaces `CldImage`, which requires Next.js. */
export function CloudinaryImage({ src, alt, ...props }: CloudinaryImageProps) {
  const optimized = isCloudinaryUrl(src);

  return (
    <img
      loading="lazy"
      decoding="async"
      {...props}
      alt={alt}
      srcSet={
        optimized
          ? WIDTHS.map((w) => `${cloudinaryUrl(src, w)} ${w}w`).join(", ")
          : undefined
      }
      src={optimized ? cloudinaryUrl(src, 1200) : src}
    />
  );
}

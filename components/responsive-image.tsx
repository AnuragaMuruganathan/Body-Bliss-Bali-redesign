import manifest from "@/lib/image-manifest.json";
import { IMAGE_VERSION } from "@/lib/image-version";
import type { ImageName } from "@/lib/site-data";

type ResponsiveImageProps = {
  name: ImageName;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
  eager?: boolean;
};

export function ResponsiveImage({
  name,
  alt,
  sizes,
  className,
  priority = false,
  eager = false,
}: ResponsiveImageProps) {
  const image = manifest[name];
  const srcSet = (format: "avif" | "webp") =>
    image.widths
      .map(
        (width) =>
          `/images/${name}-${width}.${format}?v=${IMAGE_VERSION} ${width}w`,
      )
      .join(", ");
  const fallbackWidth = image.widths[image.widths.length - 1];

  return (
    <picture
      className={`responsive-picture${className ? ` ${className}` : ""}`}
      style={{ backgroundImage: `url("${image.placeholder}")` }}
    >
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
      <img
        src={`/images/${name}-${fallbackWidth}.webp?v=${IMAGE_VERSION}`}
        alt={alt}
        width={image.width}
        height={image.height}
        loading={priority || eager ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : eager ? "low" : "auto"}
        decoding="async"
      />
    </picture>
  );
}

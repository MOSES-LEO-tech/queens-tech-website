import { cn } from "@/lib/utils";

type Props = {
  label?: string;
  ratio?: string; // e.g. "16/9", "4/5"
  className?: string;
  rounded?: boolean;
  src?: string;
  srcSet?: string;
  sizes?: string;
  video?: string;
  alt?: string;
};

function unsplashSrcSet(id: string) {
  // Generate responsive srcset for Unsplash images at common breakpoints
  return [
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=400&q=80 400w`,
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80 800w`,
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=80 1200w`,
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=80 1600w`,
  ].join(", ");
}

export function Placeholder({
  label = "IMAGE",
  ratio = "16/9",
  className,
  rounded = true,
  src,
  srcSet,
  sizes,
  video,
  alt,
}: Props) {
  // Auto-generate srcset for Unsplash images
  const isUnsplash = src?.includes("images.unsplash.com");
  const unstashId = isUnsplash ? src!.match(/photo-[\w-]+/) : null;
  const resolvedSrcSet = srcSet ?? (unstashId ? unsplashSrcSet(unstashId[0]) : undefined);
  const resolvedSizes = sizes ?? (isUnsplash || resolvedSrcSet ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" : undefined);

  // Wrapper for aspect ratio
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-[oklch(0.92_0.004_90)] text-ink-muted",
        rounded && "rounded-md",
        className,
      )}
      style={{ aspectRatio: ratio.replace("/", " / ") }}
    >
      {video ? (
        <video
          src={video}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : src ? (
        <img
          src={src}
          srcSet={resolvedSrcSet}
          sizes={resolvedSizes}
          alt={alt ?? label}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <>
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                "repeating-linear-gradient(45deg, transparent 0 18px, oklch(0.88 0.005 90) 18px 19px)",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-eyebrow font-mono text-[0.7rem]">{`{{${label}}}`}</span>
          </div>
        </>
      )}
    </div>
  );
}

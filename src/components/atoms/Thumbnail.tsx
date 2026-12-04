interface ThumbnailProps {
  src: string;
  alt: string;
}

export const Thumbnail = ({ src, alt }: ThumbnailProps) => (
  <img
    src={src}
    alt={alt}
    className="w-16 h-16 rounded-md object-cover flex-shrink-0 bg-zinc-700"
  />
);
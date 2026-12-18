type Props = {
  name: string;
  widths: number[];
  width: number;
  height: number;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

/** Slika u AVIF i WebP formatu, pregledač bira veličinu prema ekranu. */
export function Pic({ name, widths, width, height, alt, sizes, className, priority }: Props) {
  const set = (type: string) => widths.map((w) => `/img/${name}-${w}.${type} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        className={className}
        src={`/img/${name}-${widths[widths.length - 1]}.webp`}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
      />
    </picture>
  );
}

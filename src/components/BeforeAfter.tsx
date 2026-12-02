import { useState } from "react";

/**
 * Side-by-side "antes / después" comparison.
 * The "después" picture is an AI simulation built from a stock photo, so it is labelled as such.
 */
export function BeforeAfter({
  before,
  after,
  caption,
  aspect = "aspect-[3/4]",
  stacked = false,
}: {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  caption: string;
  /** Tailwind aspect class for both pictures. */
  aspect?: string;
  /** Show the pictures one above the other (better for landscape photos). */
  stacked?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  const items = [
    { ...before, label: "Antes" },
    { ...after, label: "Después" },
  ];
  return (
    <figure>
      <div className={`grid gap-3 ${stacked ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-1" : "grid-cols-2"}`}>
        {items.map((item) => (
          <div key={item.label} className="relative">
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className={`${aspect} w-full rounded-xl border border-border object-cover`}
            />
            <span
              className={`absolute left-2 top-2 rounded-md px-2.5 py-1 text-xs font-bold ${
                item.label === "Después"
                  ? "bg-amber text-amber-foreground"
                  : "bg-background/90 text-foreground"
              }`}
            >
              {item.label}
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-2 text-xs text-muted-foreground">{caption}</figcaption>
    </figure>
  );
}

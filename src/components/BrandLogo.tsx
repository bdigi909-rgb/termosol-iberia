import { useState } from "react";
import { Home } from "lucide-react";

export function BrandLogo({ footer = false }: { footer?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <span
      className={
        footer
          ? "inline-flex max-w-full flex-col items-start rounded-full bg-background px-5 py-3 text-navy"
          : "inline-flex min-w-0 items-center bg-background text-navy"
      }
    >
      {!failed && (
        <img
          src="/logo-horizontal.png"
          alt="Termosol Iberia — Renovación Energética & Naturaleza"
          height={footer ? 40 : 56}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`${footer ? "h-10" : "h-11 md:h-14"} max-w-full object-contain ${loaded ? "block" : "hidden"}`}
        />
      )}
      {!loaded && (
        <span className="flex items-center gap-2 font-display text-lg font-bold">
          <Home className="h-5 w-5 shrink-0 text-leaf" aria-hidden="true" />
          <span>{footer ? "Termosol Iberia S.L." : "Termosol Iberia"}</span>
        </span>
      )}
      {footer && (
        <span className="mt-1 text-xs text-muted-foreground">
          Renovación Energética &amp; Naturaleza
        </span>
      )}
    </span>
  );
}

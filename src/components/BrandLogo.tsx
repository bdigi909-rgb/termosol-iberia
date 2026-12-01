import { useState } from "react";
import { Home } from "lucide-react";

export function BrandLogo({ footer = false }: { footer?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <span
      className={
        footer
          ? "inline-flex max-w-full items-center rounded-full bg-background px-4 py-2 text-navy"
          : "inline-flex min-w-0 items-center text-navy"
      }
    >
      {!failed && (
        <img
          src="/logo-horizontal.png"
          alt="Termosol Iberia — Renovación Energética & Naturaleza"
          height={footer ? 40 : 48}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`${footer ? "h-10" : "h-12"} max-w-full object-contain ${loaded ? "block" : "hidden"}`}
        />
      )}
      {!loaded && (
        <span className="flex items-center gap-2 font-display text-lg font-bold">
          <Home className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{footer ? "Termosol Iberia S.L." : "Termosol Iberia"}</span>
        </span>
      )}
    </span>
  );
}

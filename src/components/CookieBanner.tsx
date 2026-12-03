import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Purpose } from "@/lib/consent";

const PURPOSES: Purpose[] = ["analytics", "advertising"];
export const OPEN_COOKIE_SETTINGS_EVENT = "open-cookie-settings";

export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS_EVENT));
}

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [advertisingEnabled, setAdvertisingEnabled] = useState(false);
  const [gpcActive, setGpcActive] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const syncState = () => {
    const gpc =
      typeof navigator !== "undefined" &&
      (navigator as unknown as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
    setGpcActive(gpc);
    setAnalyticsEnabled(!gpc && readChoice("analytics") === "granted");
    setAdvertisingEnabled(!gpc && readChoice("advertising") === "granted");
  };

  useEffect(() => {
    syncState();
    let active = true;
    void needsAnswer(PURPOSES).then((needed) => {
      if (active && needed) setShowBanner(true);
    });
    const unsub = onConsentChange(() => {
      syncState();
    });
    const onOpenSettings = () => {
      syncState();
      setShowSettings(true);
      setShowBanner(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpenSettings);
    return () => {
      active = false;
      unsub();
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, onOpenSettings);
    };
  }, []);

  useEffect(() => {
    if (showBanner) {
      panelRef.current?.focus();
    }
  }, [showBanner, showSettings]);

  if (!showBanner) return null;

  const handleAcceptAll = () => {
    saveChoices({ analytics: "granted", advertising: "granted" });
    setShowBanner(false);
    setShowSettings(false);
  };

  const handleRejectAll = () => {
    saveChoices({ analytics: "denied", advertising: "denied" });
    setShowBanner(false);
    setShowSettings(false);
  };

  const handleSaveSettings = () => {
    saveChoices({
      analytics: analyticsEnabled ? "granted" : "denied",
      advertising: advertisingEnabled ? "granted" : "denied",
    });
    setShowBanner(false);
    setShowSettings(false);
  };

  return (
    <aside
      ref={panelRef}
      tabIndex={-1}
      role="region"
      aria-label="Preferencias de privacidad"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-lg border border-border bg-card p-5 text-card-foreground shadow-lg outline-none sm:inset-x-6"
    >
      {!showSettings ? (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-foreground">
            Contamos visitas sin cookies. Si aceptas, también medimos clics y la eficacia de
            nuestros anuncios en Facebook e Instagram (píxel de Meta). Consulta nuestra{" "}
            <Link
              to="/privacidad"
              className="underline underline-offset-2 hover:text-muted-foreground"
            >
              Política de privacidad
            </Link>
            .
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleAcceptAll}
              className="flex-1 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground transition-opacity hover:opacity-90 sm:flex-none"
            >
              Aceptar todo
            </button>
            <button
              type="button"
              onClick={handleRejectAll}
              className="flex-1 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-navy-foreground transition-opacity hover:opacity-90 sm:flex-none"
            >
              Rechazar todo
            </button>
            <button
              type="button"
              onClick={() => {
                syncState();
                setShowSettings(true);
              }}
              className="w-full rounded-md border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-surface-soft sm:ml-auto sm:w-auto"
            >
              Configurar cookies
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-base font-semibold text-foreground">Configuración de cookies</h2>
            <button
              type="button"
              onClick={() => {
                setShowSettings(false);
                setShowBanner(false);
              }}
              className="text-sm text-muted-foreground underline underline-offset-2 hover:text-foreground"
            >
              Cerrar
            </button>
          </div>

          {gpcActive && (
            <p className="rounded-md bg-surface-soft px-3 py-2 text-xs text-foreground">
              Tu navegador tiene activada la señal de privacidad (Global Privacy Control), por lo
              que la analítica y la publicidad permanecen desactivadas.
            </p>
          )}

          <div className="divide-y divide-border rounded-md border border-border">
            <div className="flex items-center justify-between gap-4 p-3">
              <div>
                <p className="text-sm font-medium text-foreground">Necesarias</p>
                <p className="text-xs text-muted-foreground">
                  Imprescindibles para el funcionamiento básico del sitio. Siempre activas.
                </p>
              </div>
              <span className="shrink-0 text-xs font-medium text-muted-foreground">
                Siempre activas
              </span>
            </div>

            <div className="flex items-center justify-between gap-4 p-3">
              <div>
                <label htmlFor="consent-analytics" className="text-sm font-medium text-foreground">
                  Analítica, proporcionada por Lovable
                </label>
                <p className="text-xs text-muted-foreground">
                  Mide clics en botones y enlaces para mejorar la página.
                </p>
              </div>
              <input
                id="consent-analytics"
                type="checkbox"
                disabled={gpcActive}
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                className="h-4 w-4 shrink-0 accent-navy disabled:opacity-50"
              />
            </div>

            <div className="flex items-center justify-between gap-4 p-3">
              <div>
                <label
                  htmlFor="consent-advertising"
                  className="text-sm font-medium text-foreground"
                >
                  Publicidad, píxel de Meta (Facebook e Instagram)
                </label>
                <p className="text-xs text-muted-foreground">
                  Mide qué anuncios generan solicitudes para mostrar nuestra publicidad a personas
                  interesadas.
                </p>
              </div>
              <input
                id="consent-advertising"
                type="checkbox"
                disabled={gpcActive}
                checked={advertisingEnabled}
                onChange={(e) => setAdvertisingEnabled(e.target.checked)}
                className="h-4 w-4 shrink-0 accent-navy disabled:opacity-50"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={handleRejectAll}
              className="rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface-soft"
            >
              Rechazar todo
            </button>
            <button
              type="button"
              onClick={handleSaveSettings}
              disabled={gpcActive}
              className="rounded-md bg-navy px-4 py-2 text-sm font-semibold text-navy-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              Guardar preferencias
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}

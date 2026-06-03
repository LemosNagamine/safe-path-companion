import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Loader2, MapPin } from "lucide-react";
import { fetchRoute, type LngLat, type RouteResult } from "@/lib/routing";
import { safetyStore } from "@/lib/safety-store";

type Props = {
  start: LngLat | null;
  end: LngLat | null;
  onRouteReady?: (r: RouteResult) => void;
  progress?: number;
  alert?: boolean;
};

const STYLE_URL = "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";
const SRC = "frida-route";
const LAYER_CASE = "frida-route-casing";
const LAYER_LINE = "frida-route-line";

export function StreetMap({ start, end, onRouteReady, progress = 0, alert = false }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const ro = useRef<ResizeObserver | null>(null);
  const mA = useRef<maplibregl.Marker | null>(null);
  const mB = useRef<maplibregl.Marker | null>(null);
  const mM = useRef<maplibregl.Marker | null>(null);
  const mZ = useRef<maplibregl.Marker[]>([]);

  const [route, setRoute] = useState<RouteResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const c = box.current;
    if (!c || map.current) return;
    let fid = 0;
    const boot = () => {
      if (map.current) return;
      const { width, height } = c.getBoundingClientRect();
      if (width < 40 || height < 40) {
        fid = window.requestAnimationFrame(boot);
        return;
      }
      const m = new maplibregl.Map({
        container: c,
        style: STYLE_URL,
        center: [-46.633, -23.55],
        zoom: 12,
        attributionControl: { compact: true },
        trackResize: true,
      });
      m.addControl(new maplibregl.NavigationControl({ showCompass: false }), "top-right");
      m.on("load", () => {
        setReady(true);
        window.requestAnimationFrame(() => m.resize());
      });
      ro.current = new ResizeObserver(() => window.requestAnimationFrame(() => m.resize()));
      ro.current.observe(c);
      map.current = m;
    };
    boot();
    return () => {
      window.cancelAnimationFrame(fid);
      ro.current?.disconnect();
      ro.current = null;
      map.current?.remove();
      map.current = null;
      setReady(false);
    };
  }, []);

  useEffect(() => {
    if (!start || !end) { setRoute(null); return; }
    let dead = false;
    setLoading(true);
    setErr(null);
    fetchRoute(start, end)
      .then((r) => { if (dead) return; setRoute(r); onRouteReady?.(r); })
      .catch((e) => !dead && setErr(e.message))
      .finally(() => !dead && setLoading(false));
    return () => { dead = true; };
  }, [start?.[0], start?.[1], end?.[0], end?.[1]]);

  useEffect(() => {
    const m = map.current;
    if (!m || !ready) return;

    if (m.getLayer(LAYER_LINE)) m.removeLayer(LAYER_LINE);
    if (m.getLayer(LAYER_CASE)) m.removeLayer(LAYER_CASE);
    if (m.getSource(SRC)) m.removeSource(SRC);

    mA.current?.remove();
    mB.current?.remove();
    mM.current?.remove();
    mA.current = null;
    mB.current = null;
    mM.current = null;

    if (!route || route.coords.length < 2) return;

    m.addSource(SRC, {
      type: "geojson",
      data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: route.coords } },
    });
    m.addLayer({
      id: LAYER_CASE, type: "line", source: SRC,
      layout: { "line-cap": "round", "line-join": "round" },
      paint: { "line-color": "#ffffff", "line-width": 9, "line-opacity": 0.95 },
    });
    m.addLayer({
      id: LAYER_LINE, type: "line", source: SRC,
      layout: { "line-cap": "round", "line-join": "round" },
      paint: { "line-color": alert ? "#dc2a55" : "#e85d8a", "line-width": 5 },
    });

    mA.current = new maplibregl.Marker({ element: dot("#10b981", "Início") }).setLngLat(route.coords[0]).addTo(m);
    mB.current = new maplibregl.Marker({ element: dot("#e85d8a", "Destino") }).setLngLat(route.coords[route.coords.length - 1]).addTo(m);

    const b = route.coords.reduce(
      (acc, c) => acc.extend(c as [number, number]),
      new maplibregl.LngLatBounds(route.coords[0] as [number, number], route.coords[0] as [number, number]),
    );
    m.fitBounds(b, { padding: 60, duration: 700 });
    window.requestAnimationFrame(() => m.resize());
  }, [route, ready, alert]);

  useEffect(() => {
    const m = map.current;
    if (!m || !route || route.coords.length < 2) return;
    const i = Math.min(route.coords.length - 1, Math.floor(progress * (route.coords.length - 1)));
    const p = route.coords[i] as [number, number];
    if (!mM.current) {
      mM.current = new maplibregl.Marker({ element: pulse(alert) }).setLngLat(p).addTo(m);
    } else {
      mM.current.setLngLat(p);
    }
  }, [progress, route, alert]);

  useEffect(() => {
    const m = map.current;
    if (!m || !ready) return;
    mZ.current.forEach((x) => x.remove());
    mZ.current = [];
    const zones = safetyStore.getState().zones;
    const ctr = m.getCenter();
    zones.forEach((z) => {
      const lng = ctr.lng + ((z.x - 500) / 500) * 0.04;
      const lat = ctr.lat - ((z.y - 500) / 500) * 0.03;
      const k = new maplibregl.Marker({ element: zone(z.level) })
        .setLngLat([lng, lat])
        .setPopup(new maplibregl.Popup({ offset: 12 }).setText(`${z.name} — ${z.reason}`))
        .addTo(m);
      mZ.current.push(k);
    });
  }, [ready, route]);

  return (
    <div className={`frida-map relative w-full h-full min-h-[420px] overflow-hidden rounded-3xl border border-border/60 bg-card ${alert ? "ring-4 ring-danger/40" : ""}`}>
      <div ref={box} className="absolute inset-0" />
      {(loading || (!route && !err)) && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none bg-background/40 backdrop-blur-[2px]">
          <div className="flex items-center gap-2 rounded-full bg-card/90 px-4 py-2 shadow-soft border border-border/60">
            {loading ? <Loader2 className="h-4 w-4 animate-spin text-primary" /> : <MapPin className="h-4 w-4 text-primary" />}
            <span className="text-xs font-medium text-foreground/80">
              {loading ? "Calculando a rota mais segura..." : "Informe origem e destino para ver a rota"}
            </span>
          </div>
        </div>
      )}
      {err && (
        <div className="absolute top-3 left-3 right-3 rounded-xl bg-destructive/95 text-destructive-foreground px-3 py-2 text-xs shadow-card">{err}</div>
      )}
    </div>
  );
}

function dot(color: string, label: string) {
  const w = document.createElement("div");
  w.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:4px;";
  w.innerHTML = `
    <span style="background:white;color:#3a1d2e;font:600 10px/1 'Plus Jakarta Sans',system-ui;padding:3px 8px;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,.12);border:1px solid rgba(0,0,0,.06);white-space:nowrap;">${label}</span>
    <span style="display:block;width:18px;height:18px;border-radius:999px;background:white;border:4px solid ${color};box-shadow:0 2px 6px rgba(0,0,0,.18);"></span>
  `;
  return w;
}

function pulse(alert: boolean) {
  const c = alert ? "#dc2a55" : "#e85d8a";
  const el = document.createElement("div");
  el.style.cssText = `position:relative;width:22px;height:22px;`;
  el.innerHTML = `
    <span style="position:absolute;inset:0;border-radius:999px;background:${c};opacity:.25;animation:fr-pulse 1.6s ease-out infinite;"></span>
    <span style="position:absolute;inset:5px;border-radius:999px;background:${c};border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,.25);"></span>
    <style>@keyframes fr-pulse{0%{transform:scale(.6);opacity:.45}100%{transform:scale(1.8);opacity:0}}</style>
  `;
  return el;
}

function zone(level: "caution" | "danger") {
  const c = level === "danger" ? "#dc2a55" : "#f5a524";
  const el = document.createElement("div");
  el.style.cssText = `width:16px;height:16px;border-radius:999px;background:${c};border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,.25);cursor:pointer;`;
  return el;
}

export function MapLegend() {
  return (
    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-safe" /> Início</span>
      <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-primary" /> Destino</span>
      <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-warning" /> Cautela</span>
      <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-danger" /> Zona perigosa</span>
      <span className="flex items-center gap-1.5"><MapPin className="h-3 w-3" /> Rota a pé</span>
    </div>
  );
}

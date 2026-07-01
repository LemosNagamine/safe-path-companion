import { jsxs, jsx } from "react/jsx-runtime";
import { useRef, useState, useEffect } from "react";
import maplibregl from "maplibre-gl";
import { MapPin, Loader2, AlertTriangle, Vibrate, Check, Phone, X, Search, Footprints, Car, Navigation, Send, Shield } from "lucide-react";
import { s as safetyStore, u as useSafetyStore } from "./safety-store-BE5r1utI.js";
const OSRM = "https://router.project-osrm.org";
async function fetchRoute(a, b) {
  const u = `${OSRM}/route/v1/foot/${a[0]},${a[1]};${b[0]},${b[1]}?overview=full&geometries=geojson`;
  const res = await fetch(u);
  if (!res.ok) throw new Error("Falha ao buscar rota");
  const d = await res.json();
  const r = d.routes?.[0];
  if (!r) throw new Error("Nenhuma rota encontrada");
  return { coords: r.geometry.coordinates, distance: r.distance, duration: r.duration };
}
async function geocode(query) {
  const u = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`;
  const res = await fetch(u, { headers: { "Accept-Language": "pt-BR" } });
  if (!res.ok) return null;
  const d = await res.json();
  if (!d.length) return null;
  return { name: d[0].display_name, coord: [parseFloat(d[0].lon), parseFloat(d[0].lat)] };
}
const STYLE_URL = "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";
const SRC = "frida-route";
const LAYER_CASE = "frida-route-casing";
const LAYER_LINE = "frida-route-line";
function StreetMap({ start, end, onRouteReady, progress = 0, alert = false }) {
  const box = useRef(null);
  const map = useRef(null);
  const ro = useRef(null);
  const mA = useRef(null);
  const mB = useRef(null);
  const mM = useRef(null);
  const mZ = useRef([]);
  const [route, setRoute] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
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
        trackResize: true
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
    if (!start || !end) {
      setRoute(null);
      return;
    }
    let dead = false;
    setLoading(true);
    setErr(null);
    fetchRoute(start, end).then((r) => {
      if (dead) return;
      setRoute(r);
      onRouteReady?.(r);
    }).catch((e) => !dead && setErr(e.message)).finally(() => !dead && setLoading(false));
    return () => {
      dead = true;
    };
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
      data: { type: "Feature", properties: {}, geometry: { type: "LineString", coordinates: route.coords } }
    });
    m.addLayer({
      id: LAYER_CASE,
      type: "line",
      source: SRC,
      layout: { "line-cap": "round", "line-join": "round" },
      paint: { "line-color": "#ffffff", "line-width": 9, "line-opacity": 0.95 }
    });
    m.addLayer({
      id: LAYER_LINE,
      type: "line",
      source: SRC,
      layout: { "line-cap": "round", "line-join": "round" },
      paint: { "line-color": alert ? "#dc2a55" : "#e85d8a", "line-width": 5 }
    });
    mA.current = new maplibregl.Marker({ element: dot("#10b981", "Início") }).setLngLat(route.coords[0]).addTo(m);
    mB.current = new maplibregl.Marker({ element: dot("#e85d8a", "Destino") }).setLngLat(route.coords[route.coords.length - 1]).addTo(m);
    const b = route.coords.reduce(
      (acc, c) => acc.extend(c),
      new maplibregl.LngLatBounds(route.coords[0], route.coords[0])
    );
    m.fitBounds(b, { padding: 60, duration: 700 });
    window.requestAnimationFrame(() => m.resize());
  }, [route, ready, alert]);
  useEffect(() => {
    const m = map.current;
    if (!m || !route || route.coords.length < 2) return;
    const i = Math.min(route.coords.length - 1, Math.floor(progress * (route.coords.length - 1)));
    const p = route.coords[i];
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
      const lng = ctr.lng + (z.x - 500) / 500 * 0.04;
      const lat = ctr.lat - (z.y - 500) / 500 * 0.03;
      const k = new maplibregl.Marker({ element: zone(z.level) }).setLngLat([lng, lat]).setPopup(new maplibregl.Popup({ offset: 12 }).setText(`${z.name} — ${z.reason}`)).addTo(m);
      mZ.current.push(k);
    });
  }, [ready, route]);
  return /* @__PURE__ */ jsxs("div", { className: `frida-map relative w-full h-full min-h-[420px] overflow-hidden rounded-3xl border border-border/60 bg-card ${alert ? "ring-4 ring-danger/40" : ""}`, children: [
    /* @__PURE__ */ jsx("div", { ref: box, className: "absolute inset-0" }),
    (loading || !route && !err) && /* @__PURE__ */ jsx("div", { className: "absolute inset-0 flex items-center justify-center pointer-events-none bg-background/40 backdrop-blur-[2px]", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 rounded-full bg-card/90 px-4 py-2 shadow-soft border border-border/60", children: [
      loading ? /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin text-primary" }) : /* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4 text-primary" }),
      /* @__PURE__ */ jsx("span", { className: "text-xs font-medium text-foreground/80", children: loading ? "Calculando a rota mais segura..." : "Informe origem e destino para ver a rota" })
    ] }) }),
    err && /* @__PURE__ */ jsx("div", { className: "absolute top-3 left-3 right-3 rounded-xl bg-destructive/95 text-destructive-foreground px-3 py-2 text-xs shadow-card", children: err })
  ] });
}
function dot(color, label) {
  const w = document.createElement("div");
  w.style.cssText = "display:flex;flex-direction:column;align-items:center;gap:4px;";
  w.innerHTML = `
    <span style="background:white;color:#3a1d2e;font:600 10px/1 'Plus Jakarta Sans',system-ui;padding:3px 8px;border-radius:999px;box-shadow:0 2px 8px rgba(0,0,0,.12);border:1px solid rgba(0,0,0,.06);white-space:nowrap;">${label}</span>
    <span style="display:block;width:18px;height:18px;border-radius:999px;background:white;border:4px solid ${color};box-shadow:0 2px 6px rgba(0,0,0,.18);"></span>
  `;
  return w;
}
function pulse(alert) {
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
function zone(level) {
  const c = level === "danger" ? "#dc2a55" : "#f5a524";
  const el = document.createElement("div");
  el.style.cssText = `width:16px;height:16px;border-radius:999px;background:${c};border:3px solid white;box-shadow:0 2px 6px rgba(0,0,0,.25);cursor:pointer;`;
  return el;
}
function MapLegend() {
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap gap-3 text-xs text-muted-foreground", children: [
    /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-safe" }),
      " Início"
    ] }),
    /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-primary" }),
      " Destino"
    ] }),
    /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-warning" }),
      " Cautela"
    ] }),
    /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsx("span", { className: "h-2.5 w-2.5 rounded-full bg-danger" }),
      " Zona perigosa"
    ] }),
    /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5", children: [
      /* @__PURE__ */ jsx(MapPin, { className: "h-3 w-3" }),
      " Rota a pé"
    ] })
  ] });
}
const CHECKIN_WINDOW = 5 * 60;
const fmt = (s) => {
  const m = Math.floor(s / 60);
  const x = Math.floor(s % 60);
  return `${m.toString().padStart(2, "0")}:${x.toString().padStart(2, "0")}`;
};
const buzz = (p) => {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(p);
    } catch {
    }
  }
};
function AlertOverlay({ active, estimatedSeconds, destinationName, onCancel, onProgress }) {
  const [phase, setPhase] = useState("idle");
  const [tLeft, setTLeft] = useState(estimatedSeconds);
  const [cLeft, setCLeft] = useState(CHECKIN_WINDOW);
  const t0 = useRef(0);
  useEffect(() => {
    if (active) {
      setPhase("in-transit");
      setTLeft(estimatedSeconds);
      setCLeft(CHECKIN_WINDOW);
      t0.current = Date.now();
      buzz([200, 100, 200]);
    } else {
      setPhase("idle");
    }
  }, [active, estimatedSeconds]);
  useEffect(() => {
    if (phase !== "in-transit") return;
    const id = setInterval(() => {
      const el = (Date.now() - t0.current) / 1e3;
      const left = Math.max(0, estimatedSeconds - el);
      setTLeft(left);
      onProgress?.(Math.min(1, el / estimatedSeconds));
      if (left <= 0) {
        setPhase("awaiting-checkin");
        t0.current = Date.now();
        buzz([400, 200, 400, 200, 400]);
      }
    }, 250);
    return () => clearInterval(id);
  }, [phase, estimatedSeconds, onProgress]);
  useEffect(() => {
    if (phase !== "awaiting-checkin") return;
    const id = setInterval(() => {
      const el = (Date.now() - t0.current) / 1e3;
      const left = Math.max(0, CHECKIN_WINDOW - el);
      setCLeft(left);
      if (left <= 0) {
        setPhase("calling");
        buzz([1e3, 200, 1e3]);
      }
    }, 250);
    const vid = setInterval(() => buzz([300, 150, 300]), 2e3);
    return () => {
      clearInterval(id);
      clearInterval(vid);
    };
  }, [phase]);
  if (!active || phase === "idle") return null;
  if (phase === "in-transit") {
    return /* @__PURE__ */ jsx("div", { className: "fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 z-50 w-[min(92vw,28rem)]", children: /* @__PURE__ */ jsx("div", { className: "rounded-3xl bg-card/95 backdrop-blur-xl border border-primary/20 shadow-glow p-5 animate-float-up", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
      /* @__PURE__ */ jsx("div", { className: "h-11 w-11 rounded-2xl bg-gradient-primary flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(AlertTriangle, { className: "h-5 w-5 text-primary-foreground" }) }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsx("p", { className: "text-xs font-medium uppercase tracking-wider text-primary", children: "Modo proteção ativo" }),
        /* @__PURE__ */ jsxs("h3", { className: "font-display text-lg leading-tight text-plum mt-0.5", children: [
          "A caminho de ",
          destinationName || "destino"
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "mt-3 flex items-baseline gap-2", children: [
          /* @__PURE__ */ jsx("span", { className: "font-display text-3xl text-foreground tabular-nums", children: fmt(tLeft) }),
          /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: "tempo estimado restante" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "mt-3 h-1.5 rounded-full bg-blush overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "h-full bg-gradient-primary transition-all", style: { width: `${Math.min(100, (1 - tLeft / estimatedSeconds) * 100)}%` } }) }),
        /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground mt-3", children: "Quando chegar, vamos pedir uma confirmação. Mantenha o celular por perto." }),
        /* @__PURE__ */ jsx("button", { onClick: onCancel, className: "mt-3 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors", children: "Encerrar trajeto" })
      ] })
    ] }) }) });
  }
  if (phase === "awaiting-checkin") {
    return /* @__PURE__ */ jsx("div", { className: "fixed inset-0 z-50 bg-background/80 backdrop-blur-md flex items-center justify-center p-4 animate-float-up", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md w-full bg-card rounded-3xl shadow-glow border border-warning/30 overflow-hidden", children: [
      /* @__PURE__ */ jsxs("div", { className: "bg-gradient-warm p-6 text-center", children: [
        /* @__PURE__ */ jsx("div", { className: "mx-auto h-16 w-16 rounded-2xl bg-warning/20 flex items-center justify-center animate-shake", children: /* @__PURE__ */ jsx(Vibrate, { className: "h-7 w-7 text-warning" }) }),
        /* @__PURE__ */ jsx("h2", { className: "font-display text-2xl text-plum mt-4", children: "Você chegou em segurança?" }),
        /* @__PURE__ */ jsxs("p", { className: "text-sm text-foreground/70 mt-2 max-w-sm mx-auto", children: [
          "Seu celular está vibrando. Confirme em até ",
          /* @__PURE__ */ jsx("span", { className: "font-semibold tabular-nums", children: fmt(cLeft) }),
          " ou ligaremos para emergência."
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "p-6 space-y-3", children: [
        /* @__PURE__ */ jsxs("div", { className: "rounded-2xl bg-blush p-4", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between mb-2", children: [
            /* @__PURE__ */ jsx("span", { className: "text-xs font-medium text-muted-foreground", children: "Tempo para resposta" }),
            /* @__PURE__ */ jsx("span", { className: "font-display text-2xl text-danger tabular-nums", children: fmt(cLeft) })
          ] }),
          /* @__PURE__ */ jsx("div", { className: "h-2 rounded-full bg-card overflow-hidden", children: /* @__PURE__ */ jsx("div", { className: "h-full bg-gradient-danger transition-all", style: { width: `${Math.min(100, (1 - cLeft / CHECKIN_WINDOW) * 100)}%` } }) })
        ] }),
        /* @__PURE__ */ jsxs("button", { onClick: () => {
          buzz([0]);
          onCancel();
        }, className: "w-full flex items-center justify-center gap-2 rounded-2xl bg-safe text-white py-4 font-semibold shadow-soft hover:scale-[1.02] transition-transform", children: [
          /* @__PURE__ */ jsx(Check, { className: "h-5 w-5" }),
          " Estou bem, cheguei!"
        ] }),
        /* @__PURE__ */ jsxs("a", { href: "tel:190", className: "w-full flex items-center justify-center gap-2 rounded-2xl border-2 border-danger text-danger py-3 font-semibold hover:bg-danger hover:text-white transition-colors", children: [
          /* @__PURE__ */ jsx(Phone, { className: "h-4 w-4" }),
          " Preciso de ajuda agora"
        ] })
      ] })
    ] }) });
  }
  return /* @__PURE__ */ jsx("div", { className: "fixed inset-0 z-50 bg-gradient-danger flex items-center justify-center p-4 animate-float-up", children: /* @__PURE__ */ jsxs("div", { className: "max-w-md w-full text-center text-white", children: [
    /* @__PURE__ */ jsx("div", { className: "mx-auto h-24 w-24 rounded-full bg-white/20 flex items-center justify-center backdrop-blur", children: /* @__PURE__ */ jsx(Phone, { className: "h-10 w-10 text-white animate-shake" }) }),
    /* @__PURE__ */ jsx("h2", { className: "font-display text-3xl mt-6", children: "Acionando emergência" }),
    /* @__PURE__ */ jsx("p", { className: "text-white/85 mt-2", children: "Sem resposta em 5 minutos. Vamos chamar a Polícia (190) e a Delegacia da Mulher (180)." }),
    /* @__PURE__ */ jsxs("div", { className: "mt-8 grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsx("a", { href: "tel:190", className: "rounded-2xl bg-white text-danger py-4 font-bold text-lg shadow-glow", children: "Ligar 190" }),
      /* @__PURE__ */ jsx("a", { href: "tel:180", className: "rounded-2xl bg-white text-danger py-4 font-bold text-lg shadow-glow", children: "Ligar 180" })
    ] }),
    /* @__PURE__ */ jsxs("button", { onClick: () => {
      buzz([0]);
      onCancel();
    }, className: "mt-6 inline-flex items-center gap-2 text-sm text-white/80 hover:text-white", children: [
      /* @__PURE__ */ jsx(X, { className: "h-4 w-4" }),
      " Falso alarme — encerrar"
    ] })
  ] }) });
}
function MapPage() {
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [originName, setOriginName] = useState("");
  const [destName, setDestName] = useState("");
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  const [route, setRoute] = useState(null);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState(null);
  const [alertActive, setAlertActive] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mode, setMode] = useState("walk");
  const [carMode, setCarMode] = useState(null);
  const [uberSent, setUberSent] = useState(false);
  const contacts = useSafetyStore((s) => s.contacts);
  const allowedContacts = contacts.filter((c) => c.notify);
  function notifyContactsUber() {
    if (allowedContacts.length === 0) return;
    const msg = `Estou a caminho de ${destName || "meu destino"} via Uber. Origem: ${originName || "local atual"}. Acompanhe meu trajeto pelo Frida.`;
    const numbers = allowedContacts.map((c) => c.phone.replace(/\D/g, "")).filter(Boolean).join(",");
    try {
      const url = `sms:${numbers}?&body=${encodeURIComponent(msg)}`;
      window.location.href = url;
    } catch {
    }
    setUberSent(true);
  }
  async function handleSearch(e) {
    e.preventDefault();
    setError(null);
    setSearching(true);
    try {
      const [a, b] = await Promise.all([geocode(origin), geocode(destination)]);
      if (!a || !b) throw new Error("Não encontramos um dos endereços. Tente algo mais específico.");
      setStart(a.coord);
      setEnd(b.coord);
      setOriginName(a.name.split(",").slice(0, 2).join(", "));
      setDestName(b.name.split(",").slice(0, 2).join(", "));
    } catch (err) {
      setError(err.message);
    } finally {
      setSearching(false);
    }
  }
  function useExample() {
    setOrigin("Praça da Sé, São Paulo");
    setDestination("Estação da Luz, São Paulo");
  }
  const distKm = route ? route.distance / 1e3 : 0;
  const walkMinutes = route ? Math.max(1, Math.round(distKm / 4.8 * 60)) : 0;
  const driveMinutes = route ? Math.max(1, Math.round(distKm / 25 * 60)) : 0;
  const formatTime = (m) => m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}min` : `${m} min`;
  const km = distKm.toFixed(1);
  return /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 md:px-6 py-6 md:py-10", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid lg:grid-cols-[380px_1fr] gap-6", children: [
      /* @__PURE__ */ jsxs("aside", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "rounded-3xl bg-card border border-border/60 p-5 shadow-card", children: [
          /* @__PURE__ */ jsx("h1", { className: "font-display text-2xl text-plum", children: "Para onde vamos?" }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Calculamos a melhor rota e ativamos sua proteção." }),
          /* @__PURE__ */ jsxs("form", { onSubmit: handleSearch, className: "mt-5 space-y-3", children: [
            /* @__PURE__ */ jsx(Field, { icon: /* @__PURE__ */ jsx("div", { className: "h-2.5 w-2.5 rounded-full bg-safe" }), label: "Origem", children: /* @__PURE__ */ jsx("input", { value: origin, onChange: (e) => setOrigin(e.target.value), placeholder: "Onde você está?", className: "w-full bg-transparent outline-none text-sm placeholder:text-muted-foreground/60", required: true }) }),
            /* @__PURE__ */ jsx(Field, { icon: /* @__PURE__ */ jsx("div", { className: "h-2.5 w-2.5 rounded-full bg-primary" }), label: "Destino", children: /* @__PURE__ */ jsx("input", { value: destination, onChange: (e) => setDestination(e.target.value), placeholder: "Para onde vai?", className: "w-full bg-transparent outline-none text-sm placeholder:text-muted-foreground/60", required: true }) }),
            /* @__PURE__ */ jsxs("button", { type: "submit", disabled: searching, className: "w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-primary py-3.5 text-sm font-semibold text-primary-foreground shadow-soft hover:shadow-glow transition-shadow disabled:opacity-60", children: [
              searching ? /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }) : /* @__PURE__ */ jsx(Search, { className: "h-4 w-4" }),
              searching ? "Buscando rota..." : "Calcular rota segura"
            ] }),
            /* @__PURE__ */ jsx("button", { type: "button", onClick: useExample, className: "w-full text-xs text-primary hover:underline", children: "Usar exemplo" })
          ] }),
          error && /* @__PURE__ */ jsx("div", { className: "mt-3 rounded-xl bg-destructive/10 text-destructive px-3 py-2 text-xs", children: error })
        ] }),
        route && /* @__PURE__ */ jsxs("div", { className: "rounded-3xl bg-gradient-warm p-5 animate-float-up", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-primary", children: "Trajeto pronto" }),
          /* @__PURE__ */ jsxs("div", { className: "mt-3 grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsx(ModeButton, { active: mode === "walk", onClick: () => {
              setMode("walk");
              setCarMode(null);
              setUberSent(false);
            }, icon: /* @__PURE__ */ jsx(Footprints, { className: "h-4 w-4" }), label: "A pé", hint: formatTime(walkMinutes) }),
            /* @__PURE__ */ jsx(ModeButton, { active: mode === "car", onClick: () => {
              setMode("car");
            }, icon: /* @__PURE__ */ jsx(Car, { className: "h-4 w-4" }), label: "De carro", hint: formatTime(driveMinutes) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-3 grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsx(Stat, { icon: mode === "car" ? Car : Footprints, label: "Tempo", value: formatTime(mode === "car" ? driveMinutes : walkMinutes) }),
            /* @__PURE__ */ jsx(Stat, { icon: Navigation, label: "Distância", value: `${km} km` })
          ] }),
          mode === "car" && /* @__PURE__ */ jsxs("div", { className: "mt-3 space-y-2 animate-float-up", children: [
            /* @__PURE__ */ jsx("p", { className: "text-[10px] uppercase tracking-wider text-muted-foreground font-semibold", children: "Como você vai?" }),
            /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
              /* @__PURE__ */ jsx(ModeButton, { active: carMode === "uber", onClick: () => setCarMode("uber"), icon: /* @__PURE__ */ jsx(Send, { className: "h-4 w-4" }), label: "Uber / 99", hint: "Avisa contatos" }),
              /* @__PURE__ */ jsx(ModeButton, { active: carMode === "own", onClick: () => {
                setCarMode("own");
                setUberSent(false);
              }, icon: /* @__PURE__ */ jsx(Car, { className: "h-4 w-4" }), label: "Carro próprio", hint: "Modo proteção" })
            ] }),
            carMode === "uber" && /* @__PURE__ */ jsxs("div", { className: "rounded-2xl bg-card/80 backdrop-blur p-3 space-y-2", children: [
              /* @__PURE__ */ jsxs("p", { className: "text-xs text-foreground/80", children: [
                "Vamos avisar ",
                allowedContacts.length,
                " contato",
                allowedContacts.length === 1 ? "" : "s",
                " permitido",
                allowedContacts.length === 1 ? "" : "s",
                " com a sua rota."
              ] }),
              allowedContacts.length === 0 ? /* @__PURE__ */ jsx("p", { className: "text-[11px] text-destructive", children: "Nenhum contato com permissão. Vá em Perfil para ativar." }) : /* @__PURE__ */ jsx("ul", { className: "space-y-1", children: allowedContacts.map((c) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2 text-xs", children: [
                /* @__PURE__ */ jsx(Phone, { className: "h-3 w-3 text-primary" }),
                /* @__PURE__ */ jsx("span", { className: "font-medium", children: c.name }),
                /* @__PURE__ */ jsx("span", { className: "text-muted-foreground", children: c.phone })
              ] }, c.id)) }),
              /* @__PURE__ */ jsxs("button", { onClick: notifyContactsUber, disabled: allowedContacts.length === 0, className: "w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-primary text-primary-foreground py-2.5 text-xs font-semibold shadow-soft disabled:opacity-50", children: [
                /* @__PURE__ */ jsx(Send, { className: "h-3.5 w-3.5" }),
                " ",
                uberSent ? "Avisado ✓" : "Avisar contatos agora"
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-3 text-xs text-foreground/75 space-y-1", children: [
            /* @__PURE__ */ jsxs("p", { className: "flex gap-1.5", children: [
              /* @__PURE__ */ jsx(MapPin, { className: "h-3 w-3 text-safe shrink-0 mt-0.5" }),
              " ",
              originName
            ] }),
            /* @__PURE__ */ jsxs("p", { className: "flex gap-1.5", children: [
              /* @__PURE__ */ jsx(MapPin, { className: "h-3 w-3 text-primary shrink-0 mt-0.5" }),
              " ",
              destName
            ] })
          ] }),
          /* @__PURE__ */ jsxs("button", { onClick: () => {
            setAlertActive(true);
            setProgress(0);
          }, className: "mt-4 w-full flex items-center justify-center gap-2 rounded-2xl bg-plum text-white py-3.5 text-sm font-semibold hover:scale-[1.02] transition-transform", children: [
            /* @__PURE__ */ jsx(Shield, { className: "h-4 w-4" }),
            " Ativar modo proteção"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "rounded-3xl bg-card border border-border/60 p-5", children: [
          /* @__PURE__ */ jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground", children: "Legenda" }),
          /* @__PURE__ */ jsx("div", { className: "mt-3", children: /* @__PURE__ */ jsx(MapLegend, {}) })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "relative h-[60vh] lg:h-[80vh] min-h-[480px]", children: /* @__PURE__ */ jsx(StreetMap, { start, end, onRouteReady: setRoute, progress, alert: alertActive }) })
    ] }),
    /* @__PURE__ */ jsx(AlertOverlay, { active: alertActive, estimatedSeconds: Math.max(30, route?.duration ?? 60), destinationName: destName.split(",")[0], onCancel: () => setAlertActive(false), onProgress: setProgress })
  ] });
}
function Field({
  icon,
  label,
  children
}) {
  return /* @__PURE__ */ jsxs("label", { className: "flex items-center gap-3 rounded-2xl bg-blush/60 px-4 py-3 border border-transparent focus-within:border-primary/40 transition-colors", children: [
    /* @__PURE__ */ jsx("span", { className: "shrink-0", children: icon }),
    /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsx("p", { className: "text-[10px] uppercase tracking-wider text-muted-foreground font-medium", children: label }),
      children
    ] })
  ] });
}
function Stat({
  icon: Icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxs("div", { className: "rounded-2xl bg-card/70 backdrop-blur p-3", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
      /* @__PURE__ */ jsx(Icon, { className: "h-3 w-3" }),
      /* @__PURE__ */ jsx("span", { className: "text-[10px] uppercase tracking-wider font-medium", children: label })
    ] }),
    /* @__PURE__ */ jsx("p", { className: "font-display text-xl text-plum tabular-nums", children: value })
  ] });
}
function ModeButton({
  active,
  onClick,
  icon,
  label,
  hint
}) {
  return /* @__PURE__ */ jsxs("button", { type: "button", onClick, className: `flex flex-col items-start gap-1 rounded-2xl border px-3 py-2.5 text-left transition-all ${active ? "border-primary bg-primary/10 text-plum shadow-soft" : "border-border bg-card/70 text-foreground/80 hover:bg-card"}`, children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-xs font-semibold", children: [
      icon,
      " ",
      label
    ] }),
    /* @__PURE__ */ jsx("span", { className: "text-[10px] text-muted-foreground tabular-nums", children: hint })
  ] });
}
export {
  MapPage as component
};

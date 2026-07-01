// tudo que fala com o mundo la fora: OSRM (rotas), Nominatim (endereco->coord),
// Overpass (ruas e areas em volta pro mapa customizado)
// OBS: sao servicos publicos com rate-limit, se cair espera e tenta de novo

export type LngLat = [number, number];
export type RouteResult = { coords: LngLat[]; distance: number; duration: number };
export type BBox = { minLng: number; maxLng: number; minLat: number; maxLat: number };
export type StreetWay = { id: number; coords: LngLat[]; kind: "primary" | "secondary" | "residential" | "footway" | "service" };
export type AreaFeature = { id: number; coords: LngLat[]; kind: "park" | "water" | "building" };

const OSRM = "https://router.project-osrm.org";
const OVERPASS = "https://overpass-api.de/api/interpreter";

// rota a pe entre dois pontos. simples assim
export async function fetchRoute(a: LngLat, b: LngLat): Promise<RouteResult> {
  const url = `${OSRM}/route/v1/foot/${a[0]},${a[1]};${b[0]},${b[1]}?overview=full&geometries=geojson`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Falha ao buscar rota");
  const data = await res.json();
  const r = data.routes?.[0];
  if (!r) throw new Error("Nenhuma rota encontrada");
  return {
    coords: r.geometry.coordinates as LngLat[],
    distance: r.distance,
    duration: r.duration,
  };
}

// projeta lng/lat pra pixels num canvas quadrado (size x size)
// usado no mapa antigo/mock — hoje o MapLibre faz sozinho, mas mantive
export function makeProjector(bbox: BBox, size = 1000) {
  const midLat = (bbox.minLat + bbox.maxLat) / 2;
  const cos = Math.cos((midLat * Math.PI) / 180);
  const lngSpan = (bbox.maxLng - bbox.minLng) * cos;
  const latSpan = bbox.maxLat - bbox.minLat;
  const span = Math.max(lngSpan, latSpan);
  const ox = (size - (lngSpan / span) * size) / 2;
  const oy = (size - (latSpan / span) * size) / 2;
  return {
    height: size,
    project([lng, lat]: LngLat) {
      const x = ox + ((lng - bbox.minLng) * cos) / span * size;
      const y = oy + (1 - (lat - bbox.minLat) / span) * size;
      return { x, y };
    },
  };
}

// da uma folguinha em volta dos pontos pra rota nao ficar colada na borda
export function bboxFromCoords(coords: LngLat[], pad = 0.18): BBox {
  const lngs = coords.map((c) => c[0]);
  const lats = coords.map((c) => c[1]);
  const minLng = Math.min(...lngs), maxLng = Math.max(...lngs);
  const minLat = Math.min(...lats), maxLat = Math.max(...lats);
  const pl = Math.max((maxLng - minLng) * pad, 0.0015);
  const pa = Math.max((maxLat - minLat) * pad, 0.0015);
  return { minLng: minLng - pl, maxLng: maxLng + pl, minLat: minLat - pa, maxLat: maxLat + pa };
}

// puxa ruas + parques + agua da regiao (Overpass). Timeout 15s pq as vezes demora
export async function fetchMapContext(bbox: BBox): Promise<{ streets: StreetWay[]; areas: AreaFeature[] }> {
  const s = `${bbox.minLat},${bbox.minLng},${bbox.maxLat},${bbox.maxLng}`;
  const q = `[out:json][timeout:15];
(
  way["highway"~"^(motorway|trunk|primary|secondary|tertiary|residential|unclassified|living_street|pedestrian|footway|path|service)$"](${s});
  way["leisure"="park"](${s});
  way["landuse"~"^(grass|recreation_ground|forest)$"](${s});
  way["natural"="water"](${s});
  way["waterway"="riverbank"](${s});
);
out geom;`;

  const res = await fetch(OVERPASS, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: "data=" + encodeURIComponent(q),
  });
  if (!res.ok) throw new Error("Falha ao buscar contexto do mapa");

  const data = await res.json();
  const streets: StreetWay[] = [];
  const areas: AreaFeature[] = [];

  for (const el of data.elements ?? []) {
    if (el.type !== "way" || !el.geometry) continue;
    const coords: LngLat[] = el.geometry.map((g: { lat: number; lon: number }) => [g.lon, g.lat]);
    const t = el.tags ?? {};

    if (t.highway) {
      // classifica o tipo de rua pra estilizar diferente
      const h = t.highway;
      let kind: StreetWay["kind"] = "residential";
      if (h === "motorway" || h === "trunk" || h === "primary") kind = "primary";
      else if (h === "secondary" || h === "tertiary") kind = "secondary";
      else if (h === "footway" || h === "path" || h === "pedestrian") kind = "footway";
      else if (h === "service") kind = "service";
      streets.push({ id: el.id, coords, kind });
    } else if (t.leisure === "park" || t.landuse) {
      areas.push({ id: el.id, coords, kind: "park" });
    } else if (t.natural === "water" || t.waterway === "riverbank") {
      areas.push({ id: el.id, coords, kind: "water" });
    }
  }

  return { streets, areas };
}

// endereco escrito → coordenada. pega o primeiro resultado
export async function geocode(query: string): Promise<{ name: string; coord: LngLat } | null> {
  const u = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=1`;
  const res = await fetch(u, { headers: { "Accept-Language": "pt-BR" } });
  if (!res.ok) return null;
  const d = await res.json();
  if (!d.length) return null;
  return {
    name: d[0].display_name,
    coord: [parseFloat(d[0].lon), parseFloat(d[0].lat)],
  };
}

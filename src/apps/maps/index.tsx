import { type FormEvent, useState } from "react";
import { haptic } from "../../lib/haptics";
import { clamp } from "../../lib/util";
import { useOS } from "../../os/store";
import { AppFrame } from "../../ui/AppFrame";
import { Glass } from "../../ui/Glass";
import { Icon } from "../../ui/icons";
import s from "./Maps.module.css";
import { MapView, type Marker } from "./MapView";
import { localMatches, PLACES, type Place, searchOnline } from "./places";
import { distanceKm, type LatLon, ZOOM } from "./tiles";

const FOCUS_ZOOM = 15;
const fmtKm = (km: number) => (km < 1 ? `${Math.round(km * 1000)} m` : `${km.toLocaleString("tr-TR", { maximumFractionDigits: 1 })} km`);
const setView = (patch: Partial<{ lat: number; lon: number; zoom: number }>) =>
  useOS.setState(st => ({ mapView: { ...st.mapView, ...patch } }));

function PlaceCard({ place, from, onClose }: { place: Place; from: LatLon | null; onClose: () => void }) {
  return (
    <Glass className={s.card} role="dialog" aria-label={place.name}>
      <span className={s.cardText}>
        <b>{place.name}</b>
        <small>{[place.sub, from && `${fmtKm(distanceKm(from, place))} uzakta`].filter(Boolean).join(" · ")}</small>
      </span>
      <Glass interactive shape="circle" className={s.close} aria-label="Kapat" onClick={onClose}>
        <Icon name="xmark" size={16} />
      </Glass>
    </Glass>
  );
}

/** Live search: offline matches from the pinned places immediately, OpenStreetMap results on submit. */
function useSearch() {
  const [query, setQuery] = useState("");
  const [online, setOnline] = useState<Place[] | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    setStatus("loading");
    try {
      setOnline(await searchOnline(query));
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };
  const change = (text: string) => {
    setQuery(text);
    setOnline(null);
    setStatus("idle");
  };
  const local = query.trim() ? localMatches(query) : [];
  const results = [...local, ...(online ?? []).filter(o => !local.some(l => l.name === o.name))];
  return { query, change, submit, status, results, searched: online !== null };
}

export default function Maps() {
  const view = useOS(st => st.mapView);
  const [found, setFound] = useState<Place[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [me, setMe] = useState<LatLon | null>(null);
  const search = useSearch();
  const places = [...PLACES, ...found.filter(f => !PLACES.some(p => p.id === f.id))];
  const selected = places.find(p => p.id === selectedId) ?? null;

  const zoomBy = (delta: number) => {
    haptic("selection");
    setView({ zoom: clamp(view.zoom + delta, ZOOM.min, ZOOM.max) });
  };
  const focus = (place: Place) => {
    haptic("light");
    setFound(list => (list.some(p => p.id === place.id) ? list : [...list, place]));
    setSelectedId(place.id);
    setView({ lat: place.lat, lon: place.lon, zoom: Math.max(view.zoom, FOCUS_ZOOM) });
    search.change("");
  };
  const locate = () => {
    haptic("light");
    navigator.geolocation?.getCurrentPosition(
      pos => {
        const here = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        setMe(here);
        setView({ ...here, zoom: Math.max(view.zoom, FOCUS_ZOOM) });
      },
      () => useOS.getState().showToast("location", "Konum izni yok"),
      { timeout: 8000 },
    );
  };

  const markers: Marker[] = places.map(p => ({ id: p.id, lat: p.lat, lon: p.lon, label: p.name, selected: p.id === selectedId }));
  if (me) markers.push({ id: "me", ...me, label: "Konumum", kind: "me" });

  return (
    <AppFrame
      footer={
        selected ? (
          <PlaceCard place={selected} from={me} onClose={() => setSelectedId(null)} />
        ) : (
          <div className={s.sheet}>
            {search.query.trim() && (
              <Glass className={s.results} role="listbox" aria-label="Arama sonuçları">
                {search.results.map(p => (
                  <button key={p.id} role="option" aria-selected={false} className={s.result} onClick={() => focus(p)}>
                    <Icon name="location" size={18} />
                    <span>
                      <b>{p.name}</b>
                      <small>{p.sub}</small>
                    </span>
                  </button>
                ))}
                {search.status === "loading" && <p className={s.note}>Aranıyor…</p>}
                {search.status === "error" && <p className={s.note}>Çevrimiçi arama yapılamadı. Kayıtlı yerler gösteriliyor.</p>}
                {search.status === "idle" && search.results.length === 0 && (
                  <p className={s.note}>{search.searched ? "Sonuç yok" : "Daha fazlası için ara tuşuna bas"}</p>
                )}
              </Glass>
            )}
            <form onSubmit={search.submit}>
              <Glass shape="pill" className={s.search}>
                <Icon name="search" size={16} />
                <input
                  value={search.query}
                  onChange={e => search.change(e.target.value)}
                  placeholder="Haritalarda ara"
                  aria-label="Haritalarda ara"
                  enterKeyHint="search"
                />
              </Glass>
            </form>
          </div>
        )
      }
    >
      <MapView
        center={view}
        zoom={view.zoom}
        markers={markers}
        onMove={center => setView(center)}
        onZoom={zoomBy}
        onMarker={id => setSelectedId(id === selectedId ? null : id)}
      >
        <Glass className={s.controls}>
          <button onClick={() => zoomBy(1)} aria-label="Yakınlaştır" disabled={view.zoom >= ZOOM.max}>
            <Icon name="plus" size={20} />
          </button>
          <button onClick={() => zoomBy(-1)} aria-label="Uzaklaştır" disabled={view.zoom <= ZOOM.min}>
            <Icon name="minus" size={20} />
          </button>
          <button onClick={locate} aria-label="Konumumu göster">
            <Icon name="navigate" size={18} />
          </button>
        </Glass>
        <a className={s.attribution} href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
          © OpenStreetMap
        </a>
      </MapView>
    </AppFrame>
  );
}

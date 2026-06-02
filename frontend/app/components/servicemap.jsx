"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const MapContainer = dynamic(() => import("react-leaflet").then((m) => m.MapContainer), { ssr: false });
const TileLayer = dynamic(() => import("react-leaflet").then((m) => m.TileLayer), { ssr: false });
const Marker = dynamic(() => import("react-leaflet").then((m) => m.Marker), { ssr: false });
const Popup = dynamic(() => import("react-leaflet").then((m) => m.Popup), { ssr: false });
const Circle = dynamic(() => import("react-leaflet").then((m) => m.Circle), { ssr: false });

const categoryColor = {
  Hospital: "#e11d48",
  ATM: "#2563eb",
  Shop: "#16a34a",
  Restaurant: "#ea580c",
  Pharmacy: "#9333ea",
};

function FlyTo({ center }) {
  const [hook, setHook] = useState(null);

  useEffect(() => {
    import("react-leaflet").then((m) => setHook(() => m.useMap));
  }, []);

  if (!hook) return null;

  return <FlyToInner useMap={hook} center={center} />;
}

function FlyToInner({ useMap, center }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo(center, map.getZoom(), { duration: 0.6 });
  }, [center, map]);

  return null;
}

function ClickHandler({ onMapClick }) {
  const [hook, setHook] = useState(null);

  useEffect(() => {
    import("react-leaflet").then((m) => setHook(() => m.useMap));
  }, []);

  if (!hook || !onMapClick) return null;

  return <ClickHandlerInner useMap={hook} onMapClick={onMapClick} />;
}

function ClickHandlerInner({ useMap, onMapClick }) {
  const map = useMap();

  useEffect(() => {
    const handler = (e) =>
      onMapClick({ lat: e.latlng.lat, lng: e.latlng.lng });

    map.on("click", handler);
    return () => {
      map.off("click", handler);
    };
  }, [map, onMapClick]);

  return null;
}

export default function ServiceMap({
  services = [],
  center = [28.6139, 77.209],
  zoom = 12,
  height = "500px",
  onSelect,
  onMapClick,
  marker,
  radius = 0, //  NEW (km)
}) {
  const [mounted, setMounted] = useState(false);
  const [L, setL] = useState(null);

  useEffect(() => {
    setMounted(true);

    import("leaflet").then((mod) => {
      const leaf = mod.default || mod;

      delete leaf.Icon.Default.prototype._getIconUrl;
      leaf.Icon.Default.mergeOptions({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      });

      setL(leaf);
    });
  }, []);

  if (!mounted || !L) {
    return (
      <div style={{ height }} className="rounded-xl bg-muted animate-pulse" />
    );
  }

 const createIcon = (category) => {
  const map = {
    Hospital: { label: "H", color: "#e11d48" },
    ATM: { label: "A", color: "#2563eb" },
    Shop: { label: "S", color: "#16a34a" },
    Restaurant: { label: "R", color: "#ea580c" },
    Pharmacy: { label: "P", color: "#9333ea" },
  };

  const data = map[category] || { label: "•", color: "#2563eb" };

  return L.divIcon({
    className: "",
    html: `
      <div style="
        width:34px;
        height:34px;
        background:${data.color};
        color:white;
        display:flex;
        align-items:center;
        justify-content:center;
        font-weight:800;
        font-size:14px;
        border-radius:50%;
        border:3px solid white;
        box-shadow:0 6px 15px rgba(0,0,0,0.35);
        font-family:Arial;
        transition:0.2s;
      ">
        ${data.label}
      </div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 34],
    popupAnchor: [0, -30],
  });
};

  const radiusInMeters = radius * 1000; //  IMPORTANT

  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ height, width: "100%" }}
      className="rounded-xl border border-border shadow-sm z-0"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <FlyTo center={center} />
      <ClickHandler onMapClick={onMapClick} />

      {/*  RADIUS CIRCLE ADDED */}
      {radius > 0 && (
        <Circle
          center={center}
          radius={radiusInMeters}
          pathOptions={{
            color: "#2563eb",
            fillColor: "#2563eb",
            fillOpacity: 0.1,
          }}
        />
      )}

      {/* CENTER MARKER */}
      {marker && (
        <Marker position={[marker.lat, marker.lng]}>
          <Popup>{marker.label ?? "Selected location"}</Popup>
        </Marker>
      )}

      {/* SERVICE MARKERS */}
      {services.map((s) => (
        <Marker
          key={s.id}
          position={[
  Number(s.latitude),
  Number(s.longitude)
]}
          icon={createIcon(s.category)}
          eventHandlers={{ click: () => onSelect?.(s) }}
        >
   <Popup>
  <div
    style={{
      minWidth: "220px",
      padding: "10px",
      borderRadius: "12px",
      display: "grid",
      gap: "8px",
      fontFamily: "Arial",
    }}
  >
    {/* TITLE */}
    <div
      style={{
        fontWeight: 800,
        fontSize: "17px",
        color: "#111827",
        lineHeight: "1.2",
      }}
    >
      {s.name}
    </div>

    {/* CATEGORY BADGE */}
    <div
      style={{
        display: "inline-block",
        width: "fit-content",
        padding: "3px 10px",
        borderRadius: "999px",
        fontSize: "12px",
        fontWeight: 600,
        background: "#eef2ff",
        color: "#4f46e5",
      }}
    >
      {s.category}
    </div>

    {/* RATING */}
    <div
      style={{
        fontSize: "14px",
        fontWeight: 600,
        color: "#374151",
      }}
    >
      ⭐ <span style={{ color: "#111827" }}>{Number(s.rating).toFixed(1)}</span>
    </div>

    {/* DISTANCE (HIGHLIGHTED) */}
    <div
      style={{
        fontSize: "13px",
        fontFamily: "monospace",
        padding: "6px 8px",
        borderRadius: "8px",
        background: "#f3f4f6",
        color: "#111827",
        fontWeight: 600,
      }}
    >
      {" "}
      {s.distance && s.distance > 0
        ? `${s.distance.toFixed(2)} km away`
        : "Distance not available"}
    </div>
  </div>
</Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
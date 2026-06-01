"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Check, RotateCcw, Save } from "lucide-react";
import Sidebar from "../../components/sidebar";
import { CATEGORIES } from "../../lib/services-data";
import api from "../../lib/api";

const ServiceMap = dynamic(() => import("../../components/servicemap"), { ssr: false });

const empty = { name: "", category: "", lat: "28.6139", lng: "77.2090", rating: "4.0" };

export default function AddServicesPage() {
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const lat = parseFloat(form.lat);
  const lng = parseFloat(form.lng);
  const validLatLng = !isNaN(lat) && !isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
  const valid = form.name.trim() && form.category && validLatLng && parseFloat(form.rating) >= 0 && parseFloat(form.rating) <= 5;

 async function submit(e) {
  e.preventDefault();

  if (!valid) return;

  try {

    const token = localStorage.getItem("token");

    const res = await api.post(
      "/services/",
      {
        name: form.name,
        category: form.category,
        latitude: parseFloat(form.lat),
        longitude: parseFloat(form.lng),
        rating: parseFloat(form.rating)
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    alert("Service Added Successfully");

    router.push("/admin/addservices");

  } catch (error) {

    console.error(error);

    alert("Failed To Add Service");
  }
}

  function reset() {
    setForm(empty);
  }

  const ok = (v) => (v ? <Check className="h-4 w-4" style={{ color: "var(--success)" }} /> : null);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Add new service</h1>
          <p className="text-sm text-muted-foreground">Pin a location on the map or enter coordinates manually.</p>
        </div>

        <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[420px_1fr]">
          <div className="ui-card p-5">
            <div className="mb-4 text-base font-semibold">Service details</div>
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between"><label className="ui-label" htmlFor="name">Service name</label>{ok(form.name.trim().length > 0)}</div>
                <input id="name" className="ui-input" value={form.name} onChange={(e) => set("name")(e.target.value)} placeholder="e.g. City General Hospital" required />
              </div>

              <div>
                <div className="flex items-center justify-between"><label className="ui-label">Category</label>{ok(!!form.category)}</div>
                <select className="ui-input" value={form.category} onChange={(e) => set("category")(e.target.value)}>
                  <option value="">Select category</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center justify-between"><label className="ui-label" htmlFor="lat">Latitude</label>{ok(validLatLng)}</div>
                  <input id="lat" className="ui-input" value={form.lat} onChange={(e) => set("lat")(e.target.value)} required />
                </div>
                <div>
                  <div className="flex items-center justify-between"><label className="ui-label" htmlFor="lng">Longitude</label>{ok(validLatLng)}</div>
                  <input id="lng" className="ui-input" value={form.lng} onChange={(e) => set("lng")(e.target.value)} required />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between"><label className="ui-label" htmlFor="rating">Rating (0–5)</label>{ok(parseFloat(form.rating) >= 0 && parseFloat(form.rating) <= 5)}</div>
                <input id="rating" type="number" min="0" max="5" step="0.1" className="ui-input" value={form.rating} onChange={(e) => set("rating")(e.target.value)} required />
              </div>

              <div className="flex gap-2 pt-2">
                <button type="submit" disabled={!valid} className="ui-btn ui-btn-primary flex-1"><Save className="h-4 w-4" />Save</button>
                <button type="button" className="ui-btn ui-btn-outline" onClick={reset}><RotateCcw className="h-4 w-4" />Reset</button>
              </div>
            </div>
          </div>

          <div className="ui-card overflow-hidden">
            <div className="p-5 pb-2 text-base font-semibold">Pick location on map</div>
            <div className="p-2">
              <ServiceMap
                services={[]}
                center={validLatLng ? [lat, lng] : [28.6139, 77.209]}
                marker={validLatLng ? { lat, lng, label: form.name || "New service" } : undefined}
                height="500px"
                onMapClick={({ lat: la, lng: ln }) => {
                  set("lat")(la.toFixed(6));
                  set("lng")(ln.toFixed(6));
                }}
              />
              <p className="px-2 py-2 text-xs text-muted-foreground">Click anywhere on the map to set coordinates.</p>
            </div>
          </div>
        </form>
      </main>
    </div>
  );
}

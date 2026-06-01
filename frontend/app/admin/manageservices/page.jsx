"use client";

import { useMemo, useState } from "react";
import { Edit3, Eye, Search, Star, Trash2 } from "lucide-react";
import Sidebar from "../../components/sidebar";
import { CATEGORIES, SERVICES } from "../../lib/services-data";
import { useEffect } from "react";
import api from "../../lib/api";
import Swal from "sweetalert2";

const PAGE_SIZE = 6;

export default function ManageServicesPage() {
  const [list, setList] = useState([]);
  useEffect(() => {
  fetchServices();
}, []);

async function fetchServices() {
  try {

    const res = await api.get("/services/");

    setList(res.data);

  } catch (error) {

    console.error("Error Loading Services:", error);

  }
}

  const [q, setQ] = useState("");
  const [active, setActive] = useState(new Set(["all"]));
  const [page, setPage] = useState(1);
  const [toDelete, setToDelete] = useState(null);
const [editService, setEditService] = useState(null);

const [formData, setFormData] = useState({
  name: "",
  category: "",
  rating: "",
  lat: "",
  lng: "",
});
  const filtered = useMemo(
    () =>
      list.filter(
        (s) =>
          (active.has("all") || active.has(s.category)) &&
          (q === "" || s.name.toLowerCase().includes(q.toLowerCase())),
      ),
    [list, q, active],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const pageData = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  function toggleCat(c) {
    setPage(1);
    if (c === "all") return setActive(new Set(["all"]));
    const next = new Set(active);
    next.delete("all");
    next.has(c) ? next.delete(c) : next.add(c);
    if (next.size === 0) next.add("all");
    setActive(next);
  }

 async function confirmDelete() {

  if (!toDelete) return;

  try {

    const token = localStorage.getItem("token");

    await api.delete(
      `/services/${toDelete.id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    fetchServices();

    setToDelete(null);

    alert("Service Deleted Successfully");

  } catch (error) {

    console.error(error);

    alert("Delete Failed");

  }
}

function handleEdit(service) {
  setEditService(service);

  setFormData({
    name: service.name,
    category: service.category,
    rating: service.rating,
    lat: service.lat,
    lng: service.lng,
  });
}

async function handleUpdate() {

  try {

    const token = localStorage.getItem("token");

    await api.put(
      `/services/${editService.id}`,
      {
        name: formData.name,
        category: formData.category,
        latitude: Number(formData.lat),
        longitude: Number(formData.lng),
        rating: Number(formData.rating)
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    await fetchServices();

    setEditService(null);

    Swal.fire({
      icon: "success",
      title: "Service Updated",
      text: "Service details updated successfully.",
      timer: 2000,
      showConfirmButton: false,
    });

  } catch (error) {

    console.error("Update Error:", error);

    Swal.fire({
      icon: "error",
      title: "Update Failed",
      text: "Something went wrong",
    });

  }
}


  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Manage services</h1>
          <p className="text-sm text-muted-foreground">{filtered.length} services match your filters.</p>
        </div>

        <div className="ui-card">
          <div className="space-y-4 p-5">
            <div className="text-base font-semibold">Filters</div>
            <div className="relative">
  <Search
    size={18}
    className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 z-10"
  />

  <input
    type="text"
    value={q}
    onChange={(e) => {
      setQ(e.target.value);
      setPage(1);
    }}
    placeholder="Search services..."
    className="w-full h-11 rounded-md border border-gray-300 bg-white pl-12 pr-4 outline-none"
  />
</div>
            <div className="flex flex-wrap gap-2">
              {["all", ...CATEGORIES].map((c) => {
                const on = active.has(c);
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => toggleCat(c)}
                    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-background text-muted-foreground hover:bg-secondary"
                    }`}
                  >
                    {c === "all" ? "All" : c}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-y border-border bg-muted/40 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Category</th>
                  <th className="px-4 py-2 text-left">Rating</th>
                  <th className="px-4 py-2 text-left">Coordinates</th>
                  <th className="px-4 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageData.map((s) => (
                  <tr key={s.id} className="border-b border-border">
                    <td className="px-4 py-2 font-medium">{s.name}</td>
                    <td className="px-4 py-2"><span className="ui-badge ui-badge-outline">{s.category}</span></td>
                    <td className="px-4 py-2"><span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5" style={{ color: "var(--warning)", fill: "var(--warning)" }} />{s.rating.toFixed(1)}</span></td>
                    <td className="px-4 py-2 font-mono text-xs">
                    {s.latitude
                      ? `${Number(s.latitude).toFixed(4)}, ${Number(s.longitude).toFixed(4)}`
                      : "N/A"}
                  </td>
                    <td className="px-4 py-2 text-right">
                      <div className="inline-flex gap-1">
                        <button className="ui-btn ui-btn-ghost ui-btn-icon "aria-label="Edit"onClick={() => handleEdit(s)}>
                        <Edit3 className="h-4 w-4" />
                      </button>
                        <button className="ui-btn ui-btn-ghost ui-btn-icon" aria-label="Delete" style={{ color: "var(--destructive)" }} onClick={() => setToDelete(s)}><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
                {pageData.length === 0 && (
                  <tr><td colSpan={5} className="py-10 text-center text-muted-foreground">No services match.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <div className="flex items-center justify-between border-t border-border px-4 py-3">
            <div className="text-sm text-muted-foreground">Page {current} of {totalPages}</div>
            <div className="flex gap-2">
              <button className="ui-btn ui-btn-outline ui-btn-sm" disabled={current <= 1} onClick={() => setPage(current - 1)}>Previous</button>
              <button className="ui-btn ui-btn-outline ui-btn-sm" disabled={current >= totalPages} onClick={() => setPage(current + 1)}>Next</button>
            </div>
          </div>
        </div>
      </main>

{editService && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    onClick={() => setEditService(null)}
  >
    <div
      className="ui-card w-full max-w-lg p-6"
      onClick={(e) => e.stopPropagation()}
    >
      <h2 className="text-lg font-semibold mb-4">
        Edit Service
      </h2>

      <div className="space-y-3">

        <input
          type="text"
          value={formData.name}
          onChange={(e) =>
            setFormData({
              ...formData,
              name: e.target.value,
            })
          }
          placeholder="Service Name"
          className="w-full border rounded-md p-2"
        />

        <input
          type="text"
          value={formData.category}
          onChange={(e) =>
            setFormData({
              ...formData,
              category: e.target.value,
            })
          }
          placeholder="Category"
          className="w-full border rounded-md p-2"
        />

        <input
          type="number"
          value={formData.rating}
          onChange={(e) =>
            setFormData({
              ...formData,
              rating: e.target.value,
            })
          }
          placeholder="Rating"
          className="w-full border rounded-md p-2"
        />

        <input
          type="number"
          value={formData.lat}
          onChange={(e) =>
            setFormData({
              ...formData,
              lat: e.target.value,
            })
          }
          placeholder="Latitude"
          className="w-full border rounded-md p-2"
        />

        <input
          type="number"
          value={formData.lng}
          onChange={(e) =>
            setFormData({
              ...formData,
              lng: e.target.value,
            })
          }
          placeholder="Longitude"
          className="w-full border rounded-md p-2"
        />

      </div>

      <div className="mt-5 flex justify-end gap-2">
        <button
          className="ui-btn ui-btn-outline"
          onClick={() => setEditService(null)}
        >
          Cancel
        </button>

        <button
          className="ui-btn ui-btn-primary"
          onClick={handleUpdate}
        >
          Update Service
        </button>
      </div>
    </div>
  </div>
)}

      {toDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setToDelete(null)}>
          <div className="ui-card w-full max-w-md p-6" onClick={(e) => e.stopPropagation()}>
            <h2 className="text-lg font-semibold">Delete this service?</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              This will permanently remove <span className="font-medium text-foreground">{toDelete.name}</span>. This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button className="ui-btn ui-btn-outline" onClick={() => setToDelete(null)}>Cancel</button>
              <button className="ui-btn ui-btn-primary" style={{ background: "var(--destructive)", color: "var(--destructive-foreground)" }} onClick={confirmDelete}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
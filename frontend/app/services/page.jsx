"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import api from "../lib/api";
import {
  Search,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Star,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  SlidersHorizontal,
  Download,
  Shield,
} from "lucide-react";

import { CATEGORIES} from "../lib/services-data";

const PAGE_SIZE = 10;

const CATEGORY_COLORS = {
  Hospital: "#ef4444",
  ATM: "#2563eb",
  Shop: "#16a34a",
  Restaurant: "#ea580c",
  Pharmacy: "#7c3aed",
};

const CATEGORY_ICONS = {
  Hospital: "🏥",
  ATM: "🏧",
  Shop: "🛒",
  Restaurant: "🍽️",
  Pharmacy: "💊",
};

function TopNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <MapPin className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold">NearbyFinder</span>
            <span className="text-xs text-muted-foreground">GIS Services</span>
          </div>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          <Link href="/" className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">Home</Link>
          <Link href="/search" className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">Search</Link>
          <Link href="/services" className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground">Services</Link>
        </nav>
        
      </div>
    </header>
  );
}

export default function ServicesPage() {

const [services, setServices] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState("all");

  const [sortField, setSortField] = useState("createdAt");
  const [sortDir, setSortDir] = useState("desc");

  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(true);

useEffect(() => {
  const loadServices = async () => {
    try {
      setLoading(true);

      const res = await api.get("/services"); 
      setServices(res.data);

    } catch (err) {
      console.log("API Error:", err);
    } finally {
      setLoading(false);
    }
  };

  loadServices();
}, []);

  const filtered = useMemo(() => {
  let result = [...services];

  if (search) {
    result = result.filter((s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.category.toLowerCase().includes(search.toLowerCase())
    );
  }

  if (categoryFilter !== "all") {
    result = result.filter((s) => s.category === categoryFilter);
  }

  if (ratingFilter !== "all") {
    result = result.filter((s) => s.rating >= parseFloat(ratingFilter));
  }

  result.sort((a, b) => {
    let av = a[sortField];
    let bv = b[sortField];

    if (typeof av === "string") av = av.toLowerCase();
    if (typeof bv === "string") bv = bv.toLowerCase();

    return av < bv ? (sortDir === "asc" ? -1 : 1)
         : av > bv ? (sortDir === "asc" ? 1 : -1)
         : 0;
  });

  return result;
}, [services, search, categoryFilter, ratingFilter, sortField, sortDir]);

  const totalPages = Math.max(
    1,
    Math.ceil(filtered.length / PAGE_SIZE)
  );

  const paginated = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  };

  const SortIcon = ({ field }) => {
    if (sortField !== field)
      return <ArrowUpDown className="w-3 h-3" />;

    return sortDir === "asc" ? (
      <ArrowUp className="w-3 h-3" />
    ) : (
      <ArrowDown className="w-3 h-3" />
    );
  };

  return (
    <div
      className="min-h-screen"
      style={{ background: "oklch(0.985 0.008 90)" }}
    >
      <TopNav />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Service Management
            </h1>

            <p className="text-slate-500 mt-1">
              {filtered.length} services found
            </p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-white border rounded-xl"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>

            
          </div>
        </div>

        {showFilters && (
          <div className="bg-white rounded-2xl border shadow-sm p-5 mb-6">
            <h3 className="font-semibold mb-4">
              Filter & Search
            </h3>

            <div className="grid md:grid-cols-3 gap-4">

              <div className="relative">
                <Search className="absolute left-3 top-3.5 w-4 h-4 text-slate-400" />

                <input
                  type="text"
                  placeholder="Search services..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="w-full border rounded-xl pl-10 pr-3 py-2.5"
                />
              </div>

              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setPage(1);
                }}
                className="border rounded-xl px-3 py-2.5"
              >
                <option value="all">All Categories</option>

                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                value={ratingFilter}
                onChange={(e) => {
                  setRatingFilter(e.target.value);
                  setPage(1);
                }}
                className="border rounded-xl px-3 py-2.5"
              >
                <option value="all">All Ratings</option>
                <option value="3">3+ Stars</option>
                <option value="4">4+ Stars</option>
                <option value="4.5">4.5+ Stars</option>
              </select>

            </div>
                      </div>
        )}

        {/* Services Table */}
        <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">

              <thead>
                <tr className="bg-slate-50 border-b">

                  <th className="px-5 py-4 text-left">
                    <button
                      onClick={() => handleSort("name")}
                      className="flex items-center gap-1 font-semibold text-slate-600"
                    >
                      Service Name
                      <SortIcon field="name" />
                    </button>
                  </th>

                  <th className="px-4 py-4 text-left">
                    <button
                      onClick={() => handleSort("category")}
                      className="flex items-center gap-1 font-semibold text-slate-600"
                    >
                      Category
                      <SortIcon field="category" />
                    </button>
                  </th>

                  <th className="px-4 py-4 text-left">
                    <button
                      onClick={() => handleSort("rating")}
                      className="flex items-center gap-1 font-semibold text-slate-600"
                    >
                      Rating
                      <SortIcon field="rating" />
                    </button>
                  </th>

                  <th className="px-4 py-4 text-left font-semibold text-slate-600">
                    Latitude
                  </th>

                  <th className="px-4 py-4 text-left font-semibold text-slate-600">
                    Longitude
                  </th>

                  <th className="px-4 py-4 text-left">
                    <button
                      onClick={() => handleSort("createdAt")}
                      className="flex items-center gap-1 font-semibold text-slate-600"
                    >
                      Created
                      <SortIcon field="createdAt" />
                    </button>
                  </th>

                </tr>
              </thead>

              <tbody>

                {paginated.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="text-center py-16 text-slate-500"
                    >
                      No services found
                    </td>
                  </tr>
                ) : (
                  paginated.map((service, index) => (
                    <tr
                      key={service.id}
                      className={`border-b hover:bg-slate-50 transition ${
                        index % 2 === 0 ? "" : "bg-slate-50/40"
                      }`}
                    >
                      {/* Name */}
                      <td className="px-5 py-4">

                        <div className="flex items-center gap-3">

                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-lg"
                            style={{
                              backgroundColor:
                                CATEGORY_COLORS[service.category] + "20",
                            }}
                          >
                            {CATEGORY_ICONS[service.category]}
                          </div>

                          <div>
                            <div className="font-semibold text-slate-900">
                              {service.name}
                            </div>

                            <div className="text-xs text-slate-400">
                              ID : {service.id}
                            </div>
                          </div>

                        </div>

                      </td>

                      {/* Category */}
                      <td className="px-4 py-4">

                        <span
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium"
                          style={{
                            backgroundColor:
                              CATEGORY_COLORS[service.category] + "15",
                            color:
                              CATEGORY_COLORS[service.category],
                          }}
                        >
                          {CATEGORY_ICONS[service.category]}
                          {service.category}
                        </span>

                      </td>

                      {/* Rating */}
                      <td className="px-4 py-4">

                        <div className="flex items-center gap-2">

                          <div className="flex">

                            {[1, 2, 3, 4, 5].map((n) => (
                              <Star
                                key={n}
                                className={`w-3.5 h-3.5 ${
                                  n <= Math.round(service.rating)
                                    ? "fill-yellow-400 stroke-yellow-400"
                                    : "stroke-slate-200"
                                }`}
                              />
                            ))}

                          </div>

                          <span className="font-medium text-slate-700">
                           {(service.rating ?? 0).toFixed(1)}
                          </span>

                        </div>

                      </td>

                      {/* Latitude */}
                      <td className="px-4 py-4">

                        <span className="bg-slate-100 px-2 py-1 rounded-md text-xs font-mono">
                          {service.latitude.toFixed(4)}
                        </span>

                      </td>

                      {/* Longitude */}
                      <td className="px-4 py-4">

                        <span className="bg-slate-100 px-2 py-1 rounded-md text-xs font-mono">
                          {service.longitude.toFixed(4)}
                        </span>

                      </td>

                      {/* Created */}
                      <td className="px-4 py-4">

                        <span className="text-slate-500 text-xs">
                          {service.created_at}
                        </span>

                      </td>

                    </tr>
                  ))
                )}

              </tbody>

            </table>
          </div>
                    {/* Pagination */}
          {filtered.length > 0 && (
            <div className="px-5 py-4 border-t flex flex-col sm:flex-row items-center justify-between gap-4">

              <div className="text-sm text-slate-500">
                Showing
                <span className="font-semibold text-slate-800 mx-1">
                  {(page - 1) * PAGE_SIZE + 1}
                </span>
                -
                <span className="font-semibold text-slate-800 mx-1">
                  {Math.min(page * PAGE_SIZE, filtered.length)}
                </span>
                of
                <span className="font-semibold text-slate-800 ml-1">
                  {filtered.length}
                </span>
              </div>

              <div className="flex items-center gap-2">

                <button
                  onClick={() => setPage(1)}
                  disabled={page === 1}
                  className="px-3 py-2 rounded-lg border disabled:opacity-40"
                >
                  First
                </button>

                <button
                  onClick={() =>
                    setPage((p) => Math.max(1, p - 1))
                  }
                  disabled={page === 1}
                  className="p-2 rounded-lg border disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                {Array.from(
                  { length: totalPages },
                  (_, i) => i + 1
                )
                  .filter(
                    (p) =>
                      p === 1 ||
                      p === totalPages ||
                      Math.abs(page - p) <= 1
                  )
                  .map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-9 h-9 rounded-lg text-sm font-medium ${
                        page === p
                          ? "text-white"
                          : "border"
                      }`}
                      style={
                        page === p
                          ? {
                              background:
                                "oklch(0.57 0.1 202.14)",
                            }
                          : {}
                      }
                    >
                      {p}
                    </button>
                  ))}

                <button
                  onClick={() =>
                    setPage((p) =>
                      Math.min(totalPages, p + 1)
                    )
                  }
                  disabled={page === totalPages}
                  className="p-2 rounded-lg border disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setPage(totalPages)}
                  disabled={page === totalPages}
                  className="px-3 py-2 rounded-lg border disabled:opacity-40"
                >
                  Last
                </button>

              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
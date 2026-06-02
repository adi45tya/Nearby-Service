"use client";

import { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Crosshair,
  MapPin,
  Search as SearchIcon,
  Shield,
} from "lucide-react";

const ServiceMap = dynamic(
  () => import("../components/servicemap"),
  { ssr: false }
);

function TopNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <MapPin className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold">
              NearbyFinder
            </span>
            <span className="text-xs text-muted-foreground">
              GIS Services
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/"
            className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            Home
          </Link>

          <Link
            href="/search"
            className="rounded-md px-3 py-2 text-sm font-medium text-foreground bg-secondary"
          >
            Search
          </Link>

          <Link
            href="/services"
            className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground"
          >
            Services
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default function SearchPage() {
  const [results, setResults] = useState([]);
  const [lat, setLat] = useState("28.6139");
  const [lng, setLng] = useState("77.2090");
  const [radius, setRadius] = useState("5");


  const [submitted, setSubmitted] = useState({
    lat: 28.6139,
    lng: 77.209,
    radius: 5,
  });

  const useMyLocation = () => {
    if (!("geolocation" in navigator)) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude.toFixed(6));
        setLng(pos.coords.longitude.toFixed(6));
      },
      () => alert("Unable to retrieve location")
    );
  };

const onSearch = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch(
      `http://localhost:8000/services/nearby?latitude=${lat}&longitude=${lng}&radius=5000`
    );

    const data = await response.json();

    setResults(data);

    setSubmitted({
      lat: parseFloat(lat),
      lng: parseFloat(lng),
      radius: parseFloat(radius),
    });
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="min-h-screen bg-background">
      <TopNav />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <h1 className="text-3xl font-semibold tracking-tight">
            Nearby Service Search
          </h1>

          <p className="mt-1 text-muted-foreground">
            Find services within a custom radius from any coordinate.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[400px_1fr]">
          <div className="space-y-4">
            <div className="ui-card p-5">
              <div className="mb-4 text-base font-semibold">
                Search Parameters
              </div>

              <form
                onSubmit={onSearch}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="lat"
                      className="ui-label"
                    >
                      Latitude
                    </label>

                    <input
                      id="lat"
                      className="ui-input"
                      value={lat}
                      onChange={(e) =>
                        setLat(e.target.value)
                      }
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lng"
                      className="ui-label"
                    >
                      Longitude
                    </label>

                    <input
                      id="lng"
                      className="ui-input"
                      value={lng}
                      onChange={(e) =>
                        setLng(e.target.value)
                      }
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="radius"
                    className="ui-label"
                  >
                    Radius (km)
                  </label>

                  <input
                    id="radius"
                    type="number"
                    className="ui-input"
                    value={radius}
                    onChange={(e) =>
                      setRadius(e.target.value)
                    }
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    className="ui-btn ui-btn-outline flex-1"
                    onClick={useMyLocation}
                  >
                    <Crosshair className="h-4 w-4" />
                    My Location
                  </button>

                  <button
                    type="submit"
                    className="ui-btn ui-btn-primary flex-1"
                  >
                    <SearchIcon className="h-4 w-4" />
                    Search
                  </button>
                </div>
              </form>
            </div>
          </div>

          <div className="space-y-4">
            <div className="ui-card overflow-hidden">
              <div className="p-2">
                <ServiceMap
                  services={[]}
                  center={[
                    submitted.lat,
                    submitted.lng,
                  ]}
                  marker={{
                    lat: submitted.lat,
                    lng: submitted.lng,
                    label: `Search Center (${submitted.radius} km)`,
                  }}
                  height="380px"
                />
{/* <ServiceMap
  services={results}
  center={[submitted.lat, submitted.lng]}
  radius={submitted.radius}
  marker={{
    lat: submitted.lat,
    lng: submitted.lng,
    label: `Search Center (${submitted.radius} km)`,
  }}
  height="380px"
/> */}

              </div>
            </div>

            <div className="ui-card">
              <div className="flex items-center justify-between p-4">
                <div className="text-base font-semibold">
                  Results
                </div>

                <span className="ui-badge ui-badge-secondary">
                  {results.length} found
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-y border-border bg-muted/40 text-xs uppercase text-muted-foreground">
                    <tr>
                      <th className="px-4 py-2 text-left">
                        Name
                      </th>
                      <th className="px-4 py-2 text-left">
                        Category
                      </th>
                      <th className="px-4 py-2 text-left">
                        Distance
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                {results.length > 0 ? (
                  results.map((service) => (
                    <tr key={service.id}>
                      <td className="px-4 py-2">
                        {service.name}
                      </td>

                      <td className="px-4 py-2">
                        {service.category}
                      </td>

                      <td className="px-4 py-2">
                        {service.distance} km
                      </td> 
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={3} className="py-8 text-center">
                      No services available
                    </td>
                  </tr>
                )}
              </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
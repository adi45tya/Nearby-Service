"use client";

import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Activity, Banknote, Hospital, MapPin, Search, Shield, ShoppingBag, Star } from "lucide-react";
const ServiceMap = dynamic(() => import("./components/servicemap"), { ssr: false });




const TONE = {
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  destructive: "bg-destructive/10 text-destructive",
};

function StatCard({ label, value, Icon, tone = "primary" }) {
  return (
    <div className="ui-card transition-shadow hover:shadow-md">
      <div className="flex items-center justify-between p-5">
        <div>
          <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
          <div className="mt-1 text-3xl font-semibold tracking-tight">{value}</div>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${TONE[tone]}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}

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

export default function HomePage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [selected, setSelected] = useState(null);
const [userLocation, setUserLocation] = useState(null);

const [results, setResults] = useState([]);

useEffect(() => {
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation([
          position.coords.latitude,
          position.coords.longitude,
        ]);
      },
      (error) => {
        console.error("Location access denied:", error);
      },
      {
        enableHighAccuracy: true,
      }
    );
  }
}, []);


  const [userLoc] = useState({
    lat: 28.6139,
    lng: 77.209,
  });

 const center = selected
  ? [selected.lat, selected.lng]
  : userLocation || [28.6139, 77.209];

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-8">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Discover services <span className="text-primary">near you</span>
          </h1>
          <p className="mt-2 text-muted-foreground">
            Real-time GIS-powered search across hospitals, ATMs, shops and more.
          </p>
        </div>

       <div className="ui-card overflow-hidden w-full">
  <div className="p-2">
    <ServiceMap
  services={results}
  center={center}
  userLocation={userLocation}
  onSelect={setSelected}
  height="700px"
/>
  </div>
</div>

        <div className="mt-8 text-center text-sm text-muted-foreground">
          Looking for more tools?{" "}
          <Link href="/search" className="font-medium text-primary hover:underline">
            Try geolocation search →
          </Link>
        </div>
      </main>
    </div>
  );
}

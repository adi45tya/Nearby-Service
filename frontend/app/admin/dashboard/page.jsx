"use client";

import { useMemo, useEffect, useState } from "react";
import api from "../../lib/api";
import Link from "next/link";
import { Activity, Banknote, Bell, Hospital, PlusCircle, Settings, ShoppingBag, Star, UserCircle2 } from "lucide-react";
import Sidebar from "../../components/sidebar";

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


export default function DashboardPage() {

  const [services, setServices] = useState([]);

  const [stats, setStats] = useState({
    total: 0,
    hospitals: 0,
    atms: 0,
    shops: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  async function loadDashboard() {
    try {

      const res = await api.get("/services/");

      const data = res.data;

      setServices(data);

      setStats({
        total: data.length,
        hospitals: data.filter(
          (s) => s.category === "Hospital"
        ).length,

        atms: data.filter(
          (s) => s.category === "ATM"
        ).length,

        shops: data.filter(
          (s) => s.category === "Shop"
        ).length,
      });

    } catch (error) {

      console.error("Dashboard Error:", error);

    }
  }


  const chartData = useMemo(() => {

  const categories = [
    ...new Set(
      services.map((s) => s.category)
    ),
  ];

  return categories.map((category) => ({
    category,
    count: services.filter(
      (s) => s.category === category
    ).length,
  }));

}, [services]);
  const recent = useMemo(() => {

  return [...services]
    .sort(
      (a, b) =>
        new Date(b.created_at) -
        new Date(a.created_at)
    )
    .slice(0, 5);

}, [services]);
  const max = Math.max(...chartData.map((d) => d.count), 1);

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-background/80 px-4 backdrop-blur sm:px-6">
          <div className="ml-auto flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full bg-secondary px-2 py-1 pr-3">
              <UserCircle2 className="h-6 w-6 text-muted-foreground" />
              <span className="text-sm font-medium">Admin</span>
            </div>
          </div>
        </header>
        <main className="flex-1 space-y-6 p-4 sm:p-6 lg:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
              <p className="text-sm text-muted-foreground">Welcome back, here&apos;s what&apos;s happening today.</p>
            </div>
            <div className="flex gap-2">
              <Link href="/admin/addservices" className="ui-btn ui-btn-primary"><PlusCircle className="h-4 w-4" />Add Service</Link>
              <Link href="/admin/manageservices" className="ui-btn ui-btn-outline"><Settings className="h-4 w-4" />Manage</Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Total Services" value={stats.total} Icon={Activity} tone="primary" />
            <StatCard label="Hospitals" value={stats.hospitals} Icon={Hospital} tone="destructive" />
            <StatCard label="ATMs" value={stats.atms} Icon={Banknote} tone="primary" />
            <StatCard label="Shops" value={stats.shops} Icon={ShoppingBag} tone="success" />
          </div>

          <div className="ui-card">
            <div className="p-5 text-base font-semibold">Recent services</div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-y border-border bg-muted/40 text-xs uppercase text-muted-foreground">
                  <tr>
                    <th className="px-4 py-2 text-left">Name</th>
                    <th className="px-4 py-2 text-left">Category</th>
                    <th className="px-4 py-2 text-left">Rating</th>
                    <th className="px-4 py-2 text-right">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {recent.map((s) => (
                    <tr key={s.id} className="border-b border-border">
                      <td className="px-4 py-2 font-medium">{s.name}</td>
                      <td className="px-4 py-2"><span className="ui-badge ui-badge-outline">{s.category}</span></td>
                      <td className="px-4 py-2"><span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5" style={{ color: "var(--warning)", fill: "var(--warning)" }} />{Number(s.rating).toFixed(1)}</span></td>
                      <td className="px-4 py-2 text-right text-muted-foreground">{new Date(s.created_at).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
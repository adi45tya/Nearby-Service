"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function AdminLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    console.log("LAYOUT RUNNING");

    const token = localStorage.getItem("token");
    console.log("TOKEN =", token);

    if (!token && pathname !== "/admin/login") {
      router.replace("/admin/login");
    }
  }, [pathname]);

  return children;
}
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "@/app/lib/api";
import { Eye, EyeOff, Lock, User, MapPin } from "lucide-react";

export default function LoginPage() {
  const [show, setShow] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  async function onSubmit(e) {
  e.preventDefault();

  try {

    const formData = new URLSearchParams();

    formData.append("username", username);
    formData.append("password", password);

    const res = await api.post(
      "/auth/login",
      formData,
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
      }
    );

    localStorage.setItem(
      "token",
      res.data.access_token
    );

    router.push("/admin/dashboard");

  } catch (error) {
    console.log(error);
    alert("Invalid Credentials");
  }
}

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(59,130,246,0.2), transparent)",
        }}
      />

      <div className="flex min-h-screen items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">

          <Link
            href="/"
            className="mb-6 flex items-center justify-center gap-2"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg">
              <MapPin className="h-6 w-6" />
            </div>

            <span className="text-lg font-semibold">
              NearbyFinder
            </span>
          </Link>

          <div className="rounded-2xl border bg-white p-8 shadow-xl">

            <div className="mb-6 text-center">
              <h1 className="text-2xl font-semibold">
                Admin Login
              </h1>

              <p className="mt-1 text-sm text-gray-500">
                Login to manage services
              </p>
            </div>

            <form onSubmit={onSubmit} className="space-y-4">

              <div>
                <label className="block mb-2">
                  Username
                </label>

                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-gray-500" />

                  <input
                    type="text"
                    placeholder="Enter Username"
                    className="w-full border rounded-lg p-2 pl-10"
                    value={username}
                    onChange={(e) =>
                      setUsername(e.target.value)
                    }
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2">
                  Password
                </label>

                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />

                  <input
                    type={show ? "text" : "password"}
                    placeholder="Enter Password"
                    className="w-full border rounded-lg p-2 pl-10"
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    required
                  />

                  <button
                    type="button"
                    onClick={() => setShow(!show)}
                    className="absolute right-3 top-3"
                  >
                    {show ? (
                      <EyeOff size={18} />
                    ) : (
                      <Eye size={18} />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white rounded-lg p-2"
              >
                Login
              </button>

            </form>

          </div>
        </div>
      </div>
    </div>
  );
}
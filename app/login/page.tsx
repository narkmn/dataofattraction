"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: any) {
    e.preventDefault();

    await signIn("credentials", {
      email,
      password,
      callbackUrl: "/dashboard",
    });
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#0B1220] text-gray-100 px-6">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-md space-y-6"
      >
        <h1 className="text-3xl font-playfair text-center">
          Sign In
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full rounded-md bg-[#111827] px-4 py-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full rounded-md bg-[#111827] px-4 py-3"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="w-full rounded-full bg-teal-400 py-3 text-[#0B1220]">
          Login
        </button>
      </form>
    </main>
  );
}
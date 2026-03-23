"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";

export function CreateLinkForm() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const url = inputRef.current?.value.trim();
    if (!url) return;

    setError(null);
    setLoading(true);

    const res = await fetch("/api/links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    setLoading(false);

    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Something went wrong");
      return;
    }

    if (inputRef.current) inputRef.current.value = "";
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
      <input
        ref={inputRef}
        type="url"
        placeholder="https://example.com/your-long-url"
        required
        className="flex-1 bg-zinc-900 border border-zinc-700 rounded-md px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-zinc-500 transition-colors"
      />
      <button
        type="submit"
        disabled={loading}
        className="bg-zinc-100 text-zinc-900 font-medium text-sm px-5 py-2.5 rounded-md hover:bg-zinc-200 transition-colors disabled:opacity-60 shrink-0"
      >
        {loading ? "Creating..." : "Shorten"}
      </button>
      {error && (
        <p className="text-sm text-red-400 sm:col-span-2">{error}</p>
      )}
    </form>
  );
}

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { truncateUrl } from "@/lib/utils";

type Link = {
  id: string;
  slug: string;
  url: string;
  clicks: number;
  createdAt: Date | string;
};

export function LinkCard({ link }: { link: Link }) {
  const router = useRouter();
  const [copied, setCopied] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const shortUrl = `${window.location.origin}/${link.slug}`;

  async function handleCopy() {
    await navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function handleDelete() {
    if (!confirm("Delete this link?")) return;
    setDeleting(true);
    await fetch(`/api/links?id=${link.id}`, { method: "DELETE" });
    router.refresh();
  }

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-5 py-4 flex items-center gap-4">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-zinc-100 truncate">{shortUrl}</p>
        <p className="text-xs text-zinc-500 truncate mt-0.5">{truncateUrl(link.url)}</p>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <span className="text-sm text-zinc-400 tabular-nums">
          {link.clicks} {link.clicks === 1 ? "click" : "clicks"}
        </span>

        <button
          onClick={handleCopy}
          className="text-xs border border-zinc-700 text-zinc-300 px-3 py-1 rounded hover:border-zinc-500 transition-colors"
        >
          {copied ? "Copied!" : "Copy"}
        </button>

        <button
          onClick={handleDelete}
          disabled={deleting}
          className="text-xs text-red-400 hover:text-red-300 transition-colors disabled:opacity-50"
        >
          {deleting ? "..." : "Delete"}
        </button>
      </div>
    </div>
  );
}

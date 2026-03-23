import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
import { LinkCard } from "@/components/link-card";
import { StatsCard } from "@/components/stats-card";
import { CreateLinkForm } from "@/components/create-link-form";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect("/");
  }

  const links = await db.link.findMany({
    where: { userId: session.user.id },
    orderBy: { createdAt: "desc" },
  });

  const totalClicks = links.reduce((acc, l) => acc + l.clicks, 0);

  return (
    <div className="min-h-screen bg-zinc-950">
      <header className="border-b border-zinc-800 px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-lg font-semibold tracking-tight">
            snip
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinc-400">{session.user.email}</span>
            <Link
              href="/api/auth/signout"
              className="text-sm text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              Sign out
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-10">
        <h1 className="text-xl font-semibold mb-8">Dashboard</h1>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          <StatsCard label="Total links" value={links.length} />
          <StatsCard label="Total clicks" value={totalClicks} />
          {/* TODO: add this week's clicks */}
        </div>

        <div className="mb-10">
          <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-4">
            New link
          </h2>
          <CreateLinkForm />
        </div>

        <div>
          <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-4">
            Your links
          </h2>
          {links.length === 0 ? (
            <p className="text-sm text-zinc-500 py-8 text-center border border-zinc-800 rounded-lg">
              No links yet. Create one above.
            </p>
          ) : (
            <div className="space-y-3">
              {links.map((link) => (
                <LinkCard key={link.id} link={link} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

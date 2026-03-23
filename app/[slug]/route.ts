import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(
  _req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const { slug } = params;

  const link = await db.link.findUnique({ where: { slug } });

  if (!link) {
    return new NextResponse("Not found", { status: 404 });
  }

  // fire and forget — don't await so the redirect is instant
  db.link.update({
    where: { id: link.id },
    data: { clicks: { increment: 1 } },
  }).catch(() => {
    // not worth crashing over
  });

  return NextResponse.redirect(link.url, { status: 302 });
}

import { NextResponse } from "next/server";
import siteData from "@/data/site.json";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const service = siteData.services.find((s) => s.slug === slug);
  if (!service) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(service);
}

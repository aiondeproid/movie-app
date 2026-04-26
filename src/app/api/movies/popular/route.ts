import { NextRequest, NextResponse } from "next/server";
import { getPopularMovies } from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const page = Number(request.nextUrl.searchParams.get("page") ?? "1");
  try {
    const data = await getPopularMovies(page);
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

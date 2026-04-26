import { NextRequest, NextResponse } from "next/server";
import { getMoviesByGenre } from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const genre = request.nextUrl.searchParams.get("genre");
  const page = Number(request.nextUrl.searchParams.get("page") ?? "1");
  if (!genre) {
    return NextResponse.json({ error: "genre is required" }, { status: 400 });
  }
  try {
    const data = await getMoviesByGenre(Number(genre), page);
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { getRandomMovie } from "@/lib/tmdb";

export async function GET(request: NextRequest) {
  const genre = request.nextUrl.searchParams.get("genre");
  try {
    const movie = await getRandomMovie(genre ? Number(genre) : undefined);
    return NextResponse.json(movie);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

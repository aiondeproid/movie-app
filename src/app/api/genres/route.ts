import { NextResponse } from "next/server";
import { getGenreList } from "@/lib/tmdb";

export const revalidate = 86400;

export async function GET() {
  try {
    const genres = await getGenreList();
    return NextResponse.json(genres);
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}

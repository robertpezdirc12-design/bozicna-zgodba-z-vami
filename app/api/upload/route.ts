import { NextResponse } from "next/server";
import { uploadPhotos } from "@/lib/blob";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const form = await req.formData();
  const files: File[] = [];
  for (const [key, value] of form.entries()) {
    if (value instanceof File) files.push(value);
  }
  if (files.length === 0) {
    return NextResponse.json({ error: "Ni fotografij." }, { status: 400 });
  }
  if (files.length > 8) {
    return NextResponse.json({ error: "Največ 8 fotografij." }, { status: 400 });
  }
  for (const f of files) {
    if (f.size > 10 * 1024 * 1024) {
      return NextResponse.json({ error: `Datoteka ${f.name} je prevelika (max 10 MB).` }, { status: 400 });
    }
  }
  const result = await uploadPhotos(files);
  return NextResponse.json(result);
}
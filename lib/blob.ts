import { put } from "@vercel/blob";

export type UploadedPhoto = { name: string; url: string };

export async function uploadPhotos(files: File[]): Promise<{ demo: boolean; files: UploadedPhoto[] }> {
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    return { demo: true, files: files.map((f) => ({ name: f.name, url: "" })) };
  }
  const out: UploadedPhoto[] = [];
  for (const f of files) {
    const safe = f.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const path = `orders/${Date.now()}-${Math.random().toString(36).slice(2, 8)}-${safe}`;
    const res = await put(path, f, { access: "public", token });
    out.push({ name: f.name, url: res.url });
  }
  return { demo: false, files: out };
}
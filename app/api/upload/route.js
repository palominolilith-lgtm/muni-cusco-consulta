import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import { verifySession } from "../../../lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_FILE_SIZE = 4 * 1024 * 1024;
const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(request) {
  try {
    const token = request.cookies.get("admin_session")?.value;
    if (!token || !(await verifySession(token))) {
      return NextResponse.json({ ok: false, message: "No autorizado." }, { status: 401 });
    }

    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return NextResponse.json({ ok: false, message: "Falta configurar BLOB_READ_WRITE_TOKEN en Vercel." }, { status: 503 });
    }

    const formData = await request.formData();
    const file = formData.get("foto");
    if (!file || typeof file.arrayBuffer !== "function") {
      return NextResponse.json({ ok: false, message: "Selecciona una fotografía." }, { status: 400 });
    }
    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json({ ok: false, message: "Formato no permitido. Usa JPG, PNG o WEBP." }, { status: 400 });
    }
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json({ ok: false, message: "La fotografía no debe superar los 4 MB." }, { status: 413 });
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const isJpeg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
    const isPng = bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47;
    const isWebp = String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" && String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
    const validSignature = (file.type === "image/jpeg" && isJpeg) || (file.type === "image/png" && isPng) || (file.type === "image/webp" && isWebp);
    if (!validSignature) {
      return NextResponse.json({ ok: false, message: "El archivo no parece ser una imagen válida." }, { status: 400 });
    }

    const extension = file.type === "image/png" ? "png" : file.type === "image/webp" ? "webp" : "jpg";
    const imageBlob = new Blob([bytes], { type: file.type });
    const blob = await put(`registros/${randomUUID()}.${extension}`, imageBlob, {
      access: "public",
      addRandomSuffix: true,
      contentType: file.type,
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });

    return NextResponse.json({ ok: true, url: blob.url }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Error subiendo fotografía:", error);
    return NextResponse.json({ ok: false, message: "No se pudo subir la fotografía." }, { status: 500 });
  }
}

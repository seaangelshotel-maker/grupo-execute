import { getDocRaw } from "@/lib/db-server";

// Entrega a imagem guardada no banco (campo "image", data URL) como arquivo cacheável.
export async function GET(_: Request, { params }: { params: Promise<{ col: string; id: string }> }) {
  const { col, id } = await params;
  if (!["projects", "articles"].includes(col)) return new Response("Not found", { status: 404 });
  const d = await getDocRaw(col, id);
  const m = typeof d?.image === "string" ? d.image.match(/^data:(image\/[\w+.-]+);base64,(.+)$/) : null;
  if (!m) return new Response("Not found", { status: 404 });
  return new Response(Buffer.from(m[2], "base64"), { headers: { "Content-Type": m[1], "Cache-Control": "public, max-age=300, s-maxage=300, stale-while-revalidate=86400" } });
}

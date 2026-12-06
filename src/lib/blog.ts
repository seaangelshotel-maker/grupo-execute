import { getDocRaw, listDocs } from "@/lib/db-server";

export type Post = { id: string; slug: string; title: string; excerpt: string; body: string; category: string; date: string; hasImage: boolean };

const map = (r: Record<string, unknown> & { id: string }): Post => ({
  id: r.id, slug: String(r.slug ?? r.id), title: String(r.title ?? ""), excerpt: String(r.excerpt ?? ""), body: String(r.body ?? ""),
  category: String(r.category ?? ""), date: String(r.date ?? ""), hasImage: Boolean(r.image),
});

export async function getPosts(): Promise<Post[]> {
  const rows = await listDocs("articles", { status: "published" });
  return rows.map(map).sort((a, b) => b.date.localeCompare(a.date));
}

export async function getPost(slug: string): Promise<Post | null> {
  const rows = await listDocs("articles", { status: "published", slug });
  return rows[0] ? map(rows[0]) : null;
}
export { getDocRaw };

export const dataBR = (d: string) => (d ? d.split("-").reverse().join("/") : "");

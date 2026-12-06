import { listDocs } from "@/lib/db-server";
import { casesPadrao } from "@/lib/portfolio-padrao";

export type Case = { id: string; n: string; t: string; d: string; url: string; img: string; order: number };

export async function getCases(): Promise<Case[]> {
  const rows = await listDocs("projects");
  const ativos = rows.filter((r) => r.active !== false);
  if (ativos.length === 0) return casesPadrao.map((c, i) => ({ ...c, id: `padrao-${i}` }));
  return ativos
    .map((r) => ({ id: r.id, n: String(r.n ?? ""), t: String(r.t ?? ""), d: String(r.d ?? ""), url: String(r.url ?? ""), img: r.image ? `/img/projects/${r.id}` : "", order: Number(r.order ?? 99) }))
    .sort((a, b) => a.order - b.order);
}

// Leitura pública do Firestore pelo servidor (REST), com cache de 60 s.
// Só funciona para o que as regras liberam sem login: projects (tudo) e articles (publicados).
const BASE = "https://firestore.googleapis.com/v1/projects/grupo-execute/databases/(default)/documents";
const KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY ?? "AIzaSyCEd6QZRIswHuzIwXyAurqO99Zf7-4lkb8";

import { cacheLife } from "next/cache";

type FV = Record<string, unknown>;
function val(v: FV): unknown {
  if ("stringValue" in v) return v.stringValue;
  if ("integerValue" in v) return Number(v.integerValue);
  if ("doubleValue" in v) return v.doubleValue;
  if ("booleanValue" in v) return v.booleanValue;
  if ("timestampValue" in v) return v.timestampValue;
  if ("nullValue" in v) return null;
  if ("arrayValue" in v) return ((v.arrayValue as { values?: FV[] }).values ?? []).map(val);
  if ("mapValue" in v) return obj((v.mapValue as { fields?: Record<string, FV> }).fields ?? {});
  return null;
}
const obj = (f: Record<string, FV>) => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, val(v)]));

export type Row = Record<string, unknown> & { id: string };

export async function listDocs(collectionId: string, where?: Record<string, string>): Promise<Row[]> {
  "use cache";
  cacheLife({ revalidate: 60, expire: 3600 });
  try {
    const filters = Object.entries(where ?? {}).map(([f, s]) => ({ fieldFilter: { field: { fieldPath: f }, op: "EQUAL", value: { stringValue: s } } }));
    const structuredQuery: Record<string, unknown> = { from: [{ collectionId }] };
    if (filters.length === 1) structuredQuery.where = filters[0];
    if (filters.length > 1) structuredQuery.where = { compositeFilter: { op: "AND", filters } };
    const r = await fetch(`${BASE}:runQuery?key=${KEY}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ structuredQuery }) });
    if (!r.ok) return [];
    const j = (await r.json()) as { document?: { name: string; fields?: Record<string, FV> } }[];
    return j.filter((x) => x.document).map((x) => ({ id: x.document!.name.split("/").pop()!, ...obj(x.document!.fields ?? {}) }));
  } catch { return []; }
}

export async function getDocRaw(col: string, id: string): Promise<Row | null> {
  "use cache";
  cacheLife({ revalidate: 60, expire: 3600 });
  try {
    const r = await fetch(`${BASE}/${col}/${encodeURIComponent(id)}?key=${KEY}`, { });
    if (!r.ok) return null;
    const d = (await r.json()) as { name: string; fields?: Record<string, FV> };
    return { id, ...obj(d.fields ?? {}) };
  } catch { return null; }
}

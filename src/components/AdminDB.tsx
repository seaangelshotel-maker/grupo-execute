"use client";
import { useCallback, useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, getDocs, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { erroAuth } from "@/lib/auth";
import { casesPadrao } from "@/lib/portfolio-padrao";

const inp = "w-full rounded-xl border border-zinc-300 px-4 py-2.5 outline-none focus:border-black";
type Msg = { ok: boolean; t: string } | null;
const Aviso = ({ m }: { m: Msg }) => (m ? <p className={`text-sm font-semibold ${m.ok ? "text-green-700" : "text-red-600"}`}>{m.t}</p> : null);

// Reduz a imagem e devolve data URL abaixo do limite (o Firestore aceita até 1 MB por documento).
async function comprimir(file: Blob, maxW: number, maxBytes = 300_000): Promise<string> {
  const bmp = await createImageBitmap(file);
  let w = Math.min(maxW, bmp.width);
  for (let tent = 0; tent < 6; tent++) {
    const c = document.createElement("canvas");
    c.width = w; c.height = Math.round((bmp.height * w) / bmp.width);
    c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
    for (const q of [0.82, 0.7, 0.58]) {
      const url = c.toDataURL("image/jpeg", q);
      if (url.length * 0.75 <= maxBytes) return url;
    }
    w = Math.round(w * 0.8);
  }
  throw new Error("Imagem grande demais mesmo reduzida. Use uma imagem menor.");
}
const slugify = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type Proj = { id: string; n: string; t: string; d: string; url: string; order: number; active: boolean; image?: string };
const vP = { n: "", t: "", d: "", url: "https://", order: 99, active: true, image: "" };

export function Projetos() {
  const [lista, setLista] = useState<Proj[]>([]);
  const [f, setF] = useState(vP);
  const [editId, setEditId] = useState<string | null>(null);
  const [msg, setMsg] = useState<Msg>(null);
  const carregar = useCallback(async () => {
    const s = await getDocs(collection(db, "projects"));
    setLista(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Proj).sort((a, b) => a.order - b.order));
  }, []);
  useEffect(() => { carregar().catch(() => setMsg({ ok: false, t: "Não foi possível carregar os projetos." })); }, [carregar]);

  async function imagem(file?: File) {
    if (!file) return;
    try { setF({ ...f, image: await comprimir(file, 720) }); setMsg(null); }
    catch (e) { setMsg({ ok: false, t: `Imagem "${file.name}": ${(e as Error).message}` }); }
  }
  async function salvar(e: React.FormEvent) {
    e.preventDefault(); setMsg(null);
    try {
      if (editId) await updateDoc(doc(db, "projects", editId), f);
      else await addDoc(collection(db, "projects"), { ...f, createdAt: serverTimestamp() });
      setMsg({ ok: true, t: "Projeto salvo. Aparece no site em até 1 minuto." }); setF(vP); setEditId(null); await carregar();
    } catch (err) { setMsg({ ok: false, t: `Não salvou: ${erroAuth(err)}` }); }
  }
  async function importar() {
    setMsg(null);
    try {
      for (const c of casesPadrao) {
        const blob = await (await fetch(c.img)).blob();
        await addDoc(collection(db, "projects"), { n: c.n, t: c.t, d: c.d, url: c.url, order: c.order, active: true, image: await comprimir(blob, 720), createdAt: serverTimestamp() });
      }
      setMsg({ ok: true, t: `${casesPadrao.length} projetos importados.` }); await carregar();
    } catch (err) { setMsg({ ok: false, t: `Importação falhou: ${erroAuth(err)}` }); }
  }
  async function excluir(p: Proj) {
    if (!confirm(`Excluir "${p.n}"?`)) return;
    try { await deleteDoc(doc(db, "projects", p.id)); await carregar(); } catch (err) { setMsg({ ok: false, t: erroAuth(err) }); }
  }
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
      <form onSubmit={salvar} className="space-y-3">
        <h2 className="text-2xl font-black">{editId ? "Editar projeto" : "Novo projeto"}</h2>
        <input required value={f.n} onChange={(e) => setF({ ...f, n: e.target.value })} placeholder="Nome" className={inp} />
        <input required value={f.t} onChange={(e) => setF({ ...f, t: e.target.value })} placeholder="Subtítulo (ex.: Hotel boutique em Arraial)" className={inp} />
        <textarea required rows={4} value={f.d} onChange={(e) => setF({ ...f, d: e.target.value })} placeholder="Descrição" className={inp} />
        <input required value={f.url} onChange={(e) => setF({ ...f, url: e.target.value })} placeholder="Link do site" className={inp} />
        <div className="grid grid-cols-2 gap-3">
          <input type="number" value={f.order} onChange={(e) => setF({ ...f, order: Number(e.target.value) })} placeholder="Ordem" className={inp} />
          <select value={String(f.active)} onChange={(e) => setF({ ...f, active: e.target.value === "true" })} className={inp}><option value="true">Visível no site</option><option value="false">Oculto</option></select>
        </div>
        <label className="block text-sm font-semibold">Print do celular (reduzido automaticamente)
          <input type="file" accept="image/*" onChange={(e) => imagem(e.target.files?.[0])} className="mt-1 block w-full text-sm" />
        </label>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {f.image && <img src={f.image} alt="" className="h-40 rounded-xl border" />}
        <Aviso m={msg} />
        <div className="flex gap-3"><button className="rounded-full bg-black px-7 py-3 font-bold text-white hover:bg-zinc-700">{editId ? "Salvar alterações" : "Criar"}</button>{editId && <button type="button" onClick={() => { setF(vP); setEditId(null); }} className="rounded-full border border-black px-6 py-3 font-bold">Cancelar</button>}</div>
      </form>
      <div>
        <div className="flex items-center justify-between"><h2 className="text-2xl font-black">Projetos ({lista.length})</h2>
          {lista.length === 0 && <button onClick={importar} className="rounded-full border border-black px-4 py-2 text-xs font-bold">Importar os 6 atuais</button>}</div>
        <div className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
          {lista.length === 0 && <p className="py-8 text-zinc-500">Nenhum projeto no banco. O site mostra o padrão até você importar ou criar.</p>}
          {lista.map((p) => (
            <div key={p.id} className="flex items-center justify-between gap-3 py-4">
              <div className="min-w-0"><p className="truncate font-bold">{p.order}. {p.n}</p><p className="truncate text-xs text-zinc-500">{p.url} · {p.active ? "visível" : "oculto"}</p></div>
              <div className="flex shrink-0 gap-2 text-xs font-bold">
                <button onClick={() => { const { id, ...r } = p; void id; setF({ ...vP, ...r, image: r.image ?? "" }); setEditId(p.id); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="rounded-full border border-zinc-300 px-3 py-1.5">Editar</button>
                <button onClick={() => excluir(p)} className="rounded-full border border-red-300 px-3 py-1.5 text-red-600">Excluir</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

type Art = { id: string; title: string; slug: string; category: string; date: string; excerpt: string; body: string; status: "draft" | "published"; image?: string };
const hoje = () => new Date().toISOString().slice(0, 10);
const vA = { title: "", slug: "", category: "", date: hoje(), excerpt: "", body: "", status: "draft" as "draft" | "published", image: "" };

export function Blog() {
  const [lista, setLista] = useState<Art[]>([]);
  const [f, setF] = useState(vA);
  const [editId, setEditId] = useState<string | null>(null);
  const [msg, setMsg] = useState<Msg>(null);
  const carregar = useCallback(async () => {
    const s = await getDocs(collection(db, "articles"));
    setLista(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Art).sort((a, b) => (b.date ?? "").localeCompare(a.date ?? "")));
  }, []);
  useEffect(() => { carregar().catch(() => setMsg({ ok: false, t: "Não foi possível carregar os artigos." })); }, [carregar]);

  async function imagem(file?: File) {
    if (!file) return;
    try { setF({ ...f, image: await comprimir(file, 1200, 400_000) }); setMsg(null); }
    catch (e) { setMsg({ ok: false, t: `Imagem "${file.name}": ${(e as Error).message}` }); }
  }
  async function salvar(e: React.FormEvent) {
    e.preventDefault(); setMsg(null);
    const dados = { ...f, slug: f.slug || slugify(f.title) };
    try {
      if (editId) await updateDoc(doc(db, "articles", editId), dados);
      else await setDoc(doc(collection(db, "articles")), { ...dados, createdAt: serverTimestamp() });
      setMsg({ ok: true, t: dados.status === "published" ? "Artigo publicado. Aparece no site em até 1 minuto." : "Rascunho salvo." });
      setF({ ...vA, date: hoje() }); setEditId(null); await carregar();
    } catch (err) { setMsg({ ok: false, t: `Não salvou: ${erroAuth(err)}` }); }
  }
  async function excluir(a: Art) {
    if (!confirm(`Excluir "${a.title}"?`)) return;
    try { await deleteDoc(doc(db, "articles", a.id)); await carregar(); } catch (err) { setMsg({ ok: false, t: erroAuth(err) }); }
  }
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
      <form onSubmit={salvar} className="space-y-3">
        <h2 className="text-2xl font-black">{editId ? "Editar artigo" : "Novo artigo"}</h2>
        <input required value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Título (H1)" className={inp} />
        <input value={f.slug} onChange={(e) => setF({ ...f, slug: slugify(e.target.value) })} placeholder={`Endereço (vazio = ${slugify(f.title) || "automático"})`} className={inp} />
        <div className="grid grid-cols-3 gap-3">
          <input value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })} placeholder="Categoria" className={inp} />
          <input type="date" value={f.date} onChange={(e) => setF({ ...f, date: e.target.value })} className={inp} />
          <select value={f.status} onChange={(e) => setF({ ...f, status: e.target.value as "draft" | "published" })} className={inp}><option value="draft">Rascunho</option><option value="published">Publicado</option></select>
        </div>
        <textarea required rows={2} value={f.excerpt} onChange={(e) => setF({ ...f, excerpt: e.target.value })} placeholder="Resumo (vira a descrição no Google)" className={inp} />
        <textarea required rows={14} value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} placeholder={"Texto. Separe parágrafos com linha em branco.\n## Título de seção (H2)\n### Item (H3)"} className={inp} />
        <label className="block text-sm font-semibold">Imagem de capa (reduzida automaticamente)
          <input type="file" accept="image/*" onChange={(e) => imagem(e.target.files?.[0])} className="mt-1 block w-full text-sm" />
        </label>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {f.image && <img src={f.image} alt="" className="h-32 rounded-xl border" />}
        <Aviso m={msg} />
        <div className="flex gap-3"><button className="rounded-full bg-black px-7 py-3 font-bold text-white hover:bg-zinc-700">{editId ? "Salvar alterações" : "Criar"}</button>{editId && <button type="button" onClick={() => { setF({ ...vA, date: hoje() }); setEditId(null); }} className="rounded-full border border-black px-6 py-3 font-bold">Cancelar</button>}</div>
      </form>
      <div>
        <h2 className="text-2xl font-black">Artigos ({lista.length})</h2>
        <div className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
          {lista.length === 0 && <p className="py-8 text-zinc-500">Nenhum artigo ainda.</p>}
          {lista.map((a) => (
            <div key={a.id} className="flex items-center justify-between gap-3 py-4">
              <div className="min-w-0"><p className="truncate font-bold">{a.title}</p><p className="text-xs text-zinc-500">{a.date} · /blog/{a.slug} · <b>{a.status === "published" ? "publicado" : "rascunho"}</b></p></div>
              <div className="flex shrink-0 gap-2 text-xs font-bold">
                <button onClick={() => { const { id, ...r } = a; void id; setF({ ...vA, ...r, image: r.image ?? "" }); setEditId(a.id); window.scrollTo({ top: 0, behavior: "smooth" }); }} className="rounded-full border border-zinc-300 px-3 py-1.5">Editar</button>
                <button onClick={() => excluir(a)} className="rounded-full border border-red-300 px-3 py-1.5 text-red-600">Excluir</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

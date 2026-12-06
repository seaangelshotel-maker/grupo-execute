"use client";
import { useCallback, useEffect, useState } from "react";
import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, orderBy, query, serverTimestamp, setDoc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { erroAuth, type Profile, type Role } from "@/lib/auth";
import { categorias, type Conteudo } from "@/lib/content";
import ClubShell from "@/components/ClubShell";
import { Blog, Projetos } from "@/components/AdminDB";

type Membro = Profile & { id: string };
const vazio = { title: "", summary: "", category: categorias[0], type: "artigo", access: "gratuito", status: "rascunho", body: "", videoUrl: "" };
const papeis: Role[] = ["member", "premium", "aluno", "empresa", "admin"];

function Conteudos() {
  const [lista, setLista] = useState<Conteudo[]>([]);
  const [f, setF] = useState<typeof vazio>(vazio);
  const [editId, setEditId] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const carregar = useCallback(async () => {
    const s = await getDocs(collection(db, "contents"));
    setLista(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Conteudo));
  }, []);
  useEffect(() => { carregar().catch(() => setMsg({ ok: false, t: "Não foi possível carregar os conteúdos." })); }, [carregar]);

  async function salvar(e: React.FormEvent) {
    e.preventDefault(); setMsg(null);
    const { body, videoUrl, ...meta } = f;
    try {
      let id = editId;
      if (id) await updateDoc(doc(db, "contents", id), meta);
      else { const r = await addDoc(collection(db, "contents"), { ...meta, createdAt: serverTimestamp() }); id = r.id; }
      await setDoc(doc(db, "contentBodies", id!), { body, videoUrl });
      setMsg({ ok: true, t: editId ? "Conteúdo atualizado." : "Conteúdo criado." });
      setF(vazio); setEditId(null); await carregar();
    } catch (err) { setMsg({ ok: false, t: `Não salvou: ${erroAuth(err)}` }); }
  }
  async function editar(c: Conteudo) {
    const b = await getDoc(doc(db, "contentBodies", c.id));
    setF({ title: c.title, summary: c.summary, category: c.category, type: c.type, access: c.access, status: c.status, body: b.data()?.body ?? "", videoUrl: b.data()?.videoUrl ?? "" });
    setEditId(c.id); window.scrollTo({ top: 0, behavior: "smooth" });
  }
  async function alternar(c: Conteudo) {
    try { await updateDoc(doc(db, "contents", c.id), { status: c.status === "publicado" ? "rascunho" : "publicado" }); await carregar(); }
    catch (err) { setMsg({ ok: false, t: erroAuth(err) }); }
  }
  async function excluir(c: Conteudo) {
    if (!confirm(`Excluir "${c.title}"? Não dá para desfazer.`)) return;
    try { await deleteDoc(doc(db, "contents", c.id)); await deleteDoc(doc(db, "contentBodies", c.id)); await carregar(); setMsg({ ok: true, t: "Conteúdo excluído." }); }
    catch (err) { setMsg({ ok: false, t: erroAuth(err) }); }
  }
  const i = "w-full rounded-xl border border-zinc-300 px-4 py-2.5 outline-none focus:border-black";
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr]">
      <form onSubmit={salvar} className="space-y-3">
        <h2 className="text-2xl font-black">{editId ? "Editar conteúdo" : "Novo conteúdo"}</h2>
        <input required value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} placeholder="Título" className={i} />
        <input required value={f.summary} onChange={(e) => setF({ ...f, summary: e.target.value })} placeholder="Resumo curto" className={i} />
        <div className="grid grid-cols-2 gap-3">
          <select value={f.category} onChange={(e) => setF({ ...f, category: e.target.value })} className={i}>{categorias.map((c) => <option key={c}>{c}</option>)}</select>
          <select value={f.type} onChange={(e) => setF({ ...f, type: e.target.value })} className={i}><option value="artigo">Artigo</option><option value="video">Vídeo</option></select>
          <select value={f.access} onChange={(e) => setF({ ...f, access: e.target.value })} className={i}><option value="gratuito">Gratuito</option><option value="premium">Premium</option></select>
          <select value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })} className={i}><option value="rascunho">Rascunho</option><option value="publicado">Publicado</option></select>
        </div>
        <input value={f.videoUrl} onChange={(e) => setF({ ...f, videoUrl: e.target.value })} placeholder="Link do YouTube (não listado), se for vídeo" className={i} />
        <textarea rows={10} value={f.body} onChange={(e) => setF({ ...f, body: e.target.value })} placeholder="Texto do conteúdo" className={i} />
        {msg && <p className={`text-sm font-semibold ${msg.ok ? "text-green-700" : "text-red-600"}`}>{msg.t}</p>}
        <div className="flex gap-3"><button className="rounded-full bg-black px-7 py-3 font-bold text-white hover:bg-zinc-700">{editId ? "Salvar alterações" : "Criar"}</button>{editId && <button type="button" onClick={() => { setF(vazio); setEditId(null); }} className="rounded-full border border-black px-6 py-3 font-bold">Cancelar</button>}</div>
      </form>
      <div>
        <h2 className="text-2xl font-black">Conteúdos ({lista.length})</h2>
        <div className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
          {lista.length === 0 && <p className="py-8 text-zinc-500">Nenhum conteúdo ainda.</p>}
          {lista.map((c) => (
            <div key={c.id} className="flex items-center justify-between gap-3 py-4">
              <div className="min-w-0"><p className="truncate font-bold">{c.title}</p><p className="text-xs text-zinc-500">{c.category} · {c.type} · {c.access} · <b>{c.status}</b></p></div>
              <div className="flex shrink-0 gap-2 text-xs font-bold">
                <button onClick={() => alternar(c)} className="rounded-full border border-black px-3 py-1.5">{c.status === "publicado" ? "Despublicar" : "Publicar"}</button>
                <button onClick={() => editar(c)} className="rounded-full border border-zinc-300 px-3 py-1.5">Editar</button>
                <button onClick={() => excluir(c)} className="rounded-full border border-red-300 px-3 py-1.5 text-red-600">Excluir</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Membros() {
  const [m, setM] = useState<Membro[] | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  const carregar = useCallback(async () => {
    const s = await getDocs(query(collection(db, "users"), orderBy("name")));
    setM(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Membro));
  }, []);
  useEffect(() => { carregar().catch(() => { setM([]); setMsg({ ok: false, t: "Não foi possível carregar os membros." }); }); }, [carregar]);
  async function papel(id: string, role: Role) {
    try { await updateDoc(doc(db, "users", id), { role }); setMsg({ ok: true, t: "Permissão atualizada." }); await carregar(); }
    catch (err) { setMsg({ ok: false, t: erroAuth(err) }); }
  }
  return (
    <div>
      <h2 className="text-2xl font-black">Membros ({m?.length ?? 0})</h2>
      {msg && <p className={`mt-2 text-sm font-semibold ${msg.ok ? "text-green-700" : "text-red-600"}`}>{msg.t}</p>}
      <div className="mt-4 divide-y divide-zinc-200 border-y border-zinc-200">
        {m === null && <p className="py-8 text-zinc-500">Carregando…</p>}
        {m?.map((u) => (
          <div key={u.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div><p className="font-bold">{u.name}</p><p className="text-sm text-zinc-500">{u.email}{u.company ? ` · ${u.company}` : ""}</p></div>
            <select value={u.role} onChange={(e) => papel(u.id, e.target.value as Role)} className="rounded-xl border border-zinc-300 px-3 py-2 text-sm font-semibold">{papeis.map((r) => <option key={r}>{r}</option>)}</select>
          </div>
        ))}
      </div>
    </div>
  );
}

function Painel() {
  const [aba, setAba] = useState<"c" | "m" | "p" | "b">("c");
  return (
    <>
      <h1 className="text-4xl font-black tracking-tight">Painel administrativo</h1>
      <div className="mb-10 mt-6 flex gap-2">
        {([["c", "Conteúdos"], ["p", "Projetos"], ["b", "Blog"], ["m", "Membros"]] as const).map(([k, l]) => (
          <button key={k} onClick={() => setAba(k)} className={`rounded-full border px-5 py-2 text-sm font-bold ${aba === k ? "border-black bg-black text-white" : "border-zinc-300"}`}>{l}</button>
        ))}
      </div>
      {aba === "c" ? <Conteudos /> : aba === "p" ? <Projetos /> : aba === "b" ? <Blog /> : <Membros />}
    </>
  );
}
export default function Admin() { return <ClubShell admin><Painel /></ClubShell>; }

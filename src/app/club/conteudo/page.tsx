"use client";
import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/auth";
import { podeVer, youtubeId, type Conteudo } from "@/lib/content";
import ClubShell from "@/components/ClubShell";

function Ver() {
  const id = useSearchParams().get("id");
  const { profile } = useAuth();
  const [meta, setMeta] = useState<Conteudo | null>(null);
  const [corpo, setCorpo] = useState<{ body?: string; videoUrl?: string } | null>(null);
  const [estado, setEstado] = useState<"carregando" | "ok" | "bloqueado" | "naoexiste">("carregando");

  useEffect(() => {
    if (!id) { setEstado("naoexiste"); return; }
    (async () => {
      try {
        const m = await getDoc(doc(db, "contents", id));
        if (!m.exists()) return setEstado("naoexiste");
        const c = { id, ...m.data() } as Conteudo; setMeta(c);
        if (!podeVer(c.access, profile?.role)) return setEstado("bloqueado");
        const b = await getDoc(doc(db, "contentBodies", id));
        setCorpo(b.exists() ? b.data() : {}); setEstado("ok");
      } catch { setEstado("bloqueado"); }
    })();
  }, [id, profile?.role]);

  if (estado === "carregando") return <p className="text-zinc-500">Carregando…</p>;
  if (estado === "naoexiste") return <p>Conteúdo não encontrado. <Link href="/club" className="underline">Voltar</Link></p>;
  const yt = corpo?.videoUrl ? youtubeId(corpo.videoUrl) : null;
  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/club" className="text-sm font-semibold underline">← Voltar</Link>
      {meta && <><p className="mt-6 text-xs font-bold uppercase tracking-widest text-zinc-400">{meta.category} · {meta.access === "premium" ? "Premium" : "Gratuito"}</p>
      <h1 className="mt-2 text-4xl font-black leading-tight tracking-tight">{meta.title}</h1>
      <p className="mt-3 text-lg text-zinc-600">{meta.summary}</p></>}
      {estado === "bloqueado" ? (
        <div className="mt-10 rounded-2xl border border-black p-8 text-center"><h2 className="text-2xl font-black">Conteúdo Premium 🔒</h2><p className="mt-2 text-zinc-600">Disponível para membros premium. Fale com a equipe para liberar seu acesso.</p></div>
      ) : (
        <>
          {yt && <div className="mt-8 aspect-video overflow-hidden rounded-2xl bg-black"><iframe className="h-full w-full" src={`https://www.youtube-nocookie.com/embed/${yt}`} title={meta?.title} allow="accelerometer; encrypted-media; picture-in-picture" allowFullScreen /></div>}
          {corpo?.body && <div className="mt-8 whitespace-pre-wrap text-lg leading-relaxed text-zinc-800">{corpo.body}</div>}
        </>
      )}
    </article>
  );
}
export default function Conteudo() { return <ClubShell><Suspense fallback={null}><Ver /></Suspense></ClubShell>; }

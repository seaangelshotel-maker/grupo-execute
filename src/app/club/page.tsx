"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/auth";
import { categorias, podeVer, type Conteudo } from "@/lib/content";
import ClubShell from "@/components/ClubShell";
import Ph from "@/components/Ph";

function Apresentacao() {
  return (
    <div className="grain bg-black text-white">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-white/45">Comunidade para quem executa</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-black leading-[1.02] tracking-tight md:text-7xl">Execute Club</h1>
        <p className="mt-6 max-w-xl text-lg text-white/65">Conteúdo de empreendedorismo, marketing, tecnologia e gestão. Networking e oportunidades reais com empresários e profissionais.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/club/cadastro" className="rounded-full bg-white px-8 py-3.5 font-bold text-black hover:bg-zinc-300">Criar conta grátis</Link>
          <Link href="/club/entrar" className="rounded-full border border-white/40 px-8 py-3.5 font-bold hover:bg-white hover:text-black">Entrar</Link>
        </div>
      </div>
    </div>
  );
}

function Painel() {
  const { profile } = useAuth();
  const [itens, setItens] = useState<Conteudo[] | null>(null);
  const [cat, setCat] = useState("Todos");
  useEffect(() => {
    getDocs(query(collection(db, "contents"), where("status", "==", "publicado")))
      .then((s) => setItens(s.docs.map((d) => ({ id: d.id, ...d.data() }) as Conteudo)))
      .catch(() => setItens([]));
  }, []);
  const lista = (itens ?? []).filter((c) => cat === "Todos" || c.category === cat);
  return (
    <>
      <h1 className="text-4xl font-black tracking-tight">Olá, {profile?.name?.split(" ")[0] ?? "membro"}.</h1>
      <p className="mt-2 text-zinc-600">Seu espaço no Execute Club.</p>
      <div className="mt-8 flex flex-wrap gap-2">
        {["Todos", ...categorias].map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${cat === c ? "border-black bg-black text-white" : "border-zinc-300 hover:border-black"}`}>{c}</button>
        ))}
      </div>
      {itens === null ? <p className="mt-10 text-zinc-500">Carregando conteúdos…</p> : lista.length === 0 ? (
        <p className="mt-10 rounded-2xl border border-dashed border-zinc-300 p-10 text-center text-zinc-500">Ainda não há conteúdos publicados aqui. Em breve.</p>
      ) : (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {lista.map((c) => {
            const livre = podeVer(c.access, profile?.role);
            return (
              <Link key={c.id} href={`/club/conteudo?id=${c.id}`} className="group block">
                <Ph label={c.type === "video" ? "Vídeo" : "Artigo"} />
                <p className="mt-4 text-xs font-bold uppercase tracking-widest text-zinc-400">{c.category} · {c.access === "premium" ? (livre ? "Premium" : "Premium 🔒") : "Gratuito"}</p>
                <h3 className="mt-1 text-xl font-black leading-snug group-hover:underline">{c.title}</h3>
                <p className="mt-1 text-sm text-zinc-600">{c.summary}</p>
              </Link>
            );
          })}
        </div>
      )}
    </>
  );
}

export default function ClubHome() {
  const { user, loading } = useAuth();
  if (loading) return <div className="grid min-h-[50vh] place-items-center text-sm text-zinc-500">Carregando…</div>;
  if (!user) return <Apresentacao />;
  return <ClubShell><Painel /></ClubShell>;
}

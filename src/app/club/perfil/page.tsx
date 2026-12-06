"use client";
import { useEffect, useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { erroAuth, useAuth } from "@/lib/auth";
import ClubShell from "@/components/ClubShell";

const campos: [string, string, string][] = [
  ["name", "Nome", "Seu nome"], ["company", "Empresa", "Onde você trabalha ou empreende"], ["jobTitle", "Cargo ou área", "Ex.: Dono, Marketing, Desenvolvedor"],
  ["city", "Cidade", "Ex.: Cabo Frio, RJ"], ["interests", "Interesses", "Ex.: vendas, IA, turismo"],
];

function Form() {
  const { user, profile, refreshProfile } = useAuth();
  const [v, setV] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null);
  useEffect(() => { if (profile) setV({ name: profile.name ?? "", company: profile.company ?? "", jobTitle: profile.jobTitle ?? "", city: profile.city ?? "", interests: profile.interests ?? "", bio: profile.bio ?? "" }); }, [profile]);
  async function salvar(e: React.FormEvent) {
    e.preventDefault(); setMsg(null);
    try { await updateDoc(doc(db, "users", user!.uid), v); await refreshProfile(); setMsg({ ok: true, t: "Perfil salvo." }); }
    catch (err) { setMsg({ ok: false, t: erroAuth(err) }); }
  }
  const c = "w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:border-black";
  return (
    <form onSubmit={salvar} className="max-w-xl space-y-4">
      <h1 className="text-4xl font-black tracking-tight">Seu perfil</h1>
      <p className="text-zinc-600">{profile?.email}</p>
      {campos.map(([k, l, p]) => (<label key={k} className="block text-sm font-bold">{l}<input value={v[k] ?? ""} onChange={(e) => setV({ ...v, [k]: e.target.value })} placeholder={p} className={`${c} mt-1 font-normal`} /></label>))}
      <label className="block text-sm font-bold">Sobre você<textarea rows={4} value={v.bio ?? ""} onChange={(e) => setV({ ...v, bio: e.target.value })} className={`${c} mt-1 font-normal`} /></label>
      {msg && <p className={`text-sm font-semibold ${msg.ok ? "text-green-700" : "text-red-600"}`}>{msg.t}</p>}
      <button className="rounded-full bg-black px-8 py-3 font-bold text-white hover:bg-zinc-700">Salvar</button>
    </form>
  );
}
export default function Perfil() { return <ClubShell><Form /></ClubShell>; }

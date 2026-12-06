"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { erroAuth, useAuth } from "@/lib/auth";

export default function AuthForm({ modo }: { modo: "entrar" | "cadastro" }) {
  const { signIn, signUp, resetPassword } = useAuth();
  const router = useRouter();
  const [nome, setNome] = useState(""); const [email, setEmail] = useState(""); const [senha, setSenha] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; t: string } | null>(null); const [busy, setBusy] = useState(false);
  const cad = modo === "cadastro";

  async function enviar(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg(null);
    try { if (cad) await signUp(nome.trim(), email.trim(), senha); else await signIn(email.trim(), senha); router.replace("/club"); }
    catch (err) { setMsg({ ok: false, t: erroAuth(err) }); } finally { setBusy(false); }
  }
  async function recuperar() {
    if (!email) return setMsg({ ok: false, t: "Digite seu e-mail acima e clique de novo." });
    try { await resetPassword(email.trim()); setMsg({ ok: true, t: "Enviamos um link de recuperação para o seu e-mail." }); }
    catch (err) { setMsg({ ok: false, t: erroAuth(err) }); }
  }
  const campo = "w-full rounded-xl border border-zinc-300 px-4 py-3 outline-none focus:border-black";
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-4xl font-black tracking-tight">{cad ? "Criar conta no Club" : "Entrar no Club"}</h1>
      <p className="mt-2 text-zinc-600">{cad ? "Acesso gratuito a conteúdos de empreendedorismo e à comunidade." : "Bem-vindo de volta."}</p>
      <form onSubmit={enviar} className="mt-8 space-y-4">
        {cad && <input required value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" className={campo} />}
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="E-mail" className={campo} />
        <input required type="password" minLength={6} value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="Senha (mín. 6 caracteres)" className={campo} />
        {msg && <p className={`text-sm font-semibold ${msg.ok ? "text-green-700" : "text-red-600"}`}>{msg.t}</p>}
        <button disabled={busy} className="w-full rounded-full bg-black py-3.5 font-bold text-white transition hover:bg-zinc-700 disabled:opacity-50">{busy ? "Aguarde…" : cad ? "Criar conta" : "Entrar"}</button>
      </form>
      <div className="mt-6 flex justify-between text-sm">
        {cad ? <Link href="/club/entrar" className="underline">Já tenho conta</Link> : <Link href="/club/cadastro" className="underline">Criar conta</Link>}
        {!cad && <button onClick={recuperar} className="underline">Esqueci a senha</button>}
      </div>
    </div>
  );
}

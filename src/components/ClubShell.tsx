"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/lib/auth";
import Logo from "./Logo";

export default function ClubShell({ children, admin = false }: { children: ReactNode; admin?: boolean }) {
  const { user, profile, loading, signOut } = useAuth();
  const router = useRouter();
  useEffect(() => { if (!loading && !user) router.replace("/club/entrar"); }, [loading, user, router]);

  if (loading || !user) return <div className="grid min-h-[60vh] place-items-center text-sm text-zinc-500">Carregando…</div>;
  if (admin && profile?.role !== "admin")
    return <div className="grid min-h-[60vh] place-items-center px-6 text-center"><div><h1 className="text-2xl font-black">Acesso restrito</h1><p className="mt-2 text-zinc-600">Esta área é só para administradores.</p><Link href="/club" className="mt-6 inline-block rounded-full bg-black px-6 py-3 font-bold text-white">Voltar ao Club</Link></div></div>;

  return (
    <div className="bg-white">
      <div className="border-b border-zinc-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-6">
          <nav className="flex items-center gap-5 text-sm font-semibold">
            <Link href="/club">Início</Link>
            <Link href="/club/perfil">Perfil</Link>
            {profile?.role === "admin" && <Link href="/admin" className="rounded-full bg-black px-3 py-1 text-xs font-bold text-white">Admin</Link>}
          </nav>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-zinc-500 sm:block">{profile?.name ?? user.email}</span>
            <button onClick={async () => { await signOut(); router.replace("/club"); }} className="rounded-full border border-black px-4 py-1.5 font-semibold hover:bg-black hover:text-white">Sair</button>
          </div>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">{children}</div>
    </div>
  );
}

export function ClubLogoBar() {
  return <div className="bg-black px-4 py-4"><div className="mx-auto max-w-6xl"><Link href="/club"><Logo club /></Link></div></div>;
}

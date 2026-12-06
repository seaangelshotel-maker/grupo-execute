"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  createUserWithEmailAndPassword, onAuthStateChanged, sendPasswordResetEmail,
  signInWithEmailAndPassword, signOut as fbSignOut, type User,
} from "firebase/auth";
import { doc, getDoc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

export type Role = "member" | "premium" | "aluno" | "empresa" | "admin";
export type Profile = {
  name: string; email: string; role: Role;
  company?: string; jobTitle?: string; city?: string; interests?: string; bio?: string;
};

type Ctx = {
  user: User | null; profile: Profile | null; loading: boolean;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  refreshProfile: () => Promise<void>;
};
const AuthCtx = createContext<Ctx>(null as never);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  async function load(u: User | null) {
    if (!u) { setProfile(null); return; }
    const snap = await getDoc(doc(db, "users", u.uid));
    setProfile(snap.exists() ? (snap.data() as Profile) : null);
  }
  useEffect(() => onAuthStateChanged(auth, async (u) => { setUser(u); await load(u); setLoading(false); }), []);

  const value: Ctx = {
    user, profile, loading,
    async signUp(name, email, password) {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, "users", cred.user.uid), { name, email, role: "member", createdAt: serverTimestamp() });
      await load(cred.user);
    },
    async signIn(email, password) { await signInWithEmailAndPassword(auth, email, password); },
    async signOut() { await fbSignOut(auth); },
    async resetPassword(email) { await sendPasswordResetEmail(auth, email); },
    async refreshProfile() { await load(auth.currentUser); },
  };
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function erroAuth(e: unknown): string {
  const c = (e as { code?: string })?.code ?? "";
  if (c.includes("email-already-in-use")) return "Este e-mail já tem cadastro. Entre ou recupere a senha.";
  if (c.includes("weak-password")) return "Senha fraca: use pelo menos 6 caracteres.";
  if (c.includes("invalid-email")) return "E-mail inválido.";
  if (c.includes("invalid-credential") || c.includes("wrong-password") || c.includes("user-not-found")) return "E-mail ou senha incorretos.";
  if (c.includes("too-many-requests")) return "Muitas tentativas. Aguarde um pouco e tente de novo.";
  if (c.includes("permission-denied")) return "Sem permissão para essa ação.";
  return "Não deu certo. Tente de novo.";
}

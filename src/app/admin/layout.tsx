import { AuthProvider } from "@/lib/auth";

export const metadata = { title: "Painel — Grupo Execute", robots: { index: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}

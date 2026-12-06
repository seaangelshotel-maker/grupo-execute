import { AuthProvider } from "@/lib/auth";

export const metadata = { title: "Execute Club — Grupo Execute" };

export default function ClubLayout({ children }: { children: React.ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>;
}

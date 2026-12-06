export type Conteudo = {
  id: string; title: string; summary: string; category: string;
  type: "artigo" | "video"; access: "gratuito" | "premium"; status: "rascunho" | "publicado";
};
export const categorias = ["Empreendedorismo", "Marketing e vendas", "Inteligência artificial", "Gestão", "Tecnologia e automação", "Inovação"];

export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : null;
}
export const podeVer = (access: string, role?: string) => access === "gratuito" || ["premium", "aluno", "admin"].includes(role ?? "");

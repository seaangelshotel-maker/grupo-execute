# Grupo Execute — Arquitetura

- Front: Next.js (App Router, TypeScript, Tailwind) na Vercel.
- Dados e login: Firebase `grupo-execute` (plano Spark, grátis). Firestore em southamerica-east1.
- Vídeo das aulas: YouTube "não listado", incorporado na área logada.
- Pagamento: confirmação manual no admin (sem custo fixo); gateway só se Yuri decidir.
- Papéis: visitante, membro, premium, aluno, empresa, admin (campo `role` em `users/{uid}`).
- Regras de segurança: `firestore.rules` (publicar pelo console).

Fases: 1 Fundação · 2 Institucional + admin · 3 Usuários · 4 Comunidade · 5 Conteúdo e loja · 6 Monetização · 7 Finalização.

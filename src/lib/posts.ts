export type Post = { slug: string; title: string; excerpt: string; date: string; category: string };

// Os artigos entram aqui. Cada item vira um card no /blog e uma entrada no sitemap.
export const posts: Post[] = [];

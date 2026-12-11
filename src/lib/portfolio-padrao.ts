export type CasePadrao = { n: string; t: string; d: string; url: string; img: string; order: number };

// Padrão usado enquanto o banco está vazio (e para o botão "Importar padrão" do admin).
export const casesPadrao: CasePadrao[] = [
  { n: "Lagos GO", t: "Plataforma da Região dos Lagos", d: "Guia, eventos, cupons, feed e passeios da Região dos Lagos num só lugar. Integra turistas, moradores e empresas locais. É o nosso grande case de tecnologia e comercial.", url: "https://lagosgo.com.br", img: "/projetos/lagosgo.jpg", order: 1 },
  { n: "Guida Trips", t: "Roteiro inteligente de viagem", d: "Monta a viagem inteira em minutos, com experiências, horários, hospedagens e restaurantes no ritmo de cada viajante.", url: "https://guidatrips.com", img: "/projetos/guida.jpg", order: 2 },
  { n: "Agência 41 Graus", t: "Passeios e mergulho em Arraial", d: "Site de reservas de passeios e mergulho de batismo, com busca por experiência e cidade e atendimento direto por WhatsApp.", url: "https://agencia41graus.online", img: "/projetos/41graus.jpg", order: 3 },
  { n: "Arraial Show", t: "Reservas de passeios", d: "Passeios de barco, buggy, quadriciclo e mergulho em Arraial do Cabo, com reserva por data e atendimento por WhatsApp.", url: "https://arraialshow.com.br", img: "/projetos/arraialshow.jpg", order: 4 },
  { n: "Hotel Sea Angels", t: "Hotel boutique em Arraial do Cabo", d: "Site institucional e de reservas do hotel, a 30 passos da principal praia de Arraial do Cabo.", url: "https://hotelseaangels.com.br", img: "/projetos/seaangels.jpg", order: 5 },
  { n: "K21 Festas", t: "Salão de festas em Sepetiba, RJ", d: "Site do salão para até 100 pessoas, com piscina com cascata e estrutura completa, e reserva direta por WhatsApp.", url: "https://k21festas.com.br", img: "/projetos/k21.jpg", order: 6 },
  { n: "Mundo Mulher", t: "Loja virtual em Sepetiba, RJ", d: "Loja online de maquiagem, perfumes árabes, body splash, acessórios e kits presenteáveis, com compra online e retirada na loja.", url: "https://mundo-mulher-sepetiba.vercel.app", img: "/projetos/mundomulher.jpg", order: 7 },
];


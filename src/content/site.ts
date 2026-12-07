export const site = {
  name: "FocoTech",
  description: "Desenvolvemos software para simplificar rotinas financeiras.",
};

export const approach = [
  { title: "Entendemos a rotina", description: "Conversamos com quem faz o trabalho para descobrir onde surgem as dúvidas e o retrabalho." },
  { title: "Apresentamos a solução", description: "Mostramos como o software pode funcionar no dia a dia, com exemplos próximos da sua realidade." },
  { title: "Ajustamos com o uso", description: "Ouvimos quem testou e usamos esse retorno para decidir o que melhorar." },
];

type TeamPhoto = { src: string; alt: string; caption: string };

export const teamPhotos: TeamPhoto[] = [
  // { src: "/images/equipe.webp", alt: "Descrição da foto", caption: "Nomes e funções" },
];

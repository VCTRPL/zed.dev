export const links = {
  whatsapp: "https://wa.me/5531997777135",
  linkedin: "https://www.linkedin.com/in/victor-reis-paula",
  github: "https://github.com/VCTRPL",
  instagram: "https://www.instagram.com/victor3rp/",
  email: "victorreis200813@gmail.com",
};

export const projects = [
  {
    name: "XCAR Veículos",
    tag: "Next.js 15 · 3D",
    line: "Site da loja em Betim com a logo em 3D, estoque com fotos e WhatsApp.",
    img: "/work/xcar.webp",
    files: [
      ["Início", "Home", "/work/xcar.webp"],
      ["Estoque", "Grade", "/work/xcar-2.webp"],
      ["Veículos", "Fichas", "/work/xcar-3.webp"],
    ],
    alt: "Página inicial da XCAR Veículos com a logo vermelha em 3D",
    mark: "Xcar",
    status: "No ar",
    live: true,
    cover: {
      art: "/work/covers/xcar.webp",
      artStyle: { width: 140, left: 178, top: 4 },
      base: "#0c0a0d", glow: "rgba(120, 10, 28, .75)", accent: "rgba(200, 206, 218, .5)" },
    href: "https://xcar-theta.vercel.app",
  },
  {
    name: "zed.dev",
    tag: "React · WebGL",
    line: "Este site: a cortina de luz em WebGL, as pastas de vidro e o rodapé que reage ao mouse.",
    img: "/work/zed-home.webp",
    files: [
      ["Início", "WebGL", "/work/zed-home.webp"],
      ["Projetos", "Pastas", "/work/zed-projetos.webp"],
      ["Rodapé", "Halftone", "/work/zed-rodape.webp"],
    ],
    alt: "Página inicial do zed.dev com a cortina de luz azul e laranja",
    mark: "zed",
    status: "No ar",
    live: true,
    cover: {
      art: "/work/covers/zed.webp",
      artStyle: { width: 150, left: 176, top: -4 },
      base: "#060a1c",
      glow: "rgba(47, 107, 255, .85)",
      accent: "rgba(255, 164, 99, .45)",
    },
    href: "https://zed-dev.vercel.app",
  },
  {
    name: "Portfólio 3D",
    tag: "Three.js · React",
    line: "Um escritório retrô: ligue o computador e o currículo abre na tela CRT.",
    img: "/work/portfolio3d.webp",
    files: [
      ["Escritório", "Cena 3D", "/work/portfolio3d.webp"],
      ["À noite", "Luz", "/work/portfolio3d-2.webp"],
      ["Currículo", "CRT", "/work/curriculo.webp"],
    ],
    alt: "Escritório 3D à noite com um computador dos anos 80 sobre a mesa",
    mark: "3D",
    status: "Conceito",
    live: false,
    concept: true,
    cover: {
      art: "/work/covers/portfolio.webp",
      artStyle: { width: 116, left: 168, top: 2, mixBlendMode: "normal" },
      base: "#14081c", glow: "rgba(255, 122, 61, .8)", accent: "rgba(176, 75, 214, .45)" },
    href: "https://vctrpl.vercel.app",
  },
];

// [label, icon file in /public/icons, needs inverting on dark]
export const stack = [
  ["React", "react"],
  ["Next.js", "nextjs"],
  ["TypeScript", "typescript"],
  ["JavaScript", "javascript"],
  ["Three.js", "threejs", true],
  ["Tailwind", "tailwindcss"],
  ["Node.js", "nodejs"],
  ["Java", "java"],
  ["Python", "python"],
  ["Figma", "figma"],
  ["GitHub", "github", true],
  ["Vercel", "vercel", true],
];

export const steps = [
  { icon: "figma", title: "Layout", line: "As telas no Figma, aprovadas por você antes do código." },
  { icon: "react", title: "Código", line: "React e Next.js, responsivo do celular ao monitor." },
  { icon: "github", title: "Revisão", line: "Cada mudança fica registrada no GitHub do projeto.", ink: true },
  { icon: "vercel", title: "Publicação", line: "O site no ar pela Vercel, no domínio que você escolher.", ink: true },
];

export const navItems = [
  ["Projetos", "#projetos"],
  ["Serviços", "#servicos"],
  ["Processo", "#processo"],
  ["Sobre", "#sobre"],
];

// Stagger helper for the `.enter` animation.
export const delay = (ms) => ({ "--d": ms + "ms" });

// Moves the card-lit spotlight to the pointer.
export const trackPointer = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
  e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
};

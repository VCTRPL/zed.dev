import { useEffect } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Process from "./components/Process";
import About from "./components/About";
import Quote from "./components/Quote";
import HalftoneFooter from "./components/HalftoneFooter";
import LiquidGlassDefs from "./components/LiquidGlassDefs";
import { links } from "./data/site";
import { useT } from "./i18n";

// Reveal blocks as they enter the viewport. Time-based (not tied to the scroll
// position) so it reads on desktop too, where a wheel step jumps far; blocks
// that share a parent come in one after another.
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    els.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      el.style.setProperty("--rd", Math.min(siblings.indexOf(el), 4) * 90 + "ms");
    });
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            // an attribute, not a class: React rewrites className on re-render
            e.target.setAttribute("data-in", "");
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

const footerColumns = (t) => [
  {
    title: t.footer.columns[0],
    links: [
      { label: "XCAR Veículos", href: "https://xcar-theta.vercel.app" },
      { label: "zed.dev", href: "#top" },
      { label: t.projects[2].name, href: "https://vctrpl.vercel.app" },
    ],
  },
  {
    title: t.footer.columns[1],
    links: [
      { label: t.footer.studio[0], href: "#servicos" },
      { label: t.footer.studio[1], href: "#processo" },
      { label: t.footer.studio[2], href: "#orcamento" },
    ],
  },
  {
    title: t.footer.columns[2],
    links: [
      { label: "WhatsApp", href: links.whatsapp },
      { label: "LinkedIn", href: links.linkedin },
      { label: "GitHub", href: links.github },
      { label: "Instagram", href: links.instagram },
    ],
  },
];

export default function App() {
  useReveal();
  const t = useT();

  return (
    <>
      <LiquidGlassDefs />
      <div className="scroll-progress" aria-hidden="true" />
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
      >
        {t.skip}
      </a>
      <Nav />
      <main id="conteudo">
        <Hero />
        <Services />
        <Process />
        <About />
        <Quote />
      </main>
      <div className="relative">
        <div className="horizon z-10" />
        <div className="aurora" aria-hidden="true">
          <span className="a1" />
          <span className="a2" />
          <span className="a3" />
          <span className="a4" />
        </div>
        <HalftoneFooter
          wordmark="ZED"
          label="zed.dev · Victor Paula"
          meta={t.footer.meta}
          backToTopLabel={t.footer.top}
          columns={footerColumns(t)}
          height="620px"
        />
      </div>
    </>
  );
}

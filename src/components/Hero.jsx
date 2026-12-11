import { useEffect, useRef, useState } from "react";
import LightField from "./LightField";
import GlassFolder from "./GlassFolder";
import { Arrow, ZedMark } from "./icons";
import { delay, projects } from "../data/site";
import { catchLight } from "../lib/light";
import { useT } from "../i18n";

function Stat({ n, label, align = "left", wait }) {
  return (
    <div className={"enter " + (align === "right" ? "text-right" : "")} style={delay(wait)}>
      <p className="serif text-[44px] leading-none text-white">{n}</p>
      <p className="mono mt-2.5 text-[11px] uppercase tracking-[.16em] text-[var(--zed-ink)]/70">{label}</p>
    </div>
  );
}

function RoundButton({ dir, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="press glass grid h-14 w-14 place-items-center rounded-full text-white hover:border-white/30"
    >
      <Arrow dir={dir} />
    </button>
  );
}

// The glass orb: a glint crosses it on hover, it sinks on press, and a click
// sends a ripple out and a brief pulse through the light behind it.
function OrbButton() {
  const t = useT();
  const ref = useRef(null);
  const [ripples, setRipples] = useState([]);
  useEffect(() => catchLight(ref.current), []);
  const onClick = () => {
    const id = Date.now();
    setRipples((r) => [...r, id]);
    window.dispatchEvent(new CustomEvent("zed:pulse"));
    // the glass wobbles like jelly after the press (restart the animation)
    const el = ref.current;
    if (el) {
      el.classList.remove("jelly");
      void el.offsetWidth;
      el.classList.add("jelly");
    }
  };
  return (
    <a
      ref={ref}
      href="#projetos"
      aria-label={t.hero.orb}
      className="orb"
      data-light=""
      onClick={onClick}
      onAnimationEnd={(e) => e.animationName === "orb-jelly" && e.currentTarget.classList.remove("jelly")}
    >
      <span className="orb-depth" aria-hidden="true" />
      <span className="orb-spec" aria-hidden="true" />
      <span className="orb-glint" aria-hidden="true" />
      <ZedMark className="orb-mark h-10 w-10 text-white" />
      {ripples.map((id) => (
        <span
          key={id}
          className="orb-ripple"
          aria-hidden="true"
          onAnimationEnd={() => setRipples((r) => r.filter((x) => x !== id))}
        />
      ))}
    </a>
  );
}

function ProjectSlot({ p, i, active, onActive }) {
  const t = useT();
  const ref = useRef(null);
  const [width, setWidth] = useState(320);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(Math.min(400, Math.floor(e.contentRect.width))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={"reveal folder-slot w-full max-w-[400px] " + (active ? "is-on" : "")}
      onMouseEnter={onActive}
      onFocus={onActive}
    >
      <GlassFolder
        width={width}
        tone="dark"
        label={p.name}
        meta={(p.concept ? t.hero.concept : "") + p.tag}
        image={p.img}
        cover={p.cover}
        mark={p.mark}
        status={p.status}
        live={p.live}
        action="more"
        menu={[{ label: t.hero.openSite, onSelect: () => window.open(p.href, "_blank", "noopener") }]}
        files={p.files.map(([name, meta, image]) => ({ name, meta, image, href: p.href }))}
        appearDelay={i * 120}
      />
      <p className="mt-1 px-1 text-[14px] leading-[1.5] text-[var(--zed-ink)]/80">{p.line}</p>
    </div>
  );
}

// The hero recedes as it scrolls away. Done here rather than with a CSS
// scroll-driven animation: that one stays live all the time, and Chromium then
// cuts the glass orb off from the light behind it. At rest no style is set.
function useRecede(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (-r.top / r.height - 0.1) / 0.75));
      if (t <= 0) {
        el.style.opacity = "";
        el.style.transform = "";
        return;
      }
      el.style.opacity = String(1 - 0.85 * t);
      el.style.transform = `translateY(${-8 * t}%) scale(${1 - 0.06 * t})`;
    };
    const onScroll = () => {
      raf ||= requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [ref]);
}

export default function Hero() {
  const heroRef = useRef(null);
  useRecede(heroRef);
  const [active, setActive] = useState(0);
  const step = (d) => setActive((v) => (v + d + projects.length) % projects.length);
  const t = useT();
  const list = projects.map((p, i) => ({
    ...p,
    ...t.projects[i],
    name: t.projects[i].name || p.name,
    files: p.files.map((f, j) => [...t.projects[i].files[j], f[2]]),
  }));
  const current = list[active];
  const [s1, s2, s3, s4] = t.hero.stats;

  return (
    <section id="top" className="relative isolate overflow-hidden" aria-labelledby="hero-h">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[calc(100svh+340px)]">
        <LightField density={2.4} />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--zed-black)_0%,rgb(11_13_18/.55)_14%,transparent_32%,transparent_70%,var(--zed-black)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_40%,transparent_55%,rgb(11_13_18/.75)_100%)]" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 md:px-8">
        <div ref={heroRef} className="hero-out relative flex min-h-[86svh] flex-col items-center pt-[clamp(84px,13svh,112px)] text-center md:pt-[clamp(88px,13svh,144px)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[18%] -z-10 h-[52%] w-[min(900px,100%)] -translate-x-1/2 bg-[radial-gradient(50%_50%_at_50%_50%,rgb(11_13_18/.62),rgb(11_13_18/.3)_55%,transparent_80%)]"
          />
          <div className="absolute left-0 top-40 hidden flex-col gap-10 text-left xl:flex">
            <Stat n={s1[0]} label={s1[1]} wait={420} />
            <Stat n={s2[0]} label={s2[1]} wait={500} />
          </div>
          <div className="absolute right-0 top-40 hidden flex-col gap-10 xl:flex">
            <Stat n={s3[0]} label={s3[1]} align="right" wait={460} />
            <Stat n={s4[0]} label={s4[1]} align="right" wait={540} />
          </div>

          <div className="enter absolute left-0 top-[60svh] hidden md:block" style={delay(600)}>
            <RoundButton dir="left" onClick={() => step(-1)} label={t.hero.prev} />
          </div>
          <div className="enter absolute right-0 top-[60svh] hidden md:block" style={delay(600)}>
            <RoundButton dir="right" onClick={() => step(1)} label={t.hero.next} />
          </div>

          <a
            href="#projetos"
            className="enter press glass inline-flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 text-[13px]"
            style={delay(0)}
          >
            <span className="mono rounded-full bg-[var(--zed-orange)] px-2 py-0.5 text-[11px] font-medium uppercase tracking-[.08em] text-[var(--zed-black)]">
              {t.hero.badge}
            </span>
            <span aria-live="polite">{current.name} {current.live ? t.hero.liveSuffix : "· " + t.hero.conceptSuffix}</span>
            <Arrow className="text-[var(--zed-ink)]/60" />
          </a>

          <h1
            id="hero-h"
            className="serif enter mt-[clamp(16px,3.4svh,32px)] max-w-[15ch] text-[54px] leading-[.98] text-white sm:text-[clamp(56px,9svh,76px)] lg:text-[clamp(64px,12svh,112px)]"
            style={delay(80)}
          >
            {t.hero.title[0]}<em className="hot italic">{t.hero.title[1]}</em>{t.hero.title[2]}
          </h1>

          <p
            className="mono enter mt-[clamp(14px,3svh,28px)] max-w-[54ch] text-[13px] leading-[1.8] text-[var(--zed-ink)] [text-shadow:0_1px_12px_rgb(11_13_18/.9)] md:text-[14px] lg:max-w-[66ch]"
            style={delay(160)}
          >
            {t.hero.sub}
          </p>

          <div
            className="enter mt-[clamp(18px,4svh,36px)] flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
            style={delay(240)}
          >
            <a
              href="#orcamento"
              className="press btn-primary inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-7 text-[15px] font-medium sm:w-auto"
            >
              {t.hero.cta} <Arrow />
            </a>
            <a
              href="#projetos"
              className="press glass inline-flex h-12 w-full items-center justify-center rounded-full !bg-[#0b0d12]/55 px-7 text-[15px] font-medium hover:border-white/30 sm:w-auto"
            >
              {t.hero.secondary}
            </a>
          </div>

          <div className="enter enter-clear mt-auto pb-6 pt-[clamp(14px,4.5svh,56px)]" style={delay(320)}>
            <OrbButton />
          </div>
        </div>

        <div id="projetos" className="relative scroll-mt-24 pb-24 pt-10 md:pb-32">
          <div className="mb-6 flex items-end justify-between gap-4">
            <span className="eyebrow">{t.hero.recent}</span>
            <span className="mono text-[12px] text-[var(--zed-ink)]/60">
              0{active + 1} / 0{projects.length}
            </span>
          </div>
          <div className="desk relative rounded-[28px] border border-white/10 px-4 pb-8 pt-6 md:px-8">
            <div className="grid grid-cols-1 justify-items-center gap-x-6 gap-y-4 md:grid-cols-3">
              {list.map((p, i) => (
                <ProjectSlot key={p.href} p={p} i={i} active={i === active} onActive={() => setActive(i)} />
              ))}
            </div>
            <p className="mono mt-2 text-center text-[11px] uppercase tracking-[.14em] text-[var(--zed-ink)]/55">
              <span className="hidden [@media(hover:hover)]:inline">{t.hero.hintHover}</span>
              <span className="[@media(hover:hover)]:hidden">{t.hero.hintTouch}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

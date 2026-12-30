"use client";
import { Fragment, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useApp } from "./Providers";
import { BRAND, Sparkle } from "./ui";

export function Hero() {
  const { t, site, projects } = useApp();
  const h = t.hero;
  const icons = projects.filter((p) => p.icon).slice(0, 3);
  const stroke = h.h.findIndex(([, ital]) => ital);
  const socials = [
    { name: "Instagram", href: site.social.instagram, key: "instagram" },
    { name: "Facebook", href: site.social.facebook, key: "facebook" },
    { name: "Telegram", href: site.social.telegram, key: "telegram" },
    { name: "YouTube", href: site.social.youtube, key: "youtube" },
    { name: "WhatsApp", href: site.whatsapp, key: "whatsapp" },
  ];
  const reduce = useReducedMotion();
  const [mobile, setMobile] = useState<boolean | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const on = () => setMobile(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  // Animation du template : la carte photo arrive de la droite et se centre au fil du défilement.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.25"] });
  // Lissage par ressort : la photo glisse sans à-coups, même quand le défilement du téléphone est saccadé.
  const smooth = useSpring(scrollYProgress, { stiffness: 70, damping: 22, mass: 0.5, restDelta: 0.0005 });
  const shift = mobile && !reduce ? 190 : 0;
  const x = useTransform(smooth, [0, 1], [shift, 0]);
  // Même glissement qu'avant ; la carte pivote en plus, et se présente de face en arrivant au centre.
  const rotateY = useTransform(smooth, [0, 1], [shift ? -30 : 0, 0]);
  // Sur ordinateur, la carte photo suit la souris.
  const tiltX = useSpring(0, { stiffness: 120, damping: 18 });
  const tiltY = useSpring(0, { stiffness: 120, damping: 18 });
  const onTilt = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || mobile || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 16);
    tiltX.set(((e.clientY - r.top) / r.height - 0.5) * -12);
  };
  const offTilt = () => { tiltX.set(0); tiltY.set(0); };
  let word = 0;
  const [photo, setPhoto] = useState(0);
  // Positions de la carte de devant et de celle de derrière.
  const poses = { front: { x: "1%", y: "0%", rotate: -3, scale: 1, zIndex: 10 }, back: { x: "29%", y: "5%", rotate: 7, scale: 0.9, zIndex: 0 } };

  const up = (d: number) => (reduce ? { "data-motion": true } : { "data-motion": true, initial: { opacity: 0, y: 22, rotateX: 40, transformPerspective: 800 }, animate: { opacity: 1, y: 0, rotateX: 0 }, transition: { duration: 0.85, delay: d, ease: [0.22, 1, 0.36, 1] as const } });
  // Chaque mot du titre bascule à son tour.
  const words = (txt: string) => txt.split(" ").map((w, i) => (
    <Fragment key={i}>{i > 0 && " "}<span className="hw" style={{ "--i": word++ } as React.CSSProperties}>{w}</span></Fragment>
  ));

  return (
    <section id="top" className="grid-bg relative overflow-x-clip pb-[72px] pt-[142px] lg:pb-[96px]">
      <div className="mx-auto max-w-[1120px] px-5 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-10">
        <div>
          <motion.span {...up(0.05)} className="inline-flex h-5 items-center gap-2 rounded bg-chip px-3 text-[9px] font-semibold uppercase tracking-[0.07em] text-[#55555b]">
            <span className="h-[6px] w-[6px] rounded-full bg-[#0f9d78]" />{h.badge}
          </motion.span>

          <h1 className="mt-[34px] text-[26px] font-bold leading-[34px] tracking-[-0.02em] lg:text-[52px] lg:leading-[1.14]">
            {h.h.map(([txt, ital], i) => (
              ital ? <span key={i} className="serif-i text-[1.17em] font-normal tracking-normal" style={{ lineHeight: 0 }}><span className={i === stroke ? "hr-stroke" : undefined}>{words(txt)}</span>{i < h.h.length - 1 ? " " : ""}</span> : <span key={i}>{words(txt)} </span>
            ))}
            <span aria-hidden="true">.</span>
          </h1>

          <motion.p {...up(0.25)} className="mt-8 max-w-[480px] text-[13px] leading-[21px] text-body lg:text-[15px] lg:leading-[1.7]">{h.text}</motion.p>
          <motion.p {...up(0.3)} className="mt-3.5 text-[8px] font-semibold uppercase tracking-[0.22em] text-fg">{h.slogan}</motion.p>

          <motion.div {...up(0.35)} className="mt-10 flex max-w-[480px] flex-col gap-4">
            <a href="#projects" className="btn btn-dark">{t.cta.explore}</a>
            <a href="#contact" className="btn btn-outline !h-[46px]">{t.cta.contact}</a>
          </motion.div>

          {/* Les réseaux, à portée de main dès l'arrivée */}
          <motion.ul {...up(0.4)} className="mt-7 flex gap-2.5">
            {socials.map((s, i) => (
              <li key={s.key} className="hs" style={{ "--i": i } as React.CSSProperties}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name} title={s.name}
                  className="grid h-10 w-10 place-items-center rounded border border-line bg-card text-fg transition-[color,border-color,transform] hover:-translate-y-0.5 hover:border-accent hover:text-accent">
                  <svg aria-hidden viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d={BRAND[s.key]} /></svg>
                </a>
              </li>
            ))}
          </motion.ul>

          <motion.dl {...up(0.45)} className="mt-12 grid max-w-[480px] grid-cols-2 gap-6">
            {[[h.s1l, h.s1v, h.s1s], [h.s2l, h.s2v, h.s2s]].map(([l, v, s]) => (
              <div key={l}>
                <dt className="label !opacity-70">{l}</dt>
                <dd className="mt-2 flex flex-wrap items-baseline gap-1.5">
                  <span className="serif text-[28px] leading-none" style={{ color: "var(--navy)" }}>{v}</span>
                  <span className="text-[9px] text-muted">{s}</span>
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Carte photo */}
        <div ref={ref} className="relative mt-[60px] pb-6 [perspective:1100px] lg:mt-0" onPointerMove={onTilt} onPointerLeave={offTilt}>
          <motion.div style={{ x, rotateY, willChange: "transform" }} className="relative [transform-style:preserve-3d]">
          <motion.div style={{ rotateX: tiltX, rotateY: tiltY }} className="relative [transform-style:preserve-3d]">
            <span className="hz absolute -top-[13px] right-[31px] z-20 flex h-[31px] items-center bg-white px-4 text-[8px] font-bold uppercase tracking-[0.12em] text-[#151515] shadow-[0_8px_20px_-10px_rgba(0,0,0,.35)]">{h.tagTop}</span>
            {/* Les deux photos en éventail, comme les écrans des cartes de projets : un appui les échange. */}
            <div className="relative">
              {/* Gabarit invisible : il donne à l'ensemble la hauteur d'une carte. */}
              <div className="invisible w-[78%] p-[10px]" aria-hidden><div className="aspect-[4/5]" /></div>
              {[site.portrait, site.portrait2].map((src, i) => (
                <motion.button key={i} type="button" onClick={() => setPhoto((p) => 1 - p)} aria-label={t.a11y.photo} aria-pressed={photo === i}
                  initial={false} animate={photo === i ? "front" : "back"} variants={poses} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 150, damping: 20 }}
                  className="absolute left-0 top-0 block w-[78%] rounded-[14px] border border-line bg-card p-[10px] shadow-[0_22px_44px_-24px_rgba(0,0,0,.45)]">
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-[5px] bg-[#c9663b]">
                    {src ? (
                      <Image src={src} alt={`${site.owner} — ${site.name}`} fill priority={i === 0} fetchPriority={i === 0 ? "high" : undefined} sizes="(max-width:1023px) 70vw, 400px" className="object-cover object-top" />
                    ) : (
                      <span className="flex h-full flex-col items-center justify-center gap-3 text-white/90">
                        <span className="serif text-8xl">BD</span>
                        <span className="label !text-white/80">{h.portrait}</span>
                      </span>
                    )}
                  </span>
                </motion.button>
              ))}
            </div>
            <span className="hz absolute bottom-[48px] left-[-20px] z-20 flex h-[27px] items-center bg-white pl-[29px] pr-4 text-[8px] font-bold uppercase tracking-[0.12em] text-[#151515] shadow-[0_8px_20px_-10px_rgba(0,0,0,.35)]">{h.tagBottom}</span>
            <a href="#projects" className="hz group absolute -bottom-4 left-8 right-[23px] z-20 flex h-[69px] items-center gap-3 rounded-[3px] bg-[#131313] pl-[17px] pr-3 text-white shadow-[0_20px_40px_-16px_rgba(0,0,0,.6)] sm:gap-4">
              <div>
                <p className="text-[6.5px] font-semibold uppercase tracking-[0.16em] text-white/60">{h.cardLabel}</p>
                <p className="serif mt-1 text-[24px] leading-none">{h.cardValue}</p>
              </div>
              <span className="h-9 w-px bg-white/20" />
              <p className="min-w-0 text-[7.5px] font-semibold uppercase leading-snug tracking-[0.12em] text-white/90">{h.cardText}</p>
              <span aria-hidden className="ml-auto flex shrink-0 items-center gap-2">
                <span className="hidden -space-x-2 min-[355px]:flex">
                  {icons.map((p, i) => <Image key={p.slug} src={p.icon!} alt="" width={28} height={28} className={`h-7 w-7 rounded-[8px] border-[1.5px] border-[#131313] ${i > 1 ? "max-[399px]:hidden" : ""}`} />)}
                </span>
                <ArrowUpRight size={15} className="text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          </motion.div>
          </motion.div>
          <Sparkle className="absolute -right-1 top-[38%] hidden lg:block" size={20} />
        </div>
      </div>
    </section>
  );
}

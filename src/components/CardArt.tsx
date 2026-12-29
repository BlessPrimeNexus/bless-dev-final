"use client";
// Petites illustrations des cartes. Chacune s'anime au fil du défilement (CSS seul, voir globals.css :
// « Illustrations des cartes ») ; sur un navigateur sans cette fonction, elles restent dans leur état final.
import { Check, Code2, Lightbulb, Rocket } from "lucide-react";

const css = (o: Record<string, string | number>) => o as React.CSSProperties;

// Le cheminement : de l'idée au produit.
export function PathArt({ steps }: { steps: string[] }) {
  const icons = [Lightbulb, Code2, Rocket];
  return (
    <ol className="art relative mt-6 flex items-start justify-between">
      <li aria-hidden className="art-fill absolute left-[20px] right-[20px] top-[19px] h-[2px] bg-gradient-to-r from-[#ffb21f] to-[#f2551d]" />
      {steps.map((s, i) => {
        const Icon = icons[i] ?? Rocket;
        return (
          <li key={s} className="art-flip relative flex w-[64px] flex-col items-center gap-2" style={css({ "--i": i })}>
            <span className={`grid h-10 w-10 place-items-center rounded-[12px] border ${i === steps.length - 1 ? "border-transparent bg-[#131313] text-[#ffb21f]" : "border-line bg-bg text-accent"}`}><Icon size={16} strokeWidth={1.8} /></span>
            <span className="text-center text-[10px] font-semibold leading-[13px]">{s}</span>
          </li>
        );
      })}
    </ol>
  );
}

// Performance : un compteur de vitesse dont l'aiguille monte à fond.
function Gauge() {
  return (
    <svg viewBox="0 0 160 92" className="h-full w-auto">
      <path d="M20 82 A60 60 0 0 1 140 82" fill="none" stroke="var(--line)" strokeWidth="10" strokeLinecap="round" />
      <path className="art-arc" pathLength="100" d="M20 82 A60 60 0 0 1 140 82" fill="none" stroke="url(#gg)" strokeWidth="10" strokeLinecap="round" />
      <defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stopColor="#ffb21f" /><stop offset="1" stopColor="#f2551d" /></linearGradient></defs>
      {[0, 1, 2, 3, 4, 5, 6].map((n) => <line key={n} x1="80" y1="34" x2="80" y2="39" stroke="var(--muted)" strokeWidth="1.5" transform={`rotate(${-90 + n * 30} 80 82)`} />)}
      <g className="art-needle"><line x1="80" y1="82" x2="80" y2="40" stroke="var(--fg)" strokeWidth="3" strokeLinecap="round" /></g>
      <circle cx="80" cy="82" r="6" fill="var(--fg)" />
    </svg>
  );
}

// Interfaces : un écran dont les blocs viennent se ranger à leur place.
function Screen() {
  const b = "art-fly absolute rounded-[4px]";
  return (
    <span className="art-tilt relative block h-[92px] w-[150px] rounded-[10px] border border-line bg-card shadow-[0_14px_24px_-14px_rgba(10,10,30,.45)]">
      <span className={`${b} left-2 top-2 h-2.5 w-[134px] bg-chip`} style={css({ "--x": "0px", "--y": "-30px", "--i": 0 })} />
      <span className={`${b} left-2 top-[22px] h-[60px] w-[40px] bg-chip`} style={css({ "--x": "-46px", "--y": "0px", "--i": 1 })} />
      <span className={`${b} left-[56px] top-[22px] h-[34px] w-[86px] bg-gradient-to-br from-[#ffb21f] to-[#f2551d]`} style={css({ "--x": "56px", "--y": "-14px", "--i": 2 })} />
      <span className={`${b} left-[56px] top-[62px] h-[8px] w-[86px] bg-chip`} style={css({ "--x": "50px", "--y": "10px", "--i": 3 })} />
      <span className={`${b} left-[56px] top-[74px] h-[8px] w-[52px]`} style={css({ "--x": "10px", "--y": "30px", "--i": 4, background: "var(--navy)" })} />
    </span>
  );
}

// Clarté : les étapes d'un projet, cochées l'une après l'autre.
function Flow({ steps }: { steps: string[] }) {
  return (
    <ol className="relative flex w-full items-start justify-between px-3">
      <li aria-hidden className="absolute left-[44px] right-[44px] top-[13px] h-[2px] bg-line" />
      <li aria-hidden className="art-fill absolute left-[44px] right-[44px] top-[13px] h-[2px] bg-accent" />
      {steps.map((s, i) => (
        <li key={s} className="relative flex w-[66px] flex-col items-center gap-2" style={css({ "--i": i })}>
          <span className="art-pop grid h-7 w-7 place-items-center rounded-full bg-accent text-white"><Check size={14} strokeWidth={3} /></span>
          <span className="text-center text-[10px] font-semibold leading-[13px]">{s}</span>
        </li>
      ))}
    </ol>
  );
}

export function ValueArt({ k, flow }: { k: string; flow: string[] }) {
  return (
    <div aria-hidden={k !== "clarity"} className="art art-panel mb-6 flex h-[118px] items-center justify-center overflow-hidden rounded-[14px] border border-line">
      {k === "perf" ? <span className="h-[86px]"><Gauge /></span> : k === "ux" ? <Screen /> : <Flow steps={flow} />}
    </div>
  );
}

// Services : une scène par métier, dans l'ordre de la liste.
export function ServiceArt({ i }: { i: number }) {
  const frame = "block rounded-[8px] border border-line bg-bg";
  const scenes = [
    // Site web : une page qui se charge
    <span key="web" className={`${frame} h-[56px] w-[84px] p-1.5`}>
      <span className="mb-1.5 flex gap-[3px]"><i className="h-[4px] w-[4px] rounded-full bg-[#ff5f57]" /><i className="h-[4px] w-[4px] rounded-full bg-[#febc2e]" /><i className="h-[4px] w-[4px] rounded-full bg-[#28c840]" /></span>
      {[68, 50, 60].map((w, n) => <i key={n} className="art-grow mb-[5px] block h-[6px] rounded-full" style={css({ width: w, "--i": n, background: n === 0 ? "var(--accent)" : "var(--line)" })} />)}
    </span>,
    // Android : un téléphone qui se présente de face
    <span key="app" className="art-turn mx-auto block h-[60px] w-[34px] rounded-[9px] border-[3px] border-[#131317] bg-bg p-[3px] shadow-[0_10px_16px_-8px_rgba(10,10,30,.55)]">
      <i className="art-grow mb-[4px] block h-[14px] rounded-[4px] bg-gradient-to-br from-[#ffb21f] to-[#f2551d]" style={css({ "--i": 0 })} />
      {[1, 2, 3].map((n) => <i key={n} className="art-grow mb-[4px] block h-[5px] rounded-full bg-line" style={css({ "--i": n })} />)}
    </span>,
    // Logiciel : du code qui s'écrit
    <span key="code" className="block h-[56px] w-[84px] rounded-[8px] bg-[#131313] p-2">
      {[["#ff7b72", 30, 0], ["#79c0ff", 56, 8], ["#7ee787", 44, 8], ["#ffb21f", 24, 0]].map(([c, w, x], n) => <i key={n} className="art-type mb-[5px] block h-[5px] rounded-full" style={css({ background: c, width: Number(w), marginLeft: Number(x), "--i": n })} />)}
    </span>,
    // Plateformes : les couches qui s'écartent en profondeur
    <span key="layers" className="art-iso relative block h-[60px] w-[60px]">
      {["bg-[#1e2a5e]", "bg-[#f2551d]", "bg-[#ffb21f]"].map((c, n) => <i key={c} className={`art-layer absolute left-[12px] top-[12px] block h-[36px] w-[36px] rounded-[7px] ${c}`} style={css({ "--z": `${n * 14 - 10}px` })} />)}
    </span>,
    // API : un message qui passe d'un service à l'autre
    <span key="api" className="relative flex h-[56px] w-[92px] items-center justify-between">
      <i className="absolute left-[22px] right-[22px] top-1/2 h-[2px] -translate-y-1/2 bg-line" />
      <i className={`${frame} grid h-[30px] w-[30px] place-items-center`}><b className="h-[10px] w-[10px] rounded-[3px] bg-accent" /></i>
      <i className={`${frame} grid h-[30px] w-[30px] place-items-center`}><b className="h-[10px] w-[10px] rounded-full" style={{ background: "var(--navy)" }} /></i>
      <i className="art-travel absolute left-[28px] top-1/2 -mt-[4px] h-[8px] w-[8px] rounded-full bg-accent shadow-[0_0_0_4px_rgba(242,107,29,.18)]" />
    </span>,
    // Sur mesure : des réglages ajustés à votre besoin
    <span key="tune" className="block w-[84px]">
      {[48, 18, 62].map((to, n) => (
        <i key={n} className="relative mb-[13px] block h-[3px] rounded-full bg-line last:mb-0">
          <b className="art-knob absolute -top-[4px] left-0 h-[11px] w-[11px] rounded-full border-2 border-accent bg-card" style={css({ "--to": `${to}px` })} />
        </i>
      ))}
    </span>,
  ];
  return <span aria-hidden className="art flex h-[64px] w-[96px] shrink-0 items-center justify-center">{scenes[i % scenes.length]}</span>;
}

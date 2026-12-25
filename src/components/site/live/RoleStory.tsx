"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

export type RoleCard = { icon: ReactNode; title: string; text: string };
/** One record's way: `from` starts it, `to` see it at once; a role in neither does not see it (dashed line). */
export type Story = { tab: string; icon: ReactNode; pill: string; from: number; to: number[]; ui: ReactNode[] };

/** idle: before the record · from: its owner writes it · all: the others see it */
type Phase = "idle" | "from" | "all";

const H = 68;
const M = 30;
const R = 14;

/** Three role cards and the record that travels between them: it plays by itself until a tab is chosen. */
export function RoleStory({ roles, stories }: { roles: RoleCard[]; stories: Story[] }) {
  const [index, setIndex] = useState(0);
  // The first paint is the finished state; the story starts when the cards come into view.
  const [phase, setPhase] = useState<Phase>("all");
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const [round, setRound] = useState(0);
  const [hit, setHit] = useState(false);
  const [width, setWidth] = useState(0);
  const cards = useRef<HTMLDivElement>(null);
  const lines = useRef<SVGSVGElement>(null);
  const story = stories[index];
  const sees = (i: number) => story.from === i || story.to.includes(i);

  useEffect(() => {
    const svg = lines.current;
    const box = cards.current;
    if (!svg || !box) return;
    const size = new ResizeObserver(() => setWidth(svg.clientWidth));
    size.observe(svg);
    const view = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    view.observe(box);
    return () => {
      size.disconnect();
      view.disconnect();
    };
  }, []);

  const beam = useCallback((i: number, up: boolean) => {
    const path = lines.current?.querySelectorAll<SVGPathElement>(".beam")[i];
    if (!path) return;
    const len = i === 1 ? 45 : 16;
    path.style.strokeDasharray = `${len} 200`;
    const frames = [
      { strokeDashoffset: len, opacity: 1 },
      { strokeDashoffset: -100, opacity: 1 },
    ];
    path.animate(up ? frames.reverse() : frames, { duration: 850, easing: "cubic-bezier(.5,0,.3,1)" });
  }, []);

  useEffect(() => {
    if (!seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { from, to } = stories[index];
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, run: () => void) => timers.push(setTimeout(run, ms));
    at(500, () => setPhase("idle"));
    at(1400, () => setPhase("from"));
    at(1850, () => beam(from, true));
    at(2570, () => {
      setHit(true);
      to.forEach((i) => beam(i, false));
    });
    at(3070, () => setHit(false));
    at(3290, () => setPhase("all"));
    if (auto)
      at(7400, () => {
        setPhase("idle");
        setIndex((index + 1) % stories.length);
      });
    return () => timers.forEach(clearTimeout);
  }, [seen, index, auto, round, stories, beam]);

  const choose = (i: number) => {
    setAuto(false);
    setIndex(i);
    setRound((n) => n + 1);
  };

  const c = width / 2;
  const xs = [(width - 40) / 6, c, width - (width - 40) / 6];
  const path = (x: number, i: number) => {
    if (i === 1) return `M${c} 0V${H}`;
    const s = i ? 1 : -1;
    return `M${c} 0V${M - R}Q${c} ${M} ${c + s * R} ${M}H${x - s * R}Q${x} ${M} ${x} ${M + R}V${H}`;
  };
  const state = (i: number) => {
    if (phase === "idle" || !sees(i)) return "role";
    return phase === "all" || story.from === i ? "role lit" : "role";
  };

  return (
    <>
      <div className="tabs" role="group" aria-label="Örnek kayıt">
        {stories.map((s, i) => (
          <button key={s.tab} type="button" aria-pressed={i === index} onClick={() => choose(i)}>
            {s.icon}
            {s.tab}
            {i === index && <i key={round} className={auto && seen ? "run" : undefined} />}
          </button>
        ))}
      </div>
      <div className={hit ? "pill hit" : "pill"}>
        {story.icon}
        <span>{story.pill}</span>
      </div>
      <svg ref={lines} className="lines" aria-hidden="true">
        {width > 0 &&
          xs.map((x, i) => (
            <g key={i}>
              <path d={path(x, i)} className={sees(i) ? undefined : "off"} />
              <path d={path(x, i)} className="beam" pathLength={100} />
              <circle cx={x} cy={H} r={4} className={sees(i) ? undefined : "off"} />
            </g>
          ))}
      </svg>
      <div className="roles" ref={cards}>
        {roles.map((r, i) => (
          <article key={r.title} className={state(i)}>
            <header>
              <span>{r.icon}</span>
              <div>
                <h3>{r.title}</h3>
                <small>{r.text}</small>
              </div>
            </header>
            <div className="scene" key={index}>
              {story.ui[i]}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}

"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import type { SyTone } from "../parts";

export type DemoModule = { key: string; icon: ReactNode; title: string; note?: string; needs?: string };
/** Modules that belong together, under one short heading. */
export type DemoGroup = { title: string; modules: DemoModule[] };
/** A row of the chooser: its drawing, the screens it opens and the modules we suggest for it. */
export type DemoKind = { key: string; title: string; drawing: ReactNode; view: string; modules: string[] };
/** One set of screens; `ready` names what needs no switch. In them: `data-m="a b"` shows a part while one of its modules
 *  is on ("a+b": while both are), `data-not="a"` while it is off, `data-c="a"` marks a module's own card, `data-tab="a"` a candidate for the phone's bar, `data-act="menu|home"`
 *  the bar's buttons. */
export type DemoView = { key: string; tone: SyTone; groups: DemoGroup[]; ready: string; desk: ReactNode; phone: ReactNode; deskLabel: string; phoneLabel: string };

const EASE = "cubic-bezier(.22,1,.36,1)";
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
/** "a+b" asks for both. */
const open = (word: string, on: Set<string>) => word.split("+").every((k) => on.has(k));
const words = (v?: string) => (v ? v.split(" ") : []);

/** Choose an institution, switch modules: the app's own screens change with it. Shows each kind in turn until touched. */
export function ModuleDemo({ kinds, views, className }: { kinds: DemoKind[]; views: DemoView[]; className: string }) {
  const [state, setState] = useState(() => ({ kind: kinds[0].key as string | null, view: kinds[0].view, on: kinds[0].modules }));
  const [menu, setMenu] = useState(false);
  const [idle, setIdle] = useState(true);
  const [target, setTarget] = useState<{ key: string; on: boolean } | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const shown = useRef("");
  const view = views.find((v) => v.key === state.view) ?? views[0];
  const kind = kinds.find((k) => k.key === state.kind);

  const pick = (k: DemoKind) => {
    setState({ kind: k.key, view: k.view, on: k.modules });
    setMenu(false);
    setTarget(null);
  };

  const toggle = (m: DemoModule) => {
    setIdle(false);
    const on = new Set(state.on);
    if (on.has(m.key)) {
      on.delete(m.key);
      view.groups.forEach((g) => g.modules.forEach((x) => x.needs === m.key && on.delete(x.key)));
    } else {
      on.add(m.key);
      if (m.needs) on.add(m.needs);
    }
    const same = kinds.find((k) => k.view === state.view && k.modules.length === on.size && k.modules.every((x) => on.has(x)));
    setState({ kind: same?.key ?? null, view: state.view, on: [...on] });
    setTarget({ key: m.key, on: on.has(m.key) });
  };

  // The screens are server-drawn; a module's parts are hidden here, and what stays slides to its new place.
  useLayoutEffect(() => {
    const root = stage.current;
    if (!root) return;
    const on = new Set(state.on);
    const parts = [...root.querySelectorAll<HTMLElement>(".fx")];
    const visible = (e: HTMLElement) => e.offsetParent !== null;
    const moved = shown.current === state.view && !still();
    const old = new Map(moved ? parts.filter(visible).map((e) => [e, [e.offsetLeft, e.offsetTop]] as const) : []);
    root.querySelectorAll<HTMLElement>("[data-m],[data-not]").forEach((e) => {
      const { m, not } = e.dataset;
      e.hidden = m ? !words(m).some((k) => open(k, on)) : words(not).some((k) => on.has(k));
    });
    root.querySelectorAll<HTMLElement>("[data-tabs]").forEach((bar) => {
      let free = [1, 2, 4];
      bar.querySelectorAll<HTMLElement>("[data-tab]").forEach((e) => {
        const shows = free.length > 0 && on.has(e.dataset.tab ?? "");
        e.hidden = !shows;
        if (!shows) return;
        e.style.gridColumn = String(free[0]);
        free = free.slice(1);
      });
    });
    if (moved)
      parts.filter(visible).forEach((e) => {
        const p = old.get(e);
        if (!p) {
          e.animate(
            [
              { opacity: 0, transform: "scale(.9)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 420, easing: EASE },
          );
          return;
        }
        const x = p[0] - e.offsetLeft;
        const y = p[1] - e.offsetTop;
        if (x || y) e.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: "none" }], { duration: 480, easing: EASE });
      });
    shown.current = state.view;
  }, [state]);

  // After a switch: bring the module's card into the phone's view, or open Menü when it lives there (or its card waits for another module).
  useEffect(() => {
    if (!target || !stage.current) return;
    const screen = stage.current.querySelector<HTMLElement>("[data-view]:not([hidden]) .screen");
    const card = screen?.querySelector<HTMLElement>(`[data-c~="${target.key}"]`);
    const list = screen?.querySelector<HTMLElement>("[data-scroll]");
    const frame = requestAnimationFrame(() => setMenu(!card || (target.on && card.hidden)));
    if (card && !card.hidden && list && screen) {
      let top = 0;
      for (let n: HTMLElement | null = card; n && n !== screen; n = n.offsetParent as HTMLElement | null) top += n.offsetTop;
      list.scrollTo({ top: Math.max(0, top - 300), behavior: still() ? "auto" : "smooth" });
    }
    return () => cancelAnimationFrame(frame);
  }, [target]);

  useEffect(() => {
    const root = stage.current;
    if (!root || !idle || still()) return;
    let near = false;
    const seen = new IntersectionObserver(([e]) => (near = e.isIntersecting), { threshold: 0.4 });
    seen.observe(root);
    const timer = setInterval(() => {
      if (!near) return;
      // On narrow screens the module list's length would push the phone around: stay within the same screens there.
      const turn = matchMedia("(min-width: 901px)").matches ? kinds : kinds.filter((k) => k.view === state.view);
      const next = turn[(turn.findIndex((k) => k.key === state.kind) + 1) % turn.length];
      setState({ kind: next.key, view: next.view, on: next.modules });
    }, 4600);
    return () => {
      seen.disconnect();
      clearInterval(timer);
    };
  }, [idle, kinds, state.kind, state.view]);

  const touch = () => setIdle(false);

  return (
    <div className={className} data-tone={view.tone} onFocus={touch}>
      <div className="pick" onPointerEnter={touch}>
        <div className="kinds" role="group" aria-label="Kullanım" style={{ "--n": kinds.length } as CSSProperties}>
          {kinds.map((k) => (
            <button
              key={k.key}
              type="button"
              aria-pressed={k.key === state.kind}
              onClick={() => {
                touch();
                pick(k);
              }}
            >
              {k.drawing}
              {k.title}
              <small>{k.modules.length} modül</small>
            </button>
          ))}
        </div>
        <p aria-live={idle ? "off" : "polite"}>
          <b>{state.on.length} modül açık.</b> {kind ? `${kind.title} için önerimiz bu; istediğinizi değiştirin.` : "Bu düzen size özel."}
        </p>
        <div className="list" style={{ "--rows": Math.max(...views.flatMap((v) => v.groups.map((g) => g.modules.length))) } as CSSProperties}>
          <div className="mods">
            {view.groups.map((g) => (
              <div key={g.title} role="group" aria-label={g.title}>
                <h3>{g.title}</h3>
                {g.modules.map((m) => (
                  <button key={m.key} type="button" role="switch" aria-checked={state.on.includes(m.key)} onClick={() => toggle(m)}>
                    {m.icon}
                    <span>
                      {m.title}
                      {m.note && <em>{m.note}</em>}
                    </span>
                    <i />
                  </button>
                ))}
              </div>
            ))}
          </div>
          <p className="ready">{view.ready}</p>
        </div>
      </div>
      <div className="stage" ref={stage}>
        {views.map((v) => (
          <div
            key={v.key}
            data-view={v.key}
            className="view"
            hidden={v.key !== view.key}
            onClick={(e) => {
              const act = (e.target as HTMLElement).closest<HTMLElement>("[data-act]")?.dataset.act;
              if (!act) return;
              touch();
              setMenu(act === "menu" && !menu);
            }}
          >
            <div className="win" role="group" aria-label={v.deskLabel}>
              {v.desk}
            </div>
            <div className="phone" onPointerEnter={touch}>
              <div className={menu ? "screen menuon" : "screen"} role="group" aria-label={v.phoneLabel}>
                {v.phone}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { SyBadge, SyIcon, type SyIconName } from "./icons";
import { salesBoard, type SyStepSample } from "@/content/site-samples";

/**
 * The site's shared blocks (design 2026-12-24, src/app/site.css). Pages give content only; a block's colour comes
 * from `tone` (egitim | ofis | crm) on itself or on a parent.
 */
export type SyTone = "egitim" | "ofis" | "crm";

const isOut = (href: string) => /^(https?:|mailto:|tel:)/.test(href);
/** Inner links prefetch (next/link); the app's own pages are plain anchors. */
export function SyLink({ href, className, children, ...rest }: { href: string; className?: string; children: ReactNode } & Record<`data-${string}`, string | undefined>) {
  return isOut(href) ? (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

export type SyShot = { src: string; alt: string };

/** A desktop screen in its browser window (16:10, cropped from the top left). */
export function SyBrowser({ shot, onDark, priority }: { shot: SyShot; onDark?: boolean; priority?: boolean }) {
  return (
    <div className="sy-browser" data-on-dark={onDark || undefined}>
      <div className="sy-browser-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>app.sayos.com.tr</span>
      </div>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={1600}
        height={1000}
        sizes="(max-width: 900px) 92vw, 620px"
        priority={priority}
        loading={priority ? undefined : "lazy"}
      />
    </div>
  );
}

/** A phone screen in its frame; the width is the parent's `--sy-pw`. */
export function SyPhone({ shot, flat, priority }: { shot: SyShot; flat?: boolean; priority?: boolean }) {
  return (
    <div className="sy-phone" data-flat={flat || undefined}>
      <Image
        src={shot.src}
        alt={shot.alt}
        width={600}
        height={1298}
        sizes="210px"
        priority={priority}
        loading={priority ? undefined : "lazy"}
      />
    </div>
  );
}

export type SyChip = { icon: SyIconName; tone: SyTone; title: string; text: string };
function Chip({ chip }: { chip: SyChip }) {
  return (
    <div className="sy-chip" data-tone={chip.tone}>
      <SyBadge name={chip.icon} size="sm" />
      <div>
        <b>{chip.title}</b>
        <span>{chip.text}</span>
      </div>
    </div>
  );
}

export function SyTrial() {
  return (
    <span className="sy-trial">
      <span style={{ color: "var(--sy-ofis)", display: "flex" }}>
        <SyIcon name="check" size={16} />
      </span>
      30 gün Kurumsal paket ücretsiz · kart bilgisi istenmez
    </span>
  );
}

export type SyAction = { href: string; label: string };

/**
 * The opening: words on the left; on the right the desktop screen with the phone over its corner, a soft glow behind
 * and two floating cards.
 */
export function SyHero({
  pill,
  tone,
  title,
  lead,
  primary,
  secondary,
  desk,
  phone,
  chips,
}: {
  pill: string;
  /** Solution pages: the pill and the primary button take the solution's colour. */
  tone?: SyTone;
  title: string;
  lead: string;
  primary: SyAction;
  secondary: SyAction;
  desk: SyShot;
  phone: SyShot;
  chips: [SyChip, SyChip];
}) {
  return (
    <div className="sy-hero" data-tone={tone}>
      <div className="sy-hero-text">
        <span className="sy-pill" data-tone={tone}>
          {pill}
        </span>
        <h1 className="sy-h1 sy-up">{title}</h1>
        <p className="sy-lead">{lead}</p>
        <div className="sy-actions">
          <SyLink href={primary.href} className="sy-btn" data-kind={tone ? "tone" : undefined}>
            {primary.label}
          </SyLink>
          <SyLink href={secondary.href} className="sy-btn" data-kind="ghost">
            {secondary.label}
          </SyLink>
        </div>
        <SyTrial />
      </div>
      <div className="sy-hero-visual">
        <div className="sy-comp sy-up2">
          <div className="sy-comp-glow" aria-hidden="true" />
          <div className="sy-comp-desk">
            <SyBrowser shot={desk} priority />
          </div>
          <div className="sy-comp-phone">
            <SyPhone shot={phone} priority />
          </div>
          <div className="sy-comp-c1 sy-f1">
            <Chip chip={chips[0]} />
          </div>
          <div className="sy-comp-c2 sy-f2">
            <Chip chip={chips[1]} />
          </div>
        </div>
      </div>
    </div>
  );
}

export type SySolutionCard = { tone: SyTone; icon: SyIconName; title: string; text: string; href: string; cta: string };
export function SySolutionCards({ cards }: { cards: SySolutionCard[] }) {
  return (
    <div className="sy-duo">
      {cards.map((c) => (
        <SyLink key={c.href} href={c.href} className="sy-duo-card sy-lift" data-tone={c.tone}>
          <SyBadge name={c.icon} fill />
          <b>{c.title}</b>
          <p>{c.text}</p>
          {/* avoid-ai-design-ignore: CP3 -- the approved design's card link carries the arrow (2026-12-24) */}
          <em>{c.cta} →</em>
        </SyLink>
      ))}
    </div>
  );
}

export function SyHead({ eyebrow, title, text, center, small }: { eyebrow: string; title: string; text?: string; center?: boolean; small?: boolean }) {
  return (
    <div className="sy-head" data-center={center || undefined}>
      <span className="sy-eyebrow">{eyebrow}</span>
      <h2 className="sy-h2" data-size={small ? "sm" : undefined}>
        {title}
      </h2>
      {text && <p className="sy-p">{text}</p>}
    </div>
  );
}

export function SySection({ tone, id, children }: { tone?: SyTone; id?: string; children: ReactNode }) {
  return (
    <section className="sy-sec" data-tone={tone} id={id}>
      {children}
    </section>
  );
}

/* The roles diagram: one pill, three lines down to three cards; a light runs along each line (SVG <animate>). */
const HUB = { w: 1120, h: 64, m: 30, r: 14, xs: [180, 560, 940] };
const hubPaths = (() => {
  const { h, m, r, xs } = HUB;
  const c = xs[1];
  return {
    left: `M${c} 0 V${m - r} Q${c} ${m} ${c - r} ${m} H${xs[0] + r} Q${xs[0]} ${m} ${xs[0]} ${m + r} V${h}`,
    mid: `M${c} 0 V${h}`,
    right: `M${c} 0 V${m - r} Q${c} ${m} ${c + r} ${m} H${xs[2] - r} Q${xs[2]} ${m} ${xs[2]} ${m + r} V${h}`,
  };
})();
function Beam({ d, len, begin }: { d: string; len: number; begin: string }) {
  return (
    <path
      className="sy-beam"
      d={d}
      pathLength={100}
      stroke="var(--sy-acc)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeDasharray={`${len} ${100 - len}`}
      strokeDashoffset={len}
      opacity="0"
      vectorEffect="non-scaling-stroke"
    >
      <animate attributeName="stroke-dashoffset" values={`${len};-100;-100`} keyTimes="0;0.8;1" dur="3.2s" begin={begin} repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.08;0.68;0.8;1" dur="3.2s" begin={begin} repeatCount="indefinite" />
    </path>
  );
}
export type SyRole = { icon: SyIconName; title: string; text: string };
export function SyRoles({ pill, roles }: { pill: string; roles: [SyRole, SyRole, SyRole] }) {
  return (
    <div className="sy-hub">
      <div className="sy-hub-top">
        <div className="sy-hub-pill">
          <SyIcon name="shield" size={18} />
          {pill}
        </div>
        <div className="sy-hub-lines" aria-hidden="true">
          <svg viewBox={`0 0 ${HUB.w} ${HUB.h}`} preserveAspectRatio="none" fill="none">
            {[hubPaths.left, hubPaths.mid, hubPaths.right].map((d) => (
              <path key={d} d={d} stroke="var(--sy-line)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            ))}
            <Beam d={hubPaths.left} len={9} begin="0s" />
            <Beam d={hubPaths.mid} len={34} begin="0.2s" />
            <Beam d={hubPaths.right} len={9} begin="0s" />
          </svg>
          {HUB.xs.map((x) => (
            <i key={x} style={{ left: `${(x / HUB.w) * 100}%` }} />
          ))}
        </div>
      </div>
      <div className="sy-hub-nodes">
        {roles.map((r) => (
          <div key={r.title} className="sy-node">
            <SyBadge name={r.icon} />
            <b>{r.title}</b>
            <span>{r.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A feature row: eyebrow, title, a paragraph and ticked points beside its picture (`flip` puts the picture first). */
export function SyRow({
  tone,
  eyebrow,
  title,
  text,
  points,
  flip,
  children,
}: {
  tone?: SyTone;
  eyebrow: string;
  title: string;
  text: string;
  points: string[];
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="sy-row" data-tone={tone} data-flip={flip || undefined}>
      <div className="sy-row-text">
        <SyHead eyebrow={eyebrow} title={title} text={text} small />
        <ul className="sy-points">
          {points.map((p) => (
            <li key={p}>
              <i>
                <SyIcon name="check" size={14} />
              </i>
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="sy-row-visual">{children}</div>
    </section>
  );
}

/** Two phone screens on the section's tint. */
export function SyStage({ phones }: { phones: SyShot[] }) {
  return (
    <div className="sy-stage">
      {phones.map((p) => (
        <SyPhone key={p.src} shot={p} flat />
      ))}
    </div>
  );
}

export type SyMoment = { time: string; icon: SyIconName; title: string; text: string };
/** "Bir gün": three to five moments on a line that fills; each circle lights when the line reaches it. */
export function SyDay({ moments }: { moments: SyMoment[] }) {
  const n = moments.length;
  return (
    <ol className="sy-day" style={{ "--sy-n": n, margin: 0, padding: 0, listStyle: "none" } as CSSProperties}>
      <li className="sy-day-line" aria-hidden="true" />
      <li className="sy-prog" aria-hidden="true" />
      {moments.map((m, i) => (
        <li key={m.title} className={`sy-step sy-s${n}-${i}`}>
          <span>
            <SyIcon name={m.icon} />
          </span>
          <span>{m.time}</span>
          <span>{m.title}</span>
          <span>{m.text}</span>
        </li>
      ))}
    </ol>
  );
}

export type SyModule = { icon: SyIconName; title: string; text: string };
/** The module tiles; their switches turn on one after another. */
export function SyModules({ modules }: { modules: SyModule[] }) {
  return (
    <div className="sy-mods">
      {modules.map((m, i) => (
        <div key={m.title} className="sy-tile sy-lift" style={{ "--sy-d": `${(i * 0.35).toFixed(2)}s` } as CSSProperties}>
          <SyBadge name={m.icon} />
          <div>
            <b>{m.title}</b>
            <span>{m.text}</span>
          </div>
          <span className="sy-sw" aria-hidden="true">
            <i />
          </span>
        </div>
      ))}
    </div>
  );
}

/** The dark green band: heading and a link, three points, then the desktop screen with a phone beside it. */
export function SyBand({
  eyebrow,
  title,
  text,
  action,
  points,
  desk,
  phone,
}: {
  eyebrow: string;
  title: string;
  text: string;
  action?: SyAction;
  points: SyModule[];
  desk: SyShot;
  phone?: SyShot;
}) {
  return (
    <section className="sy-band" data-tone="ofis">
      <div className="sy-band-head">
        <SyHead eyebrow={eyebrow} title={title} text={text} />
        {action && (
          <SyLink href={action.href} className="sy-band-cta">
            {action.label}
          </SyLink>
        )}
      </div>
      <div className="sy-band-points">
        {points.map((p) => (
          <div key={p.title}>
            <SyBadge name={p.icon} size="sm" />
            <div>
              <b>{p.title}</b>
              <span>{p.text}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="sy-band-visual">
        <div>
          <SyBrowser shot={desk} onDark />
        </div>
        {phone && <SyPhone shot={phone} flat />}
      </div>
    </section>
  );
}

const initials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("");
const SyAvatar = ({ name, at = 0 }: { name: string; at?: number }) => (
  <span className="sy-ava" data-at={at % 3}>
    {initials(name)}
  </span>
);

/** Satış fırsatları as a drawing: a stage board with sample deals; one offer moves on to "Kazanıldı" (not on phones). */
export function SyPipeline() {
  return (
    <div className="sy-pipe">
      <div className="sy-board" role="img" aria-label={`Satış aşamaları: ${salesBoard.map((s) => s.title).join(", ")}. Örnek veri.`}>
        <div className="sy-board-top">
          <b>Satış fırsatları</b>
          <span>Örnek veri</span>
        </div>
        <div className="sy-board-cols">
          {salesBoard.map((stage, i) => (
            <div key={stage.title} className="sy-board-col" data-stage={i}>
              <b>{stage.title}</b>
              {stage.deals.map((d, n) => (
                <div key={d.firm} className="sy-deal" data-won={d.won || undefined} data-moves={(i === 1 && n === stage.deals.length - 1) || undefined}>
                  <b>{d.firm}</b>
                  <span>{d.what}</span>
                  <strong>{d.amount}</strong>
                  <div>
                    <span>
                      {d.won && <SyIcon name="check" size={12} />}
                      {d.next}
                    </span>
                    <SyAvatar name={d.owner} at={d.owner === "Selin Arca" ? 0 : 1} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** The three step drawings, each a small real-looking screen: the sign-up form, a spreadsheet carried over, the invited team. */
function AccountArt({ org }: { org: SyStepSample["org"] }) {
  return (
    <div className="sy-art-card sy-art-form">
      <b>Hesabınızı açın</b>
      <label>
        {org.label}
        <span>{org.name}</span>
      </label>
      <label>
        E-posta
        <span data-focus>{org.mail}</span>
      </label>
      <strong>30 gün ücretsiz deneyin</strong>
      <small>Kart bilgisi istenmez</small>
    </div>
  );
}
function TransferArt({ list }: { list: SyStepSample["list"] }) {
  return (
    <div className="sy-art-move">
      <div className="sy-art-card sy-art-sheet">
        <b>{list.file}</b>
        <div>
          {[list.heads, ...list.rows].map((row, i) => (
            <span key={row[0]} data-head={i === 0 || undefined}>
              <i>{i + 1}</i>
              <i>{row[0]}</i>
              <i>{row[1]}</i>
            </span>
          ))}
        </div>
      </div>
      <div className="sy-art-card sy-art-list">
        {list.rows.map((row, i) => (
          <span key={row[0]}>
            <SyAvatar name={row[0]} at={i} />
            <span>
              <b>{row[0]}</b>
              {row[1]}
            </span>
            <SyIcon name="check" size={14} />
          </span>
        ))}
        <strong>{list.done}</strong>
      </div>
    </div>
  );
}
function TeamArt({ team }: { team: SyStepSample["team"] }) {
  return (
    <div className="sy-art-card sy-art-team">
      <b>Ekip</b>
      {team.map((m, i) => (
        <span key={m.name}>
          <SyAvatar name={m.name} at={i} />
          <span>
            <b>{m.name}</b>
            {m.role}
          </span>
          <em data-joined={m.joined || undefined}>
            {m.joined && <SyIcon name="check" size={12} />}
            {m.joined ? "Katıldı" : "Davet gönderildi"}
          </em>
        </span>
      ))}
    </div>
  );
}
export type SyStep = { title: string; text: string };
/** "Üç adım": account, transfer, invite — drawn, with an arrow between the cards. */
export function SySteps({ steps, sample }: { steps: [SyStep, SyStep, SyStep]; sample: SyStepSample }) {
  const art = [<AccountArt key="a" org={sample.org} />, <TransferArt key="l" list={sample.list} />, <TeamArt key="t" team={sample.team} />];
  return (
    <ol className="sy-steps" style={{ margin: 0, padding: 0, listStyle: "none" }}>
      {steps.map((s, i) => (
        <li key={s.title} className="sy-stepcard">
          {i < 2 && (
            <span className="sy-stepcard-arrow" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 7h10M8 3l4 4-4 4" />
              </svg>
            </span>
          )}
          <div className="sy-stepcard-art" aria-hidden="true">
            {art[i]}
          </div>
          <div className="sy-stepcard-body">
            <span>{i + 1}. ADIM</span>
            <b>{s.title}</b>
            <span>{s.text}</span>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function SyClosing({ title, text, primary, secondary }: { title: string; text: string; primary: SyAction; secondary: SyAction }) {
  return (
    <section className="sy-close">
      <b>{title}</b>
      <span>{text}</span>
      <div>
        <SyLink href={primary.href}>{primary.label}</SyLink>
        <SyLink href={secondary.href}>{secondary.label}</SyLink>
      </div>
    </section>
  );
}

/** Sık sorulanlar: a plain list that opens in place (native <details>, no script). */
export function SyFaq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="sy-faq">
      {items.map((item) => (
        <details key={item.q}>
          <summary>
            {item.q}
            <i aria-hidden="true" />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The page ground of the new design: white, Manrope, the content column. */
export function SyPage({ tone, children }: { tone?: SyTone; children: ReactNode }) {
  return (
    <div className="sy" data-tone={tone}>
      <div className="sy-wrap">{children}</div>
    </div>
  );
}

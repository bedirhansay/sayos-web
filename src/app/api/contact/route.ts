import nodemailer from "nodemailer";

import { site } from "@/lib/site";

/**
 * The contact form's endpoint: one mail to the support inbox (reply-to the sender) over SMTP (SMTP_HOST, SMTP_PORT,
 * SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO). A filled honeypot is answered as if sent; a sender may post five times
 * an hour. Beside the mail (owner 2026-12-19): the same request to Telegram when TELEGRAM_BOT_TOKEN and
 * TELEGRAM_CHAT_ID are set, and, once the mail went, a short "we got it" mail to the sender. Neither of those can fail
 * the form: their errors are only logged.
 */
const TOPICS: Record<string, string> = {
  fiyat: "Fiyat teklifi",
  demo: "Canlı tanıtım",
  aktarim: "Veri aktarımı",
  diger: "Diğer",
};
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;
const hits = new Map<string, number[]>();

const TELEGRAM_TIMEOUT_MS = 5000;
const TELEGRAM_MESSAGE_MAX = 600;

type Lead = { topic: string; name: string; company: string; solution: string; email: string; phone: string; message: string };

/**
 * The Telegram text (owner 2026-12-19, at most 8 lines). "[Sayos]" first: Sayos Media posts to the same bot as
 * "[Sayos Media] Yeni talep". The phone and e-mail are what the sender wrote into the form.
 */
const telegramText = (l: Lead) => {
  const flat = l.message.replace(/\s+/g, " ").trim();
  const cut = flat.length > TELEGRAM_MESSAGE_MAX ? `${flat.slice(0, TELEGRAM_MESSAGE_MAX)}…` : flat;
  return [
    `[Sayos] Yeni talep: ${l.topic} · ${l.company || l.name}`,
    l.solution && `Çözüm: ${l.solution}`,
    l.company && `Kişi: ${l.name}`,
    `E-posta: ${l.email}`,
    l.phone && `Telefon: ${l.phone}`,
    cut,
    "→ Bugün dönün: e-postayı yanıtlayın",
  ]
    .filter(Boolean)
    .join("\n");
};

/** Posts the request to the team's Telegram chat; skipped without its env. Never throws (the token is never logged). */
async function toTelegram(lead: Lead) {
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID } = process.env;
  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) return;
  try {
    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: telegramText(lead), disable_web_page_preview: true }),
      signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
    });
    if (!res.ok) console.error(`contact: Telegram ${res.status}`);
  } catch (e) {
    console.error(`contact: Telegram ${e instanceof Error ? e.name : "error"}`);
  }
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT)
    return Response.json({ error: "Çok fazla deneme. Bir saat sonra yeniden deneyin." }, { status: 429 });

  const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Geçersiz istek." }, { status: 400 });
  if (str(body.website, 200)) return Response.json({ ok: true }, { status: 202 });

  const name = str(body.name, 120);
  const email = str(body.email, 254);
  const message = str(body.message, 2000);
  const topic = TOPICS[str(body.topic, 20)] ?? TOPICS.diger;
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message || body.kvkkAccepted !== true) {
    return Response.json({ error: "Zorunlu alanları doldurun." }, { status: 400 });
  }
  const company = str(body.company, 160);
  const solution = str(body.solution, 120);
  const phone = str(body.phone, 40);
  const rows: [string, string][] = [
    ["Konu", topic],
    ["Çözüm", solution],
    ["Ad soyad", name],
    ["Firma", company],
    ["E-posta", email],
    ["Telefon", phone],
  ];

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, MAIL_FROM, MAIL_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS)
    return Response.json({ error: "Gönderim ayarlı değil." }, { status: 503 });
  const port = Number(SMTP_PORT ?? 465);
  const mailer = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });
  const shown = rows.filter(([, v]) => v);
  const from = MAIL_FROM ?? `Sayos <${site.email}>`;
  const inbox = MAIL_TO ?? site.email;
  // Telegram runs beside the mail, so a request still reaches the team when SMTP fails.
  const telegram = toTelegram({ topic, name, company, solution, email, phone, message });
  try {
    await mailer.sendMail({
      from,
      to: inbox,
      replyTo: email,
      subject: `Sayos · yeni talep: ${topic} · ${company || name}`,
      text: `${shown.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n${message}`,
      html: `<table>${shown
        .map(([k, v]) => `<tr><td style="color:#667;padding:2px 12px 2px 0">${k}</td><td>${esc(v)}</td></tr>`)
        .join("")}</table><p style="white-space:pre-wrap">${esc(message)}</p>`,
    });
  } catch {
    await telegram;
    return Response.json({ error: "Mesaj gönderilemedi." }, { status: 502 });
  }
  const reply = mailer
    .sendMail({
      from,
      to: email,
      replyTo: inbox,
      subject: "Mesajınızı aldık · Sayos",
      text: `Merhaba ${name}, mesajınız bize ulaştı. En geç bir iş günü içinde size dönüyoruz.\n\nSayos`,
    })
    .catch((e: unknown) => console.error(`contact: auto-reply ${e instanceof Error ? e.name : "error"}`));
  await Promise.all([telegram, reply]);
  hits.set(ip, [...recent, now]);
  return Response.json({ ok: true }, { status: 202 });
}

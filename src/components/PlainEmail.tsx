import { site } from "@/lib/site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * The site's e-mail address, as text or as a mailto link, fenced with Cloudflare's email_off markers. Without them
 * Cloudflare's Email Obfuscation rewrites every address on the page into "[email protected]" and a link to
 * /cdn-cgi/l/email-protection, which is a dead link and a dead text until its script runs (no-JS visitors, crawlers).
 * React cannot write HTML comments, so the fenced markup goes in as HTML; the address is the site's own constant.
 */
export function PlainEmail({ link, className, children }: { link?: boolean; className?: string; children?: string }) {
  const text = esc(children ?? site.email);
  const inner = link
    ? `<a href="mailto:${esc(site.email)}"${className ? ` class="${esc(className)}"` : ""}>${text}</a>`
    : text;
  return <span dangerouslySetInnerHTML={{ __html: `<!--email_off-->${inner}<!--/email_off-->` }} />;
}

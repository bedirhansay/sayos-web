import { ArrowUpRight, Boxes, CalendarClock, GraduationCap, CalendarDays, FileSpreadsheet, FileText, Mail, Truck, Wallet, type LucideIcon } from "lucide-react";
import Link from "next/link";

import { ProblemsMore } from "./ProblemsMore";
import { FLEET_NAME } from "@/content/module-names";

type Problem = { icon: LucideIcon; said: string; answer: string; href: string; link: string };

/**
 * Nine everyday office problems, each in the customer's words, each answered by a live Sayos feature.
 * Every answer is a sentence that already stands on a feature page; nothing here is promised ahead.
 */
const problems: Problem[] = [
  {
    icon: Wallet,
    said: "Kim ne borçlu, bilmiyorum.",
    answer: "Her carinin bakiyesi, geciken ödemesi ve sonraki vadesi kendi kartında. Vadesi geçen ana sayfanıza düşer.",
    href: "/features/accounts",
    link: "Cari ve tahsilat",
  },
  {
    icon: FileSpreadsheet,
    said: "Ekstre için her ay Excel’de uğraşıyorum.",
    answer: "Hesap ekstresini müşterinize linkle gönderirsiniz. PDF ya da Excel olarak da alırsınız.",
    href: "/features/accounts",
    link: "Linkle ekstre",
  },
  {
    icon: CalendarDays,
    said: "Puantaj hâlâ kâğıtta.",
    answer: "Günlük puantaj, yevmiye ve aylık hakediş personelin kartında. İzin telefondan istenir, onaylanınca puantaja işlenir.",
    href: "/features/staff-and-leave",
    link: "Personel ve puantaj",
  },
  {
    icon: FileText,
    said: "Teklifi Word’de yazıp PDF yolluyorum.",
    answer: "Teklifi kendi antetinizle hazırlayıp linkle gönderirsiniz. Müşteri linkten kabul eder, teklif satışa döner.",
    href: "/solutions/quotes",
    link: "Teklif",
  },
  {
    icon: Boxes,
    said: "Stok sayımı kafadan yapılıyor.",
    answer: "Ürünler ve depolar tek listede. Kritik seviyeye ineni Sayos işaretler, satışta seçilen ürün stoktan düşer.",
    href: "/solutions/inventory",
    link: "Stok ve depolar",
  },
  {
    icon: Truck,
    said: "Araç masrafları dağınık.",
    answer: "Araçlar, seferler ve her aracın geliri ile gideri tek yerde.",
    href: "/solutions/fleet",
    link: FLEET_NAME,
  },
  {
    icon: Mail,
    said: "E-postayla gelen iş unutuluyor.",
    answer: "İş isteyen e-postayı göreve çevirirsiniz: sorumlusu, projesi ve bitiş tarihiyle. E-posta ile görev bağlı kalır.",
    href: "/features/email",
    link: "E-postadan göreve",
  },
  {
    icon: CalendarClock,
    said: "Müşteri aranacaktı, unutuldu.",
    answer: "Görüşmeye takip günü yazarsınız. O gün geldiğinde görüşme ana sayfanızda önünüze çıkar.",
    href: "/solutions/crm",
    link: "Müşteri takibi",
  },
  {
    icon: GraduationCap,
    said: "Veliler her şey için kurumu arıyor.",
    answer: "Öğretmen yoklamayı telefondan alır. Veli portaldan programı, yoklamayı, notları ve taksitleri kendisi görür.",
    href: "/sectors/education-and-courses",
    link: "Eğitim kurumları",
  },
];

/**
 * Owner 2026-12-09: the office's sentence as the card's heading with a large brand quote mark, a hairline, then the
 * answer under the feature's icon and name. The whole card is the link; an arrow fills in on hover.
 */
function Row({ p: { icon: Icon, said, answer, href, link }, first }: { p: Problem; first?: boolean }) {
  return (
    <li className={href === "/sectors/education-and-courses" ? "tema-egitim" : undefined}>
      <Link
        href={href}
        data-first-more={first || undefined}
        className="group flex h-full flex-col rounded-2xl border border-line bg-paper p-6 transition-colors hover:border-brand/40 hover:bg-surface"
      >
        <span className="flex items-start gap-3">
          <span aria-hidden className="-mt-1 font-display text-[2.6rem] font-bold leading-none text-brand/30">
            “
          </span>
          <span className="flex-1 font-display text-[1.12rem] font-bold leading-snug tracking-[-0.01em]">{said}</span>
          <span
            aria-hidden
            className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-brand group-hover:bg-brand group-hover:text-paper"
          >
            <ArrowUpRight size={16} />
          </span>
        </span>
        <span className="mt-5 flex flex-1 flex-col border-t border-dashed border-line pt-4">
          <span className="flex items-center gap-2 text-sm font-semibold text-brand">
            <Icon aria-hidden size={17} strokeWidth={1.9} />
            {link}
          </span>
          <span className="mt-2 block text-[0.95rem] leading-relaxed text-muted">{answer}</span>
        </span>
      </Link>
    </li>
  );
}

/**
 * "Hangi sorunları çözer": problem → answer cards, three across on a wide screen (owner 2026-12-09: "kart tasarımına geçelim"). On a phone all but the first three
 * fold behind "Tümünü gör" (see ProblemsMore); from 640px, and without JavaScript, all eight stand open.
 */
export function Problems() {
  return (
    <section aria-labelledby="sorunlar" className="bg-surface">
      <div className="wrap py-14 md:py-20">
        <div data-wm="Sorunlar" className="wm max-w-2xl">
          <h2 id="sorunlar" className="title">
            Hangi sorunları çözer
          </h2>
          <p className="lead mt-4 text-muted">Ofislerden en sık duyduğumuz dokuz cümle ve Sayos’taki karşılıkları.</p>
        </div>
        <ProblemsMore>
          {problems.map((p, i) => (
            <Row key={p.said} p={p} first={i === 3} />
          ))}
        </ProblemsMore>
      </div>
    </section>
  );
}

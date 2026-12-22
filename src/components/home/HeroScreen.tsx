"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/** What the search box of the real Görevler screen is asked, one after another; the last one stays. */
const QUERIES = ["Akdeniz Danışmanlık", "yüksek öncelik", "bu hafta bitenler"];

/**
 * The opening's one product screen: the app's real Görevler board (sample office). Its search box is the only thing
 * that moves: a few queries are typed into it once, then the last stays. With reduced motion the box keeps its own
 * placeholder.
 */
export function HeroScreen() {
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      await wait(1400);
      for (let q = 0; q < QUERIES.length && alive; q++) {
        setTyping(true);
        for (let i = 1; i <= QUERIES[q].length && alive; i++) {
          setText(QUERIES[q].slice(0, i));
          await wait(70 + Math.random() * 60);
        }
        if (q === QUERIES.length - 1) break;
        await wait(1500);
        for (let i = QUERIES[q].length; i >= 0 && alive; i--) {
          setText(QUERIES[q].slice(0, i));
          await wait(22);
        }
        await wait(350);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="hero-screen">
      <Image
        src="/media/home/s2-gorev.webp"
        alt="Sayos’ta görevler panosu: yapılacak, devam eden ve tamamlanan işler; sorumlu, öncelik ve bitiş tarihiyle. Örnek veri."
        width={2400}
        height={1520}
        sizes="(min-width: 1280px) 1180px, 100vw"
        priority
        fetchPriority="high"
        className="block h-auto w-full"
      />
      {typing && (
        <span aria-hidden className="hero-search">
          {text}
          <span className="hero-caret" />
        </span>
      )}
    </div>
  );
}

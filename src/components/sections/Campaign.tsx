import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Locale, Messages } from "@/lib/i18n";
import { campaignSlugs } from "@/lib/i18n";
import styles from "./Campaign.module.css";

export function Campaign({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages["Campaign"];
}) {
  return (
    <section className={styles.section} id="campaign" aria-labelledby="campaign-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.index}>{messages.index}</p>
          <p className={styles.eyebrow}>{messages.eyebrow}</p>
          <h2 className={styles.title} id="campaign-title">
            {messages.title}
          </h2>

          <div className={styles.text}>
            <p className={styles.opening}>{messages.opening}</p>
            <p className={styles.question}>{messages.question}</p>
            <p className={styles.vision}>{messages.vision}</p>
          </div>

          <a className={styles.cta} href={`/${locale}/${campaignSlugs[locale]}`}>
            <span>{messages.cta}</span>
            <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.5} />
          </a>
        </div>

        <figure className={styles.visual}>
          <Image
            className={styles.image}
            src="/images/vinyl-collection.png"
            alt={messages.imageAlt}
            width={1448}
            height={1086}
            sizes="(max-width: 900px) calc(100vw - 48px), (max-width: 1200px) 48vw, 44vw"
            unoptimized
          />
        </figure>
      </div>
    </section>
  );
}

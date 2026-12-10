import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { Header } from "@/components/layout/Header";
import { campaignSlugs, getMessages, type Locale, type Messages } from "@/lib/i18n";
import styles from "./UnderFrequencyPage.module.css";

const instagramUrl = "https://www.instagram.com/fr4gmnt.wav/";

export function UnderFrequencyPage({
  locale,
  messages,
}: {
  locale: Locale;
  messages: Messages["UnderFrequencyPage"];
}) {
  const homeHref = `/${locale}/${campaignSlugs[locale]}#campaign`;

  return (
    <main className={`site-shell ${styles.page}`}>
      <Header locale={locale} messages={getMessages(locale).Header} homeHref={homeHref} />

      <section className={styles.hero} id="campaign" aria-labelledby="campaign-page-title">
        <Image
          alt={messages.heroImageAlt}
          className={styles.heroImage}
          fill
          priority
          sizes="100vw"
          src="/images/vinyl-collection.png"
          unoptimized
        />
        <div className={styles.heroScrim} aria-hidden="true" />

        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>{messages.heroEyebrow}</p>
          <p className={styles.wordmark}>UNDER FREQUENCY</p>
          <h1 className={styles.heroTitle} id="campaign-page-title">
            {messages.headline}
          </h1>
          <p className={styles.heroSubheading}>{messages.subheading}</p>
          <a className={styles.scrollLink} href="#origin">
            <span>{messages.scrollLabel}</span>
            <ArrowDown aria-hidden="true" size={16} strokeWidth={1.5} />
          </a>
        </div>

        <p className={styles.heroIndex} aria-hidden="true">FR4GMNT / 01—04</p>
      </section>

      <section className={styles.origin} id="origin" aria-labelledby="origin-title">
        <p className={styles.sectionIndex}>{messages.originIndex}</p>
        <div className={styles.originContent}>
          <p className={styles.eyebrow}>{messages.originEyebrow}</p>
          <h2 className={styles.sectionTitle} id="origin-title">
            {messages.originTitle}
          </h2>
          <div className={styles.originBody}>
            <p>{messages.originParagraphOne}</p>
            <p>{messages.originParagraphTwo}</p>
          </div>
          <p className={styles.originStatement}>{messages.originStatement}</p>
        </div>
      </section>

      <section className={styles.vision} id="vision" aria-labelledby="vision-title">
        <div className={styles.visionTopline}>
          <p className={styles.sectionIndex}>{messages.visionIndex}</p>
          <p className={styles.eyebrow}>{messages.visionEyebrow}</p>
        </div>
        <div className={styles.visionContent}>
          <h2 className={styles.visionTitle} id="vision-title">
            {messages.visionTitle}
          </h2>
          <div className={styles.visionCopy}>
            <p>{messages.visionText}</p>
            <ul className={styles.pillars}>
              <li>{messages.connect}</li>
              <li>{messages.document}</li>
              <li>{messages.strengthen}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.dimensions} id="dimensions" aria-labelledby="dimensions-title">
        <header className={styles.dimensionsHeader}>
          <p className={styles.sectionIndex}>{messages.dimensionsIndex}</p>
          <div>
            <p className={styles.eyebrow}>{messages.dimensionsEyebrow}</p>
            <h2 className={styles.sectionTitle} id="dimensions-title">
              {messages.dimensionsTitle}
            </h2>
          </div>
        </header>

        <div className={styles.dimensionGrid}>
          <article className={`${styles.dimension} ${styles.digital}`}>
            <div className={styles.dimensionMeta}>
              <span>01</span>
              <span>{messages.inDevelopment}</span>
            </div>
            <h3 className={styles.dimensionTitle}>{messages.digitalTitle}</h3>
            <p className={styles.dimensionText}>{messages.digitalText}</p>
            <div className={styles.signal} aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </article>

          <article className={`${styles.dimension} ${styles.physical}`}>
            <div className={styles.physicalImage}>
              <Image
                alt={messages.physicalImageAlt}
                className={styles.image}
                fill
                sizes="(max-width: 760px) 100vw, 48vw"
                src="/images/baile-gotico.jpg"
                unoptimized
              />
            </div>
            <div className={styles.dimensionMeta}>
              <span>02</span>
              <span>{messages.inDevelopment}</span>
            </div>
            <h3 className={styles.dimensionTitle}>{messages.physicalTitle}</h3>
            <p className={styles.dimensionText}>{messages.physicalText}</p>
          </article>
        </div>
      </section>

      <section className={styles.closing} id="community" aria-labelledby="closing-title">
        <p className={styles.sectionIndex}>{messages.closingIndex}</p>
        <div className={styles.closingContent}>
          <h2 className={styles.closingTitle} id="closing-title">
            <span>{messages.closingTextOne}</span>
            <span>{messages.closingTextTwo}</span>
          </h2>
          <p className={styles.closingSignature}>{messages.closingSignature}</p>
          <p className={styles.closingNote}>{messages.closingCtaNote}</p>
          <a
            className={styles.cta}
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{messages.closingCta}</span>
            <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.5} />
          </a>
        </div>
      </section>
    </main>
  );
}

import { ArrowDownToLine, ArrowUpRight } from "lucide-react";
import type { Messages } from "@/lib/i18n";
import styles from "./Media.module.css";

const officialPresskitUrl: string = "/fr4gmnt-presskit.pdf";
const officialRiderTecnicoUrl: string = "/fr4gmnt-rider-tecnico.pdf";

const photoLinks = [
  { href: "/images/hero.png", label: "squarePhoto" },
  { href: "/images/perfil-desktop.png", label: "landscapePhoto" },
  { href: "/images/perfil-portrait.jpg", label: "portraitPhoto" },
  {
    href: "/images/fr4gmnt-press-photo-transparent.png",
    label: "transparentPhoto",
    description: "transparentPhotoDescription",
  },
] as const;

export function Media({ messages }: { messages: Messages["Media"] }) {
  return (
    <section className={styles.section} id="media" aria-labelledby="media-title">
      <div className={styles.inner}>
        <header className={styles.heading}>
          <p className={styles.index}>{messages.index}</p>
          <div className={styles.headingCopy}>
            <h2 className={styles.title} id="media-title">
              {messages.title}
            </h2>
            <p className={styles.intro}>{messages.intro}</p>
          </div>
        </header>

        <div className={styles.resources}>
          <article className={styles.resource}>
            <p className={styles.resourceNumber}>01</p>
            <div className={styles.resourceCopy}>
              <h3 className={styles.resourceTitle}>{messages.biographyTitle}</h3>
              <p className={styles.description}>{messages.biographyText}</p>
              <a className={styles.textLink} href="#about">
                <span>{messages.biographyAction}</span>
                <ArrowUpRight aria-hidden="true" size={16} strokeWidth={1.5} />
              </a>
            </div>
          </article>

          <article className={`${styles.resource} ${styles.photos}`}>
            <p className={styles.resourceNumber}>02</p>
            <div className={styles.resourceCopy}>
              <h3 className={styles.resourceTitle}>{messages.photosTitle}</h3>
              <p className={styles.description}>{messages.photosText}</p>
              <ul className={styles.assetList}>
                {photoLinks.map(({ href, label, ...asset }) => (
                  <li key={href}>
                    <a
                      aria-label={`${messages.download}: ${messages[label]}`}
                      className={styles.assetLink}
                      href={href}
                      download
                    >
                      <span>{messages[label]}</span>
                      <ArrowDownToLine aria-hidden="true" size={16} strokeWidth={1.5} />
                    </a>
                    {"description" in asset && (
                      <p className={styles.assetDescription}>
                        {messages[asset.description]}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className={styles.resource}>
            <p className={styles.resourceNumber}>03</p>
            <div className={styles.resourceCopy}>
              <h3 className={styles.resourceTitle}>{messages.musicTitle}</h3>
              <p className={styles.description}>{messages.musicText}</p>
              <ul className={styles.musicList}>
                <li>
                  <a
                    className={styles.textLink}
                    href="https://www.mixcloud.com/fr4gmnt/night-prophet-001-dark-alternative/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{messages.firstSet}</span>
                    <span className={styles.listen}>
                      {messages.listen}
                      <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.5} />
                    </span>
                  </a>
                </li>
                <li>
                  <a
                    className={styles.textLink}
                    href="https://www.mixcloud.com/fr4gmnt/hypnotic-state/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{messages.secondSet}</span>
                    <span className={styles.listen}>
                      {messages.listen}
                      <ArrowUpRight aria-hidden="true" size={15} strokeWidth={1.5} />
                    </span>
                  </a>
                </li>
              </ul>
            </div>
          </article>

          <article className={styles.resource}>
            <p className={styles.resourceNumber}>04</p>
            <div className={styles.resourceCopy}>
              <h3 className={styles.resourceTitle}>{messages.riderTitle}</h3>
              
              <a
                className={styles.presskitButton}
                href={officialRiderTecnicoUrl}
                download
              >
                <span>{messages.riderDownload}</span>
                <ArrowDownToLine aria-hidden="true" size={17} strokeWidth={1.5} />
              </a>
            </div>
          </article>
        </div>

        <aside className={styles.presskit} aria-label={messages.presskitLabel}>
          <div className={styles.presskitCopy}>
            <p className={styles.presskitLabel}>{messages.presskitLabel}</p>
            <p className={styles.presskitDescription}>{messages.presskitText}</p>
            
          </div>
          {officialPresskitUrl ? (
            <a className={styles.presskitButton} href={officialPresskitUrl} download>
              <span>{messages.presskitDownload}</span>
              <ArrowDownToLine aria-hidden="true" size={17} strokeWidth={1.5} />
            </a>
          ) : (
            <button className={styles.presskitButton} type="button" disabled>
              <span>{messages.presskitDownload}</span>
              <ArrowDownToLine aria-hidden="true" size={17} strokeWidth={1.5} />
            </button>
          )}
        </aside>
      </div>
    </section>
  );
}

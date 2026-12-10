import { ArrowUpRight, AudioLines, Instagram } from "lucide-react";
import type { Messages } from "@/lib/i18n";
import styles from "./Contact.module.css";

const email = "dj.fr4gmnt@proton.me";

const socialLinks = [
  {
    label: "INSTAGRAM",
    href: "https://www.instagram.com/fr4gmnt.wav/",
    Icon: Instagram,
  },
  {
    label: "MIXCLOUD",
    href: "https://www.mixcloud.com/fr4gmnt/",
    Icon: AudioLines,
  },
] as const;

export function Contact({ messages }: { messages: Messages["Contact"] }) {
  return (
    <section
      className={styles.section}
      id="booking"
      aria-labelledby="contact-title"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <p className={styles.index}>{messages.index}</p>

          <div className={styles.headingCopy}>
            <p className={styles.eyebrow}>{messages.eyebrow}</p>

            <h2 className={styles.title} id="contact-title">
              {messages.title}
            </h2>

            <p className={styles.description}>{messages.description}</p>
          </div>
        </div>

        <div className={styles.contactArea}>
          <div className={styles.emailBlock}>
            <p className={styles.label}>{messages.bookingLabel}</p>

            <a className={styles.emailLink} href={`mailto:${email}`}>
              <span>{email}</span>
              <ArrowUpRight aria-hidden="true" size={22} strokeWidth={1.5} />
            </a>

            <p className={styles.emailNote}>{messages.emailNote}</p>
          </div>

          <div className={styles.socialBlock}>
            <p className={styles.label}>{messages.socialLabel}</p>

            <ul className={styles.socialList}>
              {socialLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    className={styles.socialLink}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} — ${messages.openExternal}`}
                  >
                    <span className={styles.socialName}>
                      <Icon aria-hidden="true" size={17} strokeWidth={1.5} />
                      {label}
                    </span>

                    <ArrowUpRight
                      aria-hidden="true"
                      size={16}
                      strokeWidth={1.5}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
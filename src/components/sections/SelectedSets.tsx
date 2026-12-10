import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import type { Messages } from "@/lib/i18n";
import styles from "./SelectedSets.module.css";

const sets = [
  {
    number: "001",
    title: "Dark Alternative",
    image: "/images/set-001.png",
    url: "https://www.mixcloud.com/fr4gmnt/night-prophet-001-dark-alternative/",
  },
  {
    number: "002",
    title: "HYPNOTIC STATE",
    image: "/images/set-002.png",
    url: "https://www.mixcloud.com/fr4gmnt/hypnotic-state/",
  },
] as const;

export function SelectedSets({
  messages,
}: {
  messages: Messages["SelectedSets"];
}) {
  return (
    <section className={styles.section} id="sets" aria-labelledby="selected-sets-title">
      <div className={styles.inner}>
        <header className={styles.heading}>
          <div className={styles.headingCopy}>
            <p className={styles.index}>{messages.index}</p>
            <p className={styles.category}>{messages.category}</p>
            <h2 className={styles.title} id="selected-sets-title">
              {messages.title}
            </h2>
          </div>
        </header>

        <ol className={styles.list}>
          {sets.map((set) => (
            <li className={styles.item} key={set.number}>
              <figure className={styles.cover}>
                <Image
                  className={styles.image}
                  src={set.image}
                  alt={`${messages.coverAltPrefix} ${set.number}: ${set.title}.`}
                  width={1254}
                  height={1254}
                  sizes="(max-width: 760px) calc(100vw - 48px), (max-width: 1050px) 45vw, 42vw"
                  unoptimized
                />
              </figure>

              <div className={styles.details}>
                <p className={styles.setNumber}>SET {set.number}</p>
                <h3 className={styles.setTitle}>{set.title}</h3>
                <a
                  className={styles.listen}
                  href={set.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${messages.listen}: ${set.title}`}
                >
                  <span>{messages.listen}</span>
                  <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.5} />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

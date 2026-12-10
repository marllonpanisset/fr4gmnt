"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Fragment } from "react";
import type { Messages } from "@/lib/i18n";

export function Hero({ messages }: { messages: Messages["Hero"] }) {
  const reduceMotion = useReducedMotion() ?? false;
  const entrance = (delay: number) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__content">
        <div className="hero__intro">
          <motion.p className="hero__eyebrow" {...entrance(0.12)}>
            {messages.eyebrow}
          </motion.p>
          <div className="hero__coordinates" aria-hidden="true">
            <span>22°54&apos; S</span>
            <span>43°12&apos; W</span>
          </div>
        </div>

        <div className="hero__visual">
          <motion.div className="hero__portrait" {...entrance(0.18)}>
            <Image
              alt={messages.imageAlt}
              className="hero__image"
              fill
              priority
              sizes="(max-width: 979px) 100vw, 100vh"
              src="/images/hero.png"
              unoptimized
            />
          </motion.div>

          <div className="hero__copy">
            <motion.h1 className="hero__title" id="hero-title" {...entrance(0.28)}>
              FR4GMNT
            </motion.h1>

            <div className="hero__footer">
              <motion.div className="hero__details" {...entrance(0.4)}>
                <p className="hero__genres">
                  {messages.genres.split(" / ").map((genre, index) => (
                    <Fragment key={genre}>
                      {index > 0 && <span aria-hidden="true">/</span>}{genre}
                    </Fragment>
                  ))}
                </p>
                <p className="hero__location">{messages.location}</p>
              </motion.div>

              <div className="hero__actions">
                <motion.a className="hero__explore" href="#about" {...entrance(0.52)}>
                  <span>{messages.explore}</span>
                  <ArrowDown aria-hidden="true" size={16} strokeWidth={1.5} />
                </motion.a>
                <span className="hero__index" aria-hidden="true">001 — 005</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

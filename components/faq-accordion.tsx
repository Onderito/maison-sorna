"use client";

import { useId, useState } from "react";
import styles from "./faq-section.module.css";

type FaqQuestion = {
  id: string;
  question: string;
  answer: string;
};

// One answer open at a time. Answers stay mounted so their height can
// transition; a closed answer is inert, so it is skipped by keyboard and
// screen readers.
export default function FaqAccordion({ questions }: { questions: readonly FaqQuestion[] }) {
  const group = useId();
  const [openId, setOpenId] = useState<string | null>(questions[0]?.id ?? null);

  return (
    <div data-faq-accordion className={styles.accordion}>
      {questions.map(({ id, question, answer }) => {
        const open = openId === id;
        const panel = `${group}-${id}`;
        return (
          <div key={id} className={styles.item} data-open={open || undefined} data-faq-item>
            <h3 className={styles.heading}>
              <button type="button" className={styles.question} aria-expanded={open} aria-controls={panel}
                onClick={() => setOpenId(open ? null : id)}>
                <span>{question}</span>
                <span className={styles.indicator} aria-hidden="true">
                  <span className={styles.indicatorHorizontal} />
                  <span className={styles.indicatorVertical} />
                </span>
              </button>
            </h3>
            <span className={styles.highlight} aria-hidden="true" />
            <div id={panel} className={styles.answer} inert={!open}>
              <div className={styles.answerInner}>
                <div className={styles.answerContent}>
                  <p>{answer}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

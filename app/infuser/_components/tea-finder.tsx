"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useRef, useState, type CSSProperties } from "react";
import { useCartDrawer } from "@/animations/use-cart-drawer";
import drawer from "@/components/cart-drawer.module.css";
import { rankTeas, teaFinderQuestions } from "../tea-finder";
import styles from "./tea-finder.module.css";

export type TeaFinderCru = {
  handle: string;
  title: string;
  family: string;
  notes: string;
  price: string | null;
  photograph: string;
  photographAlt: string;
};

const rise = (index: number) => ({ "--i": index }) as CSSProperties;

export default function TeaFinder({ crus, triggerLabel = "Quel thé est fait pour vous\u00a0?", triggerClassName }: {
  crus: TeaFinderCru[];
  triggerLabel?: string;
  triggerClassName?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [step, setStep] = useState(0);
  const { dialogRef, sheetRef, closeButtonRef, close, onClosed: restore } = useCartDrawer(open);
  // Cru to open in its product dialog once the finder has slid away.
  const pending = useRef<string | null>(null);
  const total = teaFinderQuestions.length;
  const question = teaFinderQuestions[step];
  const ranking = step >= total ? rankTeas(answers, crus.map((cru) => cru.handle)) : [];
  const result = crus.find((cru) => cru.handle === ranking[0]);
  const alternative = crus.find((cru) => cru.handle === ranking[1]);

  function choose(answer: number) {
    setAnswers((current) => [...current.slice(0, step), answer]);
    setStep((current) => current + 1);
  }

  function restart() {
    setAnswers([]);
    setStep(0);
  }

  function discover(handle: string) {
    pending.current = handle;
    close();
  }

  function openCru(handle: string) {
    const card = document.getElementById(`collection-${handle}`);
    const trigger = card && !card.hidden ? card.querySelector<HTMLElement>("button, a") : null;
    if (trigger) trigger.click();
    else router.push(`/produits/${handle}`);
  }

  return <>
    <button type="button" className={triggerClassName ?? styles.trigger} onClick={() => setOpen(true)}>
      {triggerLabel}
    </button>
    <dialog ref={dialogRef} className={drawer.dialog} aria-labelledby="tea-finder-title" data-lenis-prevent
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClose={() => {
        restore();
        setOpen(false);
        const handle = pending.current;
        pending.current = null;
        if (handle) requestAnimationFrame(() => requestAnimationFrame(() => openCru(handle)));
      }}>
      <div className={drawer.veil} aria-hidden="true" onClick={close} />
      <section ref={sheetRef} className={`${drawer.sheet} ${styles.sheet}`}>
        <header className={drawer.header}>
          <div><p className={drawer.eyebrow}>SÖRNA</p><h2 id="tea-finder-title">Quel thé est fait<br />pour vous&nbsp;?</h2></div>
          <button ref={closeButtonRef} type="button" className={drawer.close} onClick={close} aria-label="Fermer">×</button>
        </header>

        <div className={styles.progress} aria-hidden="true">
          <span style={{ transform: `scaleX(${Math.min(step, total) / total})` }} />
        </div>

        <div className={styles.body} data-lenis-prevent>
          {question ? (
            // Keyed by step so each question replays its masked entrance.
            <div key={step} className={styles.step} role="group" aria-labelledby="tea-finder-question">
              <p className={styles.count}><span className={styles.mask}><span className={styles.rise} style={rise(0)}>Question {step + 1} sur {total}</span></span></p>
              <h3 id="tea-finder-question" className={styles.question}><span className={styles.mask}><span className={styles.rise} style={rise(1)}>{question.title}</span></span></h3>
              <ul className={styles.answers}>
                {question.answers.map((answer, index) => (
                  <li key={answer.label} className={styles.answerMask}>
                    <button type="button" className={`${styles.answer} ${styles.riseButton}`} style={rise(index + 2)}
                      aria-pressed={answers[step] === index} onClick={() => choose(index)}>
                      {answer.label}
                    </button>
                  </li>
                ))}
              </ul>
              {step > 0 && <button type="button" className={styles.back} onClick={() => setStep((current) => current - 1)}>
                Question précédente
              </button>}
            </div>
          ) : result && (
            <div key="result" className={styles.step} role="status">
              <p className={styles.count}><span className={styles.mask}><span className={styles.rise} style={rise(0)}>Votre cru</span></span></p>
              <div className={styles.photo}>
                <Image src={result.photograph} alt={result.photographAlt} fill sizes="400px" className={styles.image} />
              </div>
              <p className={styles.family}><span className={styles.mask}><span className={styles.rise} style={rise(1)}>{result.family}</span></span></p>
              <h3 className={styles.title}><span className={styles.mask}><span className={styles.rise} style={rise(2)}>{result.title}</span></span></h3>
              {result.notes && <p className={styles.notes}><span className={styles.mask}><span className={styles.rise} style={rise(3)}>{result.notes}</span></span></p>}
              {result.price && <p className={styles.price}><span className={styles.mask}><span className={styles.rise} style={rise(4)}>{result.price}</span></span></p>}
              <div className={styles.actions}>
                <span className={styles.answerMask}>
                  <button type="button" className={`${styles.cta} ${styles.riseButton}`} style={rise(5)} onClick={() => discover(result.handle)}>
                    Découvrir ce cru
                  </button>
                </span>
                {alternative && <p className={styles.alternative}>
                  Vous pourriez aussi aimer{" "}
                  <button type="button" onClick={() => discover(alternative.handle)}>{alternative.title}</button>
                </p>}
                <button type="button" className={styles.back} onClick={restart}>Recommencer</button>
              </div>
            </div>
          )}
        </div>
      </section>
    </dialog>
  </>;
}

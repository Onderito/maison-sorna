import Image from "next/image";
import type { ProcessStep } from "../process-steps";
import ProcessTransitions from "./process-transitions";
import UniversHero from "@/components/univers-hero";
import styles from "./plant-process.module.css";

export default function PlantProcess({
  steps,
}: {
  steps: readonly ProcessStep[];
}) {
  return (
    <div id="infuser" className={styles.process}>
      <UniversHero id="le-geste" title="Le geste" imageSrc="/figma/infuser/process/le-geste-cueillette.webp" scrollTarget="#recolte" />
      <ProcessTransitions className={styles.panels}>
        {steps.map((step, index) =>
          step.description && step.images ? (
            <section
              key={step.number}
              id={index === 0 ? "recolte" : undefined}
              className={styles.step}
              data-process-panel
              data-process-stacked={index > 0 || undefined}
              style={{ zIndex: index + 1 }}
              aria-labelledby={`process-step-${step.number}`}
            >
              <div className={styles.editorial}>
                <div className={`${styles.copy} ${step.number === 4 ? styles.fixationCopy : ""}`}>
                  <h2
                    id={`process-step-${step.number}`}
                    className={styles.stepTitle}
                  >
                    <span>{["I", "II", "III", "IV", "V"][index]}.</span>{" "}
                    {step.title}
                  </h2>
                  <p className={styles.description}>
                    {step.description}
                  </p>
                  <div className={styles.cuvees}>
                    <p className={styles.cuveesLabel}>Crus concernés</p>
                    <ul className={styles.cuveesList}>
                      {step.cuvees.map((cuvee) => <li key={cuvee}>{cuvee}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
              <div className={`${styles.scene} image-grain`}>
                <Image
                  src={step.images.scene.src}
                  alt={step.images.scene.alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  unoptimized
                  className="object-cover"
                />
              </div>
              <span className={styles.cover} data-process-shade aria-hidden="true" />
            </section>
          ) : null,
        )}
      </ProcessTransitions>
    </div>
  );
}

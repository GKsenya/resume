import type { ReactNode } from "react";
import styles from "./resume.module.css";

export function ResumeSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      className={styles.section}
      id={id}
      aria-labelledby={`${id}-title`}
      tabIndex={-1}
    >
      <div className={styles.container}>
        <h2 id={`${id}-title`}>{title}</h2>
        {children}
      </div>
    </section>
  );
}

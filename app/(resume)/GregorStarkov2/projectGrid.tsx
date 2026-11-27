import type { ReactNode } from "react";
import styles from "./resume.module.css";

export function ProjectGrid({ children }: { children: ReactNode }) {
  return <div className={styles.projectGrid}>{children}</div>;
}

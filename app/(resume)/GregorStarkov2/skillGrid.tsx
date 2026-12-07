import type { TablerIcon } from "@tabler/icons-react";
import styles from "./resume.module.css";

export function SkillGrid({
  groups,
}: {
  groups: readonly {
    name: string;
    icon: TablerIcon;
    items: readonly string[];
  }[];
}) {
  return (
    <div className={styles.skillGrid}>
      {groups.map(({ name, icon: Icon, items }) => (
        <div className={styles.skillCard} key={name}>
          <h3>
            <span className={styles.skillIcon}>
              <Icon size={20} stroke={1.75} aria-hidden="true" />
            </span>
            {name}
          </h3>
          <ul>
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

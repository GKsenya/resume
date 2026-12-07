import styles from "./projectTechnologies.module.css";

function TechnologyTags({ items }: { items: readonly string[] }) {
  return (
    <ul className={styles.tags} role="list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export function ProjectTechnologies({
  groups,
  className,
}: {
  groups: readonly { label: string; items: readonly string[] }[];
  className?: string;
}) {
  const visibleGroups = groups.filter(({ items }) => items.length > 0);
  if (!visibleGroups.length) return null;

  return (
    <dl className={className ? `${styles.stack} ${className}` : styles.stack}>
      {visibleGroups.map(({ label, items }) => (
        <div key={label} className={styles.group}>
          <dt>{label}</dt>
          <dd>
            <TechnologyTags items={items} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

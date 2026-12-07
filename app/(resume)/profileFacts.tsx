import styles from "./profileFacts.module.css";

export function ProfileFacts({
  className,
  groups,
}: {
  className: string;
  groups: readonly {
    title: string;
    rows: readonly (readonly [string, string])[];
  }[];
}) {
  return (
    <aside className={`${styles.facts} ${className}`}>
      {groups.map(({ title, rows }) => (
        <section key={title}>
          <h2>{title}</h2>
          <dl>
            {rows.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </aside>
  );
}

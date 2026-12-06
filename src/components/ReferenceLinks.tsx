import type { ReactNode } from "react";
import styles from "./reference-links.module.css";

type Entry = { href: string; label: string };

export function ReferenceLinks({ groups, title, children }: {
  groups: ReadonlyMap<string, readonly Entry[]>;
  title: string;
  children?: ReactNode;
}) {
  return (
    <section className={styles.reference}>
      <h2>{title}</h2>
      {children}
      {Array.from(groups, ([label, entries]) => (
        <details key={label}>
          <summary>{label} · {entries.length}</summary>
          <ul>
            {entries.map(entry => (
              <li key={entry.href}><a href={entry.href}>{entry.label}</a></li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}

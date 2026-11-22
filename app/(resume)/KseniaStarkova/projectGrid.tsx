"use client";

import { ReactNode, useEffect, useRef } from "react";
import styles from "./resume.module.css";

export function ProjectGrid({ children }: { children: ReactNode }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const leads = Array.from(
      grid.querySelectorAll<HTMLElement>(`.${styles.projectLead}`),
    );
    const previews = leads.map((lead) => lead.firstElementChild as HTMLElement);
    let frame = 0;
    const equalize = () => {
      const columns =
        getComputedStyle(grid).gridTemplateColumns.split(/\s+/).length;
      // Measure only the content above the disclosure, in unscaled layout pixels.
      const heights = previews.map((preview) => preview.offsetHeight);
      leads.forEach((lead, index) => {
        const start = Math.floor(index / columns) * columns;
        const height = Math.max(...heights.slice(start, start + columns));
        const value = columns === 1 ? "" : `${height}px`;
        if (lead.style.minHeight !== value) lead.style.minHeight = value;
      });
    };
    const observer = new ResizeObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(equalize);
    });
    observer.observe(grid);
    previews.forEach((preview) => observer.observe(preview));
    equalize();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className={styles.projects} ref={gridRef}>
      {children}
    </div>
  );
}

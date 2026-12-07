import { IconArrowUpRight } from "@tabler/icons-react";
import styles from "./resume.module.css";

type Company = {
  name: string;
  fromTo: string;
  period: string;
  position: string;
  city?: string;
  link?: string;
};

export function CompanyCard({
  name,
  fromTo,
  period,
  position,
  city,
  link,
}: Company) {
  return (
    <div className={styles.company}>
      <div>
        <h3>
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer">
              {name} <IconArrowUpRight size={17} aria-hidden="true" />
            </a>
          ) : (
            name
          )}
        </h3>
        <p>{city ? `${position} · ${city}` : position}</p>
      </div>
      <div className={styles.companyDates}>
        <strong>{fromTo}</strong>
        <span>{period}</span>
      </div>
    </div>
  );
}

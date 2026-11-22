import { ReactNode } from "react";
import { Image } from "@mantine/core";
import styles from "./resume.module.css";

type Props = {
  name: string;
  position: string | string[];
  content: ReactNode;
  photoUrl: string;
};
export function FeedbackCard({ name, position, content, photoUrl }: Props) {
  return (
    <article className={styles.review}>
      <div className={styles.reviewText}>
        <span className={styles.quote} aria-hidden="true">
          “
        </span>
        {content}
      </div>
      <div className={styles.reviewer}>
        <Image
          src={photoUrl}
          alt={name}
          w={52}
          h={52}
          radius="50%"
          loading="lazy"
        />
        <div>
          <h3>{name}</h3>
          {(Array.isArray(position) ? position : [position]).map((item) => (
            <p key={item}>{item.replaceAll("&nbsp;", " ")}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
